#ifndef GPU_BRIDGE_H
#define GPU_BRIDGE_H

#include <stdint.h>
#include <stddef.h>
#include <stdbool.h>
#include <vulkan/vulkan.h>
#include <display-shm.h>

/* -- Typedefs so we can use struct names without the 'struct' keyword in C -- */
typedef struct shm_frame_header shm_frame_header;
typedef struct shm_ring shm_ring;
typedef struct shm_dma_buf_export shm_dma_buf_export;

/* -- gfxstream ioctl constants -- */
#ifndef GFXSTREAM_IOC_VERSION
#define GFXSTREAM_IOC_VERSION _IOW(0, 0x01, gfxstream_version_info)
#endif

/* -- gfxstream version info -- */
typedef struct {
    uint32_t version;
    uint32_t generation;
} gfxstream_version_info;

/* -- GPU context (Vulkan + gfxstream) -- */
typedef struct {
    VkInstance instance;
    VkPhysicalDevice physical_dev;
    VkDevice device;
    VkQueue queue;
    VkCommandPool cmd_pool;
    VkSwapchainKHR swapchain;
    VkRenderPass render_pass;
    VkPipeline pipeline;
    VkPipelineLayout pipeline_layout;
    VkImage backbuffer;
    VkDeviceMemory backbuffer_mem;
    VkImageView backbuffer_view;
    VkSemaphore present_sem;
    VkSemaphore render_sem;
    VkFence render_fence;
    VkFramebuffer framebuffer;
    uint32_t backbuffer_width;
    uint32_t backbuffer_height;
    uint32_t width;          /* viewport width (may differ from backbuffer due to DPI scaling) */
    uint32_t height;         /* viewport height (may differ from backbuffer due to DPI scaling) */
    uint32_t dpi;
    uint32_t refresh_hz;
    bool vsync_enabled;
    enum shm_frame_format format;
    VkFormat swapchain_format;
    char renderer_string[64];
    char vendor_string[32];
    char version_string[32];
    char profile[32];
    VkSurfaceKHR surface;
    gfxstream_version_info gfx_ver;
} gpu_context_t;

/* -- Frame slot (from display-shm.h) -- */
typedef struct {
    shm_frame_header header;
    uint8_t payload[1];  /* flexible: actual size = slot_stride - sizeof(shm_frame_header) */
} frame_slot_t;

/* -- Rendering configuration -- */
typedef struct {
    uint32_t width;
    uint32_t height;
    uint32_t dpi;
    uint32_t refresh_hz;
    bool vsync_enabled;
    enum shm_frame_format format;
    VkSurfaceKHR surface;
    char profile[32];
    char renderer_string[64];
    char vendor_string[32];
    char version_string[32];
} gpu_config_t;

/* -- Frame publisher interface -- */
typedef struct {
    /* Initialize GPU context (Vulkan + gfxstream). Returns 0 on success. */
    int (*init)(gpu_context_t *ctx, const gpu_config_t *cfg);

    /* Render one frame to the current swapchain image.
       Returns 0 on success, -1 on error. */
    int (*render_frame)(gpu_context_t *ctx, frame_slot_t *slot);

    /* Present the rendered frame (move slot from producer head to consumer tail). */
    int (*present_frame)(gpu_context_t *ctx, frame_slot_t *slot);

    /* Pause/Resume rendering. When paused, no frames are rendered but resources remain valid. */
    void (*set_paused)(gpu_context_t *ctx, bool paused);

    /* Resize the rendering framebuffer. */
    int (*resize)(gpu_context_t *ctx, uint32_t width, uint32_t height);

    /* Clean up GPU context. */
    void (*destroy)(gpu_context_t *ctx);

    /* Get renderer string matching the active mobile profile. */
    void (*get_renderer_info)(gpu_context_t *ctx, const char *profile_id,
                              const char *gpu_type, char *out_renderer, size_t out_size);

    /* Set dynamic configuration (resolution, DPI, DPI scaling, VSync). */
    int (*set_config)(gpu_context_t *ctx, const gpu_config_t *cfg);

    /* Get current configuration. */
    int (*get_config)(gpu_context_t *ctx, gpu_config_t *cfg);
} gpu_publisher_t;

/* -- Pool of GPU contexts for multiple tabs -- */
#define GPU_CTX_POOL_MAX 64

typedef struct {
    gpu_context_t contexts[GPU_CTX_POOL_MAX];
    int active_count;  /* number of active (non-paused) contexts */
    bool paused[GPU_CTX_POOL_MAX];  /* per-tab pause state */
    uint32_t tab_id_to_idx[GPU_CTX_POOL_MAX];  /* tab_id -> pool index mapping */
} gpu_ctx_pool_t;

/* Initialize a GPU context pool. */
void gpu_pool_init(gpu_ctx_pool_t *pool);

/* Get or create a GPU context for a given tab_id. */
gpu_context_t *gpu_pool_get_context(gpu_ctx_pool_t *pool, uint32_t tab_id);

/* Pause rendering for a tab (background/frozen). */
void gpu_pool_set_tab_paused(gpu_ctx_pool_t *pool, uint32_t tab_id, bool paused);

/* Render a frame for a specific tab. */
int gpu_pool_render_tab(gpu_ctx_pool_t *pool, uint32_t tab_id, frame_slot_t *slot);

/* Present a frame from a specific tab. */
void gpu_pool_present_tab(gpu_ctx_pool_t *pool, uint32_t tab_id, frame_slot_t *slot);

/* Clean up the entire pool. */
void gpu_pool_destroy(gpu_ctx_pool_t *pool);

/* Align renderer string to the active mobile profile. */
void gpu_align_renderer_string(gpu_context_t *ctx, const char *profile_id,
                               const char *gpu_type, char *out_renderer, size_t out_size);

/* Initialize publisher function table. */
int gpu_publisher_init(gpu_publisher_t *pub, gpu_ctx_pool_t *pool);

/* Set/get dynamic configuration. */
int gpu_context_set_config(gpu_context_t *ctx, const gpu_config_t *cfg);
int gpu_context_get_config(gpu_context_t *ctx, gpu_config_t *cfg);

#endif /* GPU_BRIDGE_H */