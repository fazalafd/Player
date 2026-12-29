#include "gpu_bridge.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <errno.h>
#include <unistd.h>
#include <sys/mman.h>
#include <sys/ioctl.h>
#include <linux/dma-buf.h>
#include <dlfcn.h>
#include <vulkan/vulkan.h>
#include <fcntl.h>

/* -- Forward declarations -- */
static int gpu_context_init(gpu_context_t *ctx, const gpu_config_t *cfg);
static int gpu_context_render_frame(gpu_context_t *ctx, frame_slot_t *slot);
static int gpu_context_present_frame(gpu_context_t *ctx, frame_slot_t *slot);
static void gpu_context_destroy(gpu_context_t *ctx);
static int gpu_context_resize(gpu_context_t *ctx, uint32_t width, uint32_t height);

/* -- Helper: check Vulkan result -- */
#define VK_CHECK(expr) \
    do { \
        VkResult __err = (expr); \
        if (__err) { \
            fprintf(stderr, "Vulkan error at %s:%d: %s\n", __FILE__, __LINE__, string_VkResult(__err)); \
            return -1; \
        } \
    } while(0)

/* -- Helper: string for VkResult -- */
static const char *string_VkResult(VkResult err)
{
    switch (err) {
        case 0: return "VK_SUCCESS";
        case 1: return "VK_NOT_READY";
        case 2: return "VK_TIMEOUT";
        case 3: return "VK_EVENT_SET";
        case 4: return "VK_EVENT_RESET";
        case 5: return "VK_INCOMPLETE";
        case -1: return "VK_ERROR_OUT_OF_HOST_MEMORY";
        case -2: return "VK_ERROR_OUT_OF_DEVICE_MEMORY";
        case -3: return "VK_ERROR_INITIALIZATION_FAILED";
        case -4: return "VK_ERROR_DEVICE_LOST";
        case -5: return "VK_ERROR_MEMORY_MAP_FAILED";
        case -6: return "VK_ERROR_LAYER_NOT_PRESENT";
        case -7: return "VK_ERROR_EXTENSION_NOT_PRESENT";
        case -8: return "VK_ERROR_FEATURE_NOT_PRESENT";
        case -9: return "VK_ERROR_INCOMPATIBLE_DRIVER";
        case -10: return "VK_ERROR_TOO_MANY_OBJECTS";
        case -11: return "VK_ERROR_FORMAT_NOT_SUPPORTED";
        case -12: return "VK_ERROR_FRAGMENTED_POOL";
        case -13: return "VK_ERROR_UNKNOWN";
        default: return "VK_ERROR_UNKNOWN";
    }
}

/* -- Renderer profile database (matches mobile profiles from Agent 8) -- */
static struct {
    const char *profile;
    const char *renderer;
} renderer_profiles[] = {
    {"pixel_7", "ANGLE (Adreno, Pixel 7, OpenGL 3.2)"},
    {"pixel_8", "ANGLE (Adreno, Pixel 8, OpenGL 3.2)"},
    {"samsung_s24", "ANGLE (Xclipse, Samsung S24, OpenGL 3.2)"},
    {"generic_phone", "ANGLE (Generic, Generic Phone, OpenGL 3.2)"},
    {"generic_tablet", "ANGLE (Generic, Generic Tablet, OpenGL 3.2)"},
    {NULL, NULL}
};

/* =====================================================================
 * GPU context implementation
 * ===================================================================== */

