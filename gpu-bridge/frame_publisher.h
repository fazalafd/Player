#ifndef FRAME_PUBLISHER_H
#define FRAME_PUBLISHER_H

#include "gpu_bridge.h"

/* -- Frame publisher main struct: ties together GPU context,
    SHM ring buffer, and tab state. -- */

typedef struct {
    gpu_ctx_pool_t ctx_pool;     /* one GPU context per tab */
    gpu_publisher_t publisher;   /* function table / API */
    int shm_fd;                  /* fd to the shared memory ring */
    shm_ring *shm_ring;          /* mapped control page */
    uint32_t slot_stride;        /* bytes per slot (header + payload) */
    bool running;                /* overall pipeline running flag */
    uint32_t next_seq;           /* next frame sequence number */
} frame_publisher_t;

/* -- Initialize the frame publisher.
   - Creates GPU context pool
   - Maps the SHM ring from the display server
   - Returns 0 on success. -- */
int frame_publisher_init(frame_publisher_t *pub, const char *shm_path);

/* -- Destroy the frame publisher, freeing all resources. -- */
void frame_publisher_destroy(frame_publisher_t *pub);

/* -- Begin a frame for the given tab_id.
   - Acquires a slot from the SHM ring.
   - Returns the slot, or NULL if no slots available.
   - When the tab is paused/frozen, returns a no-op slot. -- */
frame_slot_t *frame_publisher_acquire_frame(frame_publisher_t *pub, uint32_t tab_id);

/* -- End/present a frame for the given tab_id.
   - Renders the frame (if not paused) and presents it on the SHM ring.
   - Advances the consumer tail.
   - Returns 0 on success, -1 on error. -- */
int frame_publisher_present_frame(frame_publisher_t *pub, uint32_t tab_id,
                                  frame_slot_t *slot);

/* -- Set tab pause state. Call when a tab is frozen/unfocused.
   - When paused, background tabs are capped at 0-1 FPS.
   - Returns 0 on success. -- */
int frame_publisher_set_paused(frame_publisher_t *pub, uint32_t tab_id, bool paused);

/* -- Configure the GPU for a given tab (resolution, DPI, VSync, format). -- */
int frame_publisher_set_config(frame_publisher_t *pub, uint32_t tab_id,
                                const gpu_config_t *cfg);

/* -- Get current GPU configuration for a given tab. -- */
int frame_publisher_get_config(frame_publisher_t *pub, uint32_t tab_id,
                                gpu_config_t *cfg);

/* -- Align the renderer string for the active mobile profile. -- */
void frame_publisher_align_renderer(frame_publisher_t *pub, uint32_t tab_id,
                                     const char *profile_id,
                                     const char *gpu_type,
                                     char *out_renderer, size_t out_size);

/* -- Main iteration: try to render+present frames for all active tabs.
   - Call this from the main render loop.
   - Returns the number of frames presented. -- */
int frame_publisher_iterate(frame_publisher_t *pub);

/* -- Set the overall running state. -- */
void frame_publisher_set_running(frame_publisher_t *pub, bool running);

#endif /* FRAME_PUBLISHER_H */
