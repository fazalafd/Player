// ABI compile-time checks for display-shm.h and input-event.h
// Compile with: gcc -std=c11 -I abi -Wall -Wextra -Werror -DANDROID_PLAYER_SHM_STATIC_ASSERT -DANDROID_PLAYER_INPUT_STATIC_ASSERT abi_check.c -o abi_check

#define ANDROID_PLAYER_SHM_STATIC_ASSERT
#define ANDROID_PLAYER_INPUT_STATIC_ASSERT

#include "display-shm.h"
#include "input-event.h"

ANDROID_PLAYER_SHM_STATIC_ASSERT
ANDROID_PLAYER_INPUT_STATIC_ASSERT

int main(void) {
  struct shm_frame_header fh = {0};
  struct shm_ring r = {0};
  struct shm_dma_buf_export e = {0};
  union input_event ev = {0};

  (void)fh; (void)r; (void)e; (void)ev;

  /* Verify documented ABI fields exist and are reachable. */
  fh.width = 1920;
  fh.height = 1080;
  fh.stride = 1920 * 4;
  fh.format = SHM_FRAME_FORMAT_RGBA8888;
  fh.fence_fd = -1;
  fh.seq = 1;
  fh.timestamp_ns = 0;
  fh.dma_buf_id = 7;
  fh.dma_buf_offset = 0;
  fh.dma_buf_size = 0;
  fh.flags = 0;

  r.magic = ANDROID_PLAYER_SHM_MAGIC;
  r.version = ANDROID_PLAYER_SHM_VERSION;
  r.slot_count = 4;
  r.slot_stride = 4096;
  r.head = 0;
  r.tail = 0;
  r.head_seq = 0;
  r.tail_seq = 0;
  r.flags = 0;

  e.fd = -1;
  e.size = 0;
  e.offset = 0;
  e.format = SHM_FRAME_FORMAT_NV12;
  e.stride = 1920;
  e.width = 1920;
  e.height = 1080;

  /* TOOL_TYPE_FINGER touch event */
  ev.touch.hdr.type = INPUT_EVENT_TOUCH;
  ev.touch.hdr.size = (uint32_t)sizeof(struct input_touch_event);
  ev.touch.action = INPUT_TOUCH_ACTION_DOWN;
  ev.touch.tool_type = INPUT_TOOL_TYPE_FINGER;
  ev.touch.pointer_id = 0;
  ev.touch.pointer_count = 1;
  ev.touch.x = 0.5f;
  ev.touch.y = 0.5f;
  ev.touch.pressure = 1.0f;

  return 0;
}