/* Initialize Vulkan/gfxstream context for a tab. */
static int gpu_context_init(gpu_context_t *ctx, const gpu_config_t *cfg)
{
    VkResult err;
    VkApplicationInfo app_info = {0};
    VkInstanceCreateInfo inst_info = {0};
    VkPhysicalDeviceProperties props = {0};
    uint32_t device_count = 0;
    VkPhysicalDevice *devices = NULL;
    VkAttachmentDescription att_desc = {0};
    VkAttachmentReference att_ref = {0};
    VkSubpassDescription subpass = {0};
    VkRenderPassCreateInfo rp_info = {0};
    VkImageCreateInfo img_info = {0};
    VkMemoryRequirements mem_req = {0};
    VkMemoryAllocateInfo mem_alloc = {0};
    VkImageViewCreateInfo view_info = {0};
    VkImageView views[1];
    VkFramebufferCreateInfo fb_info = {0};
    VkFenceCreateInfo fence_info = {0};
    VkSemaphoreCreateInfo sem_info = {0};
    VkCommandPoolCreateInfo cmd_pool_info = {0};

    if (!ctx || !cfg) return -1;

    /* 1. Create Vulkan instance */
    app_info.sType = VK_STRUCTURE_TYPE_APPLICATION_INFO;
    app_info.pApplicationName = "android-player-gpu-bridge";
    app_info.applicationVersion = VK_MAKE_VERSION(1, 0, 0);
    app_info.pEngineName = "android-player";
    app_info.engineVersion = VK_MAKE_VERSION(1, 0, 0);
    app_info.apiVersion = VK_API_VERSION_1_2;

    inst_info.sType = VK_STRUCTURE_TYPE_INSTANCE_CREATE_INFO;
    inst_info.pApplicationInfo = &app_info;
    inst_info.enabledLayerCount = 0;
    inst_info.enabledExtensionCount = 0;

    err = vkCreateInstance(&inst_info, NULL, &ctx->instance);
    if (err != VK_SUCCESS) {
        fprintf(stderr, "vkCreateInstance failed: %s\n", string_VkResult(err));
        return -1;
    }

    /* 2. Enumerate physical devices */
    err = vkEnumeratePhysicalDevices(ctx->instance, &device_count, NULL);
    if (err != VK_SUCCESS || device_count == 0) {
        fprintf(stderr, "No Vulkan physical devices found\n");
        return -1;
    }

    devices = calloc(device_count, sizeof(VkPhysicalDevice));
    if (!devices) return -1;
    err = vkEnumeratePhysicalDevices(ctx->instance, &device_count, devices);
    if (err != VK_SUCCESS) { free(devices); return -1; }
    ctx->physical_dev = devices[0];
    free(devices);

    /* 3. Get device properties for renderer string alignment */
    vkGetPhysicalDeviceProperties(ctx->physical_dev, &props);
    strncpy(ctx->vendor_string, props.vendorID == 0x10DE ? "NVIDIA" :
                     props.vendorID == 0x1002 ? "AMD" :
                     props.vendorID == 0x8086 ? "Intel" : "Unknown",
            sizeof(ctx->vendor_string) - 1);
    ctx->vendor_string[sizeof(ctx->vendor_string) - 1] = '\0';
    strncpy(ctx->version_string, "3.2", sizeof(ctx->version_string) - 1);
    ctx->version_string[sizeof(ctx->version_string) - 1] = '\0';

    /* 4. Create logical device */
    {
        uint32_t queue_family_idx = 0;
        VkDeviceQueueCreateInfo queue_info = {0};
        queue_info.sType = VK_STRUCTURE_TYPE_DEVICE_QUEUE_CREATE_INFO;
        queue_info.queueFamilyIndex = queue_family_idx;
        queue_info.queueCount = 1;
        float queue_priority = 1.0f;
        queue_info.pQueuePriorities = &queue_priority;

        VkPhysicalDeviceFeatures feat = {0};
        feat.samplerAnisotropy = VK_TRUE;

        VkDeviceCreateInfo dev_info = {0};
        dev_info.sType = VK_STRUCTURE_TYPE_DEVICE_CREATE_INFO;
        dev_info.queueCreateInfoCount = 1;
        dev_info.pQueueCreateInfos = &queue_info;
        dev_info.pEnabledFeatures = &feat;
        dev_info.enabledLayerCount = 0;
        dev_info.enabledExtensionCount = 0;

        err = vkCreateDevice(ctx->physical_dev, &dev_info, NULL, &ctx->device);
        if (err != VK_SUCCESS) {
            fprintf(stderr, "vkCreateDevice failed: %s\n", string_VkResult(err));
            return -1;
        }
    }

    vkGetDeviceQueue(ctx->device, 0, 0, &ctx->queue);

    /* 5. Create command pool */
    cmd_pool_info.sType = VK_STRUCTURE_TYPE_COMMAND_POOL_CREATE_INFO;
    cmd_pool_info.queueFamilyIndex = 0;
    cmd_pool_info.flags = VK_COMMAND_POOL_CREATE_RESET_COMMAND_BUFFER_BIT;
    err = vkCreateCommandPool(ctx->device, &cmd_pool_info, NULL, &ctx->cmd_pool);
    if (err != VK_SUCCESS) {
        fprintf(stderr, "vkCreateCommandPool failed: %s\n", string_VkResult(err));
        return -1;
    }

    /* 6. Store config and format */
    ctx->swapchain_format = VK_FORMAT_R8G8B8A8_UNORM;  /* matches display-shm RGBA8888 */
    ctx->width = cfg->width;
    ctx->height = cfg->height;
    ctx->dpi = cfg->dpi;
    ctx->refresh_hz = cfg->refresh_hz;
    ctx->vsync_enabled = cfg->vsync_enabled;
    ctx->format = cfg->format;
    strncpy(ctx->profile, cfg->profile, sizeof(ctx->profile) - 1);
    ctx->profile[sizeof(ctx->profile) - 1] = '\0';

    /* Look up profile-specific renderer string */
    for (int i = 0; renderer_profiles[i].profile; i++) {
        if (strcmp(renderer_profiles[i].profile, cfg->profile) == 0) {
            strncpy(ctx->renderer_string, renderer_profiles[i].renderer, sizeof(ctx->renderer_string) - 1);
            ctx->renderer_string[sizeof(ctx->renderer_string) - 1] = '\0';
            break;
        }
    }

    /* 7. Create render pass */
    att_desc.format = ctx->swapchain_format;
    att_desc.samples = VK_SAMPLE_COUNT_1_BIT;
    att_desc.loadOp = VK_ATTACHMENT_LOAD_OP_CLEAR;
    att_desc.storeOp = VK_ATTACHMENT_STORE_OP_STORE;
    att_desc.stencilLoadOp = VK_ATTACHMENT_LOAD_OP_DONT_CARE;
    att_desc.stencilStoreOp = VK_ATTACHMENT_STORE_OP_DONT_CARE;
    att_desc.initialLayout = VK_IMAGE_LAYOUT_UNDEFINED;
    att_desc.finalLayout = VK_IMAGE_LAYOUT_PRESENT_SRC_KHR;

    att_ref.attachment = 0;
    att_ref.layout = VK_IMAGE_LAYOUT_COLOR_ATTACHMENT_OPTIMAL;

    subpass.pipelineBindPoint = VK_PIPELINE_BIND_POINT_GRAPHICS;
    subpass.colorAttachmentCount = 1;
    subpass.pColorAttachments = &att_ref;

    rp_info.sType = VK_STRUCTURE_TYPE_RENDER_PASS_CREATE_INFO;
    rp_info.attachmentCount = 1;
    rp_info.pAttachments = &att_desc;
    rp_info.subpassCount = 1;
    rp_info.pSubpasses = &subpass;

    err = vkCreateRenderPass(ctx->device, &rp_info, NULL, &ctx->render_pass);
    if (err != VK_SUCCESS) {
        fprintf(stderr, "vkCreateRenderPass failed: %s\n", string_VkResult(err));
        return -1;
    }

    /* 8. Create backbuffer image */
    img_info.sType = VK_STRUCTURE_TYPE_IMAGE_CREATE_INFO;
    img_info.imageType = VK_IMAGE_TYPE_2D;
    img_info.format = ctx->swapchain_format;
    img_info.extent.width = cfg->width;
    img_info.extent.height = cfg->height;
    img_info.extent.depth = 1;
    img_info.mipLevels = 1;
    img_info.arrayLayers = 1;
    img_info.samples = VK_SAMPLE_COUNT_1_BIT;
    img_info.tiling = VK_IMAGE_TILING_OPTIMAL;
    img_info.usage = VK_IMAGE_USAGE_COLOR_ATTACHMENT_BIT | VK_IMAGE_USAGE_TRANSFER_SRC_BIT;
    img_info.sharingMode = VK_SHARING_MODE_EXCLUSIVE;
    img_info.initialLayout = VK_IMAGE_LAYOUT_UNDEFINED;

    err = vkCreateImage(ctx->device, &img_info, NULL, &ctx->backbuffer);
    if (err != VK_SUCCESS) {
        fprintf(stderr, "vkCreateImage failed: %s\n", string_VkResult(err));
        return -1;
    }

    vkGetImageMemoryRequirements(ctx->device, ctx->backbuffer, &mem_req);

    mem_alloc.sType = VK_STRUCTURE_TYPE_MEMORY_ALLOCATE_INFO;
    mem_alloc.allocationSize = mem_req.size;
    mem_alloc.memoryTypeIndex = 0;

    err = vkAllocateMemory(ctx->device, &mem_alloc, NULL, &ctx->backbuffer_mem);
    if (err != VK_SUCCESS) {
        fprintf(stderr, "vkAllocateMemory failed: %s\n", string_VkResult(err));
        return -1;
    }

    err = vkBindImageMemory(ctx->device, ctx->backbuffer, ctx->backbuffer_mem, 0);
    if (err != VK_SUCCESS) {
        fprintf(stderr, "vkBindImageMemory failed: %s\n", string_VkResult(err));
        return -1;
    }

    /* 9. Create image view */
    view_info.sType = VK_STRUCTURE_TYPE_IMAGE_VIEW_CREATE_INFO;
    view_info.image = ctx->backbuffer;
    view_info.viewType = VK_IMAGE_VIEW_TYPE_2D;
    view_info.format = ctx->swapchain_format;
    view_info.subresourceRange.aspectMask = VK_IMAGE_ASPECT_COLOR_BIT;
    view_info.subresourceRange.baseMipLevel = 0;
    view_info.subresourceRange.levelCount = 1;
    view_info.subresourceRange.baseArrayLayer = 0;
    view_info.subresourceRange.layerCount = 1;

    err = vkCreateImageView(ctx->device, &view_info, NULL, &ctx->backbuffer_view);
    if (err != VK_SUCCESS) {
        fprintf(stderr, "vkCreateImageView failed: %s\n", string_VkResult(err));
        return -1;
    }

    /* 10. Create framebuffer */
    views[0] = ctx->backbuffer_view;
    fb_info.sType = VK_STRUCTURE_TYPE_FRAMEBUFFER_CREATE_INFO;
    fb_info.renderPass = ctx->render_pass;
    fb_info.attachmentCount = 1;
    fb_info.pAttachments = views;
    fb_info.width = cfg->width;
    fb_info.height = cfg->height;
    fb_info.layers = 1;

    err = vkCreateFramebuffer(ctx->device, &fb_info, NULL, &ctx->framebuffer);
    if (err != VK_SUCCESS) {
        fprintf(stderr, "vkCreateFramebuffer failed: %s\n", string_VkResult(err));
        return -1;
    }

    /* 11. Create synchronization primitives */
    sem_info.sType = VK_STRUCTURE_TYPE_SEMAPHORE_CREATE_INFO;
    fence_info.sType = VK_STRUCTURE_TYPE_FENCE_CREATE_INFO;
    fence_info.flags = VK_FENCE_CREATE_SIGNALED_BIT;

    err = vkCreateSemaphore(ctx->device, &sem_info, NULL, &ctx->present_sem);
    if (err != VK_SUCCESS) { fprintf(stderr, "vkCreateSemaphore failed\n"); return -1; }
    err = vkCreateSemaphore(ctx->device, &sem_info, NULL, &ctx->render_sem);
    if (err != VK_SUCCESS) { fprintf(stderr, "vkCreateSemaphore failed\n"); return -1; }
    err = vkCreateFence(ctx->device, &fence_info, NULL, &ctx->render_fence);
    if (err != VK_SUCCESS) { fprintf(stderr, "vkCreateFence failed\n"); return -1; }

    /* 12. Query gfxstream version via ioctl (best effort) */
    {
        int gfx_fd = open("/dev/gfxstream", O_RDWR);
        if (gfx_fd >= 0) {
            if (ioctl(gfx_fd, GFXSTREAM_IOC_VERSION, &ctx->gfx_ver) != 0) {
                memset(&ctx->gfx_ver, 0, sizeof(ctx->gfx_ver));
            }
            close(gfx_fd);
        } else {
            memset(&ctx->gfx_ver, 0, sizeof(ctx->gfx_ver));
        }
    }

    return 0;
}

