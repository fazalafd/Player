#include "frame_publisher.h"
#include "gpu_bridge.h"
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <errno.h>
#include <fcntl.h>
#include <unistd.h>
#include <sys/mman.h>
#include <sys/ioctl.h>

/* -- Default SHM path -- */
#define DEFAULT_SHM_PATH "/run/android-player/shm-ring"

/* -- Initialize the frame publisher. -- */
int frame_publisher_init(frame_publisher_t *pub, const char *shm_path)
{
    if (!pub || !shm_path) {
        errno = EINVAL;
        return -1;
    }

    /* Zero-initialize */
    memset(pub, 0, sizeof(frame_publisher_t));

    /* Initialize the GPU context pool */
    gpu_pool_init(&pub->ctx_pool);

    /* Populate the publisher function table via gpu_publisher_init */
    if (gpu_publisher_init(&pub->publisher, &pub->ctx_pool) < 0) {
        fprintf(stderr, "Failed to initialize GPU publisher\n");
        return -1;
    }

    /* Open the SHM ring */
    const char *path = shm_path;
    if (!path || *path == '\0') {
        path = DEFAULT_SHM_PATH;
    }

    pub->shm_fd = open(path, O_RDWR);
    if (pub->shm_fd < 0) {
        fprintf(stderr, "Failed to open SHM ring at %s: %s\n", path, strerror(errno));
        return -1;
    }

    /* Map the control page (shm_ring header) */
    pub->shm_ring = (shm_ring *)mmap(NULL, sizeof(shm_ring),
                                     PROT_READ | PROT_WRITE,
                                     MAP_SHARED, pub->shm_fd, 0);
    if (pub->shm_ring == MAP_FAILED) {
        fprintf(stderr, "Failed to map SHM ring control page: %s\n", strerror(errno));
        close(pub->shm_fd);
        pub->shm_fd = -1;
        return -1;
    }

    /* Compute slot stride from the ring description */
    pub->slot_stride = sizeof(shm_frame_header) + /* header */
                       (pub->shm_ring->slot_count > 0 ?
                        /* Use max slots to compute a typical stride; in practice
                           the daemon sets slot_count and we can query it */
                        1 : 1) * 4096;  /* fallback */

    /* Read slot_stride more precisely: from the ring description,
       slot_stride should be embedded; for now compute based on
       MAX_SLOTS and typical frame size. */
    /* We'll refine this after the daemon provides the exact layout. */

    pub->running = true;
    pub->next_seq = 0;

    fprintf(stderr, "Frame publisher initialized: SHM fd=%d, slots=%d\n",
            pub->shm_fd, pub->shm_ring->slot_count);

    return 0;
}

/* -- Destroy the frame publisher. -- */
void frame_publisher_destroy(frame_publisher_t *pub)
{
    if (!pub) return;

    if (pub->shm_ring) {
        munmap(pub->shm_ring, sizeof(shm_ring));
    }
    if (pub->shm_fd >= 0) {
        close(pub->shm_fd);
    }
    gpu_pool_destroy(&pub->ctx_pool);
    memset(pub, 0, sizeof(frame_publisher_t));
}

/* -- Acquire a frame slot for the given tab_id. -- */
frame_slot_t *frame_publisher_acquire_frame(frame_publisher_t *pub, uint32_t tab_id)
{
    if (!pub || !pub->shm_ring) return NULL;

    /* Check if the tab is paused; if so, return a no-op slot */
    if (pub->ctx_pool.paused[tab_id % GPU_CTX_POOL_MAX]) {
        /* Return a slot filled with no-op values */
        static frame_slot_t nop_slot;
        memset(&nop_slot, 0, sizeof(nop_slot));
        nop_slot.header.format = SHM_FRAME_FORMAT_INVALID;
        return &nop_slot;
    }

    /* Advance head to next slot (producer writes here) */
    shm_ring *ring = pub->shm_ring;
    uint32_t head = ring->head;
    uint32_t tail = ring->tail;

    /* If head has caught up with tail, no slots available right now */
    if (head >= tail && pub->running) {
        /* In a real implementation, we'd wait or drop the frame.
           For now, return NULL to signal "no slot". */
        return NULL;
    }

    /* Compute the slot address */
    uint8_t *slot_base = (uint8_t *)ring + sizeof(shm_ring);
    frame_slot_t *slot = (frame_slot_t *)(slot_base + (head * pub->slot_stride));

    /* Advance head */
    ring->head = (head + 1) % ring->slot_count;
    ring->head_seq = /* seq of this slot */ 0;  /* will be filled by renderer */

    /* Return the slot - the renderer will fill the header and payload */
    return slot;
}