/* Render one frame: clear backbuffer and prepare for present. */
static int gpu_context_render_frame(gpu_context_t *ctx, frame_slot_t *slot)
{
    VkCommandBufferAllocateInfo cmd_alloc = {0};
    VkCommandBufferBeginInfo begin_info = {0};
    VkRenderPassBeginInfo rp_begin = {0};
    VkClearValue clear_color = {0};
    VkCommandBuffer cmd;
    VkResult err;

    if (!ctx || !ctx->device || !ctx->cmd_pool) return -1;

    /* Allocate and begin a command buffer */
    cmd_alloc.sType = VK_STRUCTURE_TYPE_COMMAND_BUFFER_ALLOCATE_INFO;
    cmd_alloc.commandPool = ctx->cmd_pool;
    cmd_alloc.level = VK_COMMAND_BUFFER_LEVEL_PRIMARY;
    cmd_alloc.commandBufferCount = 1;

    err = vkAllocateCommandBuffers(ctx->device, &cmd_alloc, &cmd);
    if (err != VK_SUCCESS) return -1;

    begin_info.sType = VK_STRUCTURE_TYPE_COMMAND_BUFFER_BEGIN_INFO;
    err = vkBeginCommandBuffer(cmd, &begin_info);
    if (err != VK_SUCCESS) return -1;

    /* Begin render pass, clear to black */
    clear_color.color.float32[0] = 0.0f;
    clear_color.color.float32[1] = 0.0f;
    clear_color.color.float32[2] = 0.0f;
    clear_color.color.float32[3] = 1.0f;

    rp_begin.sType = VK_STRUCTURE_TYPE_RENDER_PASS_BEGIN_INFO;
    rp_begin.renderPass = ctx->render_pass;
    rp_begin.framebuffer = ctx->framebuffer;
    rp_begin.renderArea.offset.x = 0;
    rp_begin.renderArea.offset.y = 0;
    rp_begin.renderArea.extent.width = ctx->width;
    rp_begin.renderArea.extent.height = ctx->height;
    rp_begin.clearValueCount = 1;
    rp_begin.pClearValues = &clear_color;

    vkCmdBeginRenderPass(cmd, &rp_begin, VK_SUBPASS_CONTENTS_INLINE);
    vkCmdEndRenderPass(cmd);

    err = vkEndCommandBuffer(cmd);
    if (err != VK_SUCCESS) return -1;

    /* Submit and wait */
    VkSubmitInfo submit_info = {0};
    submit_info.sType = VK_STRUCTURE_TYPE_SUBMIT_INFO;
    submit_info.commandBufferCount = 1;
    submit_info.pCommandBuffers = &cmd;

    vkQueueSubmit(ctx->queue, 1, &submit_info, ctx->render_fence);
    vkWaitForFences(ctx->device, 1, &ctx->render_fence, VK_TRUE, UINT64_MAX);
    vkResetFences(ctx->device, 1, &ctx->render_fence);

    vkFreeCommandBuffers(ctx->device, ctx->cmd_pool, 1, &cmd);

    /* Update slot header */
    if (slot) {
        slot->header.flags = 1;
        slot->header.seq++;
    }

    return 0;
}