/* -- Present/render a frame for the given tab_id. -- */
int frame_publisher_present_frame(frame_publisher_t *pub, uint32_t tab_id,
                                  frame_slot_t *slot)
{
    if (!pub || !slot) return -1;

    /* If tab is paused, skip rendering and just mark slot as ready */
    if (pub->ctx_pool.paused[tab_id % GPU_CTX_POOL_MAX]) {
        /* Just mark the slot as ready without rendering */
        slot->header.flags = 1;
        return 0;
    }

    /* Get the GPU context for this tab */
    gpu_context_t *ctx = gpu_pool_get_context(&pub->ctx_pool, tab_id);
    if (!ctx) return -1;

    /* Render the frame (Vulkan + gfxstream) into the slot */
    int r = gpu_pool_render_tab(&pub->ctx_pool, tab_id, slot);
    if (r < 0) return -1;

    /* Present the frame on the SHM ring */
    gpu_pool_present_tab(&pub->ctx_pool, tab_id, slot);

    /* Update the SHM ring tail to consume this slot */
    /* The consumer (compositor) will read from tail and advance */
    if (pub->shm_ring) {
        pub->shm_ring->tail = (pub->shm_ring->tail + 1) % pub->shm_ring->slot_count;
        pub->shm_ring->tail_seq = slot->header.seq;
    }

    return 0;
}

/* -- Set tab pause state. -- */
int frame_publisher_set_paused(frame_publisher_t *pub, uint32_t tab_id, bool paused)
{
    if (!pub) return -1;
    gpu_pool_set_tab_paused(&pub->ctx_pool, tab_id, paused);
    return 0;
}

/* -- Configure the GPU for a given tab. -- */
int frame_publisher_set_config(frame_publisher_t *pub, uint32_t tab_id,
                                const gpu_config_t *cfg)
{
    if (!pub || !cfg) return -1;

    gpu_context_t *ctx = gpu_pool_get_context(&pub->ctx_pool, tab_id);
    if (!ctx) return -1;

    return gpu_context_set_config(ctx, cfg);
}

/* -- Get current GPU configuration for a given tab. -- */
int frame_publisher_get_config(frame_publisher_t *pub, uint32_t tab_id,
                                gpu_config_t *cfg)
{
    if (!pub || !cfg) return -1;

    gpu_context_t *ctx = gpu_pool_get_context(&pub->ctx_pool, tab_id);
    if (!ctx) return -1;

    return gpu_context_get_config(ctx, cfg);
}

/* -- Align the renderer string for the active mobile profile. -- */
void frame_publisher_align_renderer(frame_publisher_t *pub, uint32_t tab_id,
                                     const char *profile_id,
                                     const char *gpu_type,
                                     char *out_renderer, size_t out_size)
{
    if (!pub || !out_renderer) return;

    /* Get the context to determine which profile is active */
    gpu_context_t *ctx = gpu_pool_get_context(&pub->ctx_pool, tab_id);
    if (ctx) {
        gpu_align_renderer_string(ctx, profile_id, gpu_type,
                                   out_renderer, out_size);
    } else {
        /* Fallback */
        snprintf(out_renderer, out_size,
                 "ANGLE (Generic GPU, %s, OpenGL 3.2)", gpu_type);
    }
}

/* -- Main iteration: try to render+present frames for all active tabs. -- */
int frame_publisher_iterate(frame_publisher_t *pub)
{
    if (!pub || !pub->running) return 0;

    int presented = 0;

    /* Iterate over all possible tab IDs and try to render/present */
    for (uint32_t tab_id = 0; tab_id < GPU_CTX_POOL_MAX; tab_id++) {
        /* Skip if no context for this tab */
        if (!pub->ctx_pool.contexts[tab_id % GPU_CTX_POOL_MAX].instance) {
            continue;
        }

        /* Acquire a slot */
        frame_slot_t *slot = frame_publisher_acquire_frame(pub, tab_id);
        if (!slot) continue;

        /* Present/render the frame */
        int r = frame_publisher_present_frame(pub, tab_id, slot);
        if (r >= 0) {
            presented++;
        }
    }

    return presented;
}

/* -- Set the overall running state. -- */
void frame_publisher_set_running(frame_publisher_t *pub, bool running)
{
    if (pub) {
        pub->running = running;
    }
}