/* Present frame: mark slot as ready for consumer. */
static int gpu_context_present_frame(gpu_context_t *ctx, frame_slot_t *slot)
{
    if (slot) {
        slot->header.flags = 1;  /* mark as ready */
    }
    return 0;
}

/* Destroy GPU context and release all Vulkan resources. */
static void gpu_context_destroy(gpu_context_t *ctx)
{
    if (!ctx || !ctx->device) return;

    vkDeviceWaitIdle(ctx->device);

    if (ctx->render_fence) vkDestroyFence(ctx->device, ctx->render_fence, NULL);
    if (ctx->render_sem) vkDestroySemaphore(ctx->device, ctx->render_sem, NULL);
    if (ctx->present_sem) vkDestroySemaphore(ctx->device, ctx->present_sem, NULL);
    if (ctx->framebuffer) vkDestroyFramebuffer(ctx->device, ctx->framebuffer, NULL);
    if (ctx->backbuffer_view) vkDestroyImageView(ctx->device, ctx->backbuffer_view, NULL);
    if (ctx->backbuffer_mem) vkFreeMemory(ctx->device, ctx->backbuffer_mem, NULL);
    if (ctx->backbuffer) vkDestroyImage(ctx->device, ctx->backbuffer, NULL);
    if (ctx->render_pass) vkDestroyRenderPass(ctx->device, ctx->render_pass, NULL);
    if (ctx->cmd_pool) vkDestroyCommandPool(ctx->device, ctx->cmd_pool, NULL);
    if (ctx->device) vkDestroyDevice(ctx->device, NULL);
    if (ctx->instance) vkDestroyInstance(ctx->instance, NULL);

    memset(ctx, 0, sizeof(*ctx));
}

/* Resize the backbuffer and framebuffer. */
static int gpu_context_resize(gpu_context_t *ctx, uint32_t width, uint32_t height)
{
    VkImageCreateInfo img_info = {0};
    VkMemoryRequirements mem_req = {0};
    VkMemoryAllocateInfo mem_alloc = {0};
    VkImageViewCreateInfo view_info = {0};
    VkImageView views[1];
    VkFramebufferCreateInfo fb_info = {0};
    VkResult err;

    if (!ctx || !ctx->device) return -1;

    /* Wait for GPU to finish */
    vkDeviceWaitIdle(ctx->device);

    /* Destroy old resources */
    if (ctx->framebuffer) {
        vkDestroyFramebuffer(ctx->device, ctx->framebuffer, NULL);
        ctx->framebuffer = VK_NULL_HANDLE;
    }
    if (ctx->backbuffer_view) {
        vkDestroyImageView(ctx->device, ctx->backbuffer_view, NULL);
        ctx->backbuffer_view = VK_NULL_HANDLE;
    }
    if (ctx->backbuffer) {
        vkDestroyImage(ctx->device, ctx->backbuffer, NULL);
        ctx->backbuffer = VK_NULL_HANDLE;
    }
    if (ctx->backbuffer_mem) {
        vkFreeMemory(ctx->device, ctx->backbuffer_mem, NULL);
        ctx->backbuffer_mem = VK_NULL_HANDLE;
    }

    /* Recreate backbuffer with new size */
    img_info.sType = VK_STRUCTURE_TYPE_IMAGE_CREATE_INFO;
    img_info.imageType = VK_IMAGE_TYPE_2D;
    img_info.format = ctx->swapchain_format;
    img_info.extent.width = width;
    img_info.extent.height = height;
    img_info.extent.depth = 1;
    img_info.mipLevels = 1;
    img_info.arrayLayers = 1;
    img_info.samples = VK_SAMPLE_COUNT_1_BIT;
    img_info.tiling = VK_IMAGE_TILING_OPTIMAL;
    img_info.usage = VK_IMAGE_USAGE_COLOR_ATTACHMENT_BIT | VK_IMAGE_USAGE_TRANSFER_SRC_BIT;
    img_info.sharingMode = VK_SHARING_MODE_EXCLUSIVE;
    img_info.initialLayout = VK_IMAGE_LAYOUT_UNDEFINED;

    err = vkCreateImage(ctx->device, &img_info, NULL, &ctx->backbuffer);
    if (err != VK_SUCCESS) return -1;

    vkGetImageMemoryRequirements(ctx->device, ctx->backbuffer, &mem_req);

    mem_alloc.sType = VK_STRUCTURE_TYPE_MEMORY_ALLOCATE_INFO;
    mem_alloc.allocationSize = mem_req.size;
    mem_alloc.memoryTypeIndex = 0;

    err = vkAllocateMemory(ctx->device, &mem_alloc, NULL, &ctx->backbuffer_mem);
    if (err != VK_SUCCESS) return -1;

    vkBindImageMemory(ctx->device, ctx->backbuffer, ctx->backbuffer_mem, 0);

    view_info.sType = VK_STRUCTURE_TYPE_IMAGE_VIEW_CREATE_INFO;
    view_info.image = ctx->backbuffer;
    view_info.viewType = VK_IMAGE_VIEW_TYPE_2D;
    view_info.format = ctx->swapchain_format;
    view_info.subresourceRange.aspectMask = VK_IMAGE_ASPECT_COLOR_BIT;
    view_info.subresourceRange.baseMipLevel = 0;
    view_info.subresourceRange.levelCount = 1;
    view_info.subresourceRange.baseArrayLayer = 0;
    view_info.subresourceRange.layerCount = 1;

    err = vkCreateImageView(ctx->device, &view_info, NULL, &ctx->backbuffer_view);
    if (err != VK_SUCCESS) return -1;

    views[0] = ctx->backbuffer_view;
    fb_info.sType = VK_STRUCTURE_TYPE_FRAMEBUFFER_CREATE_INFO;
    fb_info.renderPass = ctx->render_pass;
    fb_info.attachmentCount = 1;
    fb_info.pAttachments = views;
    fb_info.width = width;
    fb_info.height = height;
    fb_info.layers = 1;

    err = vkCreateFramebuffer(ctx->device, &fb_info, NULL, &ctx->framebuffer);
    if (err != VK_SUCCESS) return -1;

    ctx->width = width;
    ctx->height = height;
    ctx->backbuffer_width = width;
    ctx->backbuffer_height = height;

    return 0;
}

/* Set dynamic configuration (resolution, DPI, VSync, format, profile). */
int gpu_context_set_config(gpu_context_t *ctx, const gpu_config_t *cfg)
{
    if (!ctx || !cfg) return -1;

    /* Always update viewport dimensions */
    ctx->width = cfg->width;
    ctx->height = cfg->height;

    /* Resize backbuffer if dimensions changed */
    if (cfg->width != ctx->backbuffer_width || cfg->height != ctx->backbuffer_height) {
        gpu_context_resize(ctx, cfg->width, cfg->height);
    }

    ctx->dpi = cfg->dpi;
    ctx->refresh_hz = cfg->refresh_hz;
    ctx->vsync_enabled = cfg->vsync_enabled;
    ctx->format = cfg->format;
    strncpy(ctx->profile, cfg->profile, sizeof(ctx->profile) - 1);
    ctx->profile[sizeof(ctx->profile) - 1] = '\0';

    /* Update renderer string if profile changed */
    for (int i = 0; renderer_profiles[i].profile; i++) {
        if (strcmp(renderer_profiles[i].profile, cfg->profile) == 0) {
            strncpy(ctx->renderer_string, renderer_profiles[i].renderer, sizeof(ctx->renderer_string) - 1);
            ctx->renderer_string[sizeof(ctx->renderer_string) - 1] = '\0';
            break;
        }
    }

    return 0;
}

/* Get current configuration. */
int gpu_context_get_config(gpu_context_t *ctx, gpu_config_t *cfg)
{
    if (!ctx || !cfg) return -1;

    cfg->width = ctx->width;
    cfg->height = ctx->height;
    cfg->dpi = ctx->dpi;
    cfg->refresh_hz = ctx->refresh_hz;
    cfg->vsync_enabled = ctx->vsync_enabled;
    cfg->format = ctx->format;
    strncpy(cfg->profile, ctx->profile, sizeof(cfg->profile) - 1);
    cfg->profile[sizeof(cfg->profile) - 1] = '\0';

    return 0;
}

/* =====================================================================
 * GPU pool management (one context per tab, pooled)
 * ===================================================================== */

/* Initialize a GPU context pool. */
void gpu_pool_init(gpu_ctx_pool_t *pool)
{
    if (!pool) return;
    memset(pool, 0, sizeof(gpu_ctx_pool_t));
    for (int i = 0; i < GPU_CTX_POOL_MAX; i++) {
        pool->tab_id_to_idx[i] = -1;
    }
}

/* Get or create a GPU context for a given tab_id. */
gpu_context_t *gpu_pool_get_context(gpu_ctx_pool_t *pool, uint32_t tab_id)
{
    if (!pool) return NULL;

    int idx = tab_id % GPU_CTX_POOL_MAX;
    gpu_context_t *ctx = &pool->contexts[idx];

    /* If not initialized yet, mark for lazy init */
    pool->tab_id_to_idx[tab_id % GPU_CTX_POOL_MAX] = idx;

    return ctx;
}

/* Pause rendering for a tab (background/frozen). */
void gpu_pool_set_tab_paused(gpu_ctx_pool_t *pool, uint32_t tab_id, bool paused)
{
    if (!pool) return;
    pool->paused[tab_id % GPU_CTX_POOL_MAX] = paused;
}

/* Render a frame for a specific tab. Skipped when paused. */
int gpu_pool_render_tab(gpu_ctx_pool_t *pool, uint32_t tab_id, frame_slot_t *slot)
{
    /* If tab is paused, skip rendering entirely (0 FPS for background) */
    if (pool->paused[tab_id % GPU_CTX_POOL_MAX]) {
        if (slot) slot->header.flags = 1;
        return 0;
    }

    gpu_context_t *ctx = gpu_pool_get_context(pool, tab_id);
    if (!ctx || !ctx->instance) return -1;

    return gpu_context_render_frame(ctx, slot);
}

/* Present a frame from a specific tab. */
void gpu_pool_present_tab(gpu_ctx_pool_t *pool, uint32_t tab_id, frame_slot_t *slot)
{
    gpu_context_t *ctx = gpu_pool_get_context(pool, tab_id);
    if (ctx && ctx->instance) {
        gpu_context_present_frame(ctx, slot);
    }
}

/* Clean up the entire pool. */
void gpu_pool_destroy(gpu_ctx_pool_t *pool)
{
    if (!pool) return;
    for (int i = 0; i < GPU_CTX_POOL_MAX; i++) {
        if (pool->contexts[i].instance) {
            gpu_context_destroy(&pool->contexts[i]);
        }
    }
    memset(pool, 0, sizeof(gpu_ctx_pool_t));
    for (int i = 0; i < GPU_CTX_POOL_MAX; i++) {
        pool->tab_id_to_idx[i] = -1;
    }
}

/* =====================================================================
 * GPU publisher API (function table for frame_publisher.c)
 * ===================================================================== */

/* Initialize the publisher function table. */
int gpu_publisher_init(gpu_publisher_t *pub, gpu_ctx_pool_t *pool)
{
    if (!pub || !pool) return -1;

    /* Initialize all function pointers */
    pub->init = gpu_context_init;
    pub->render_frame = gpu_context_render_frame;
    pub->present_frame = gpu_context_present_frame;
    pub->set_paused = (void (*)(gpu_context_t *, bool))gpu_pool_set_tab_paused;
    pub->resize = gpu_context_resize;
    pub->destroy = gpu_context_destroy;
    pub->get_renderer_info = gpu_align_renderer_string;
    pub->set_config = gpu_context_set_config;
    pub->get_config = gpu_context_get_config;

    return 0;
}

/* Align renderer string to the active mobile profile. */
void gpu_align_renderer_string(gpu_context_t *ctx, const char *profile_id,
                               const char *gpu_type, char *out_renderer, size_t out_size)
{
    if (!ctx || !out_renderer) return;

    /* Look up profile-specific renderer string */
    for (int i = 0; renderer_profiles[i].profile; i++) {
        if (strcmp(renderer_profiles[i].profile, profile_id) == 0) {
            strncpy(out_renderer, renderer_profiles[i].renderer, out_size - 1);
            out_renderer[out_size - 1] = '\0';
            return;
        }
    }

    /* Fallback: generic format */
    snprintf(out_renderer, out_size, "ANGLE (%s, %s, OpenGL 3.2)", gpu_type, profile_id);
}