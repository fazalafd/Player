#ifndef ANDROID_PLAYER_DISPLAY_SHM_H
#define ANDROID_PLAYER_DISPLAY_SHM_H

/*
 * display-shm.h — shared-memory frame transport ABI
 * Lightweight Tabbed Android Player (Phase 0 contract).
 *
 * The display server exports one dma-buf per frame slot and maps a shared
 * memory control page holding a fixed-size ring buffer of slot headers.
 * Producers (daemon / GPU) render into slots and advance the ring head;
 * consumers (compositor / tab player) read slots and advance the tail.
 *
 * Cross-process layout rules: only fixed-width integer types, natural
 * alignment (stable between 32-bit and 64-bit Linux for these types), and an
 * explicit on-die magic/version so consumers can detect stale mappings.
 */

#include <stddef.h>
#include <stdint.h>

#define ANDROID_PLAYER_SHM_MAGIC   0x41504453u  /* "APDS" */
#define ANDROID_PLAYER_SHM_VERSION 1u
#define ANDROID_PLAYER_SHM_MAX_SLOTS 64u

enum shm_frame_format {
  SHM_FRAME_FORMAT_INVALID   = 0,
  SHM_FRAME_FORMAT_RGBA8888  = 1,
  SHM_FRAME_FORMAT_RGBX8888  = 2,
  SHM_FRAME_FORMAT_NV12      = 3,
  SHM_FRAME_FORMAT_YUV420    = 4,
};

/* Per-frame header, stored at the start of every ring slot. */
struct shm_frame_header {
  uint32_t width;               /* frame width in pixels */
  uint32_t height;              /* frame height in pixels */
  uint32_t stride;              /* bytes per row (stride) */
  uint32_t format;              /* enum shm_frame_format */
  int32_t  fence_fd;            /* sync_file fence fd, or -1 when unfenced */
  uint32_t pad0;                /* align seq to 8 bytes */
  uint64_t seq;                 /* monotonic frame sequence number */
  uint64_t timestamp_ns;        /* CLOCK_MONOTONIC ns at capture */
  uint64_t dma_buf_id;          /* dma-buf identifier / exported fd */
  uint64_t dma_buf_offset;      /* byte offset into the slot dma-buf */
  uint32_t dma_buf_size;        /* valid bytes of the dma-buf mapping */
  uint32_t flags;               /* future use; must be 0 */
};

/* Ring control page, mapped once and shared between producer and consumer. */
struct shm_ring {
  uint32_t magic;               /* ANDROID_PLAYER_SHM_MAGIC */
  uint32_t version;             /* ANDROID_PLAYER_SHM_VERSION */
  uint32_t slot_count;          /* number of slots (1..ANDROID_PLAYER_SHM_MAX_SLOTS) */
  uint32_t slot_stride;         /* bytes per slot (header + payload) */
  uint32_t head;                /* slot index the producer writes to */
  uint32_t tail;                /* slot index the consumer reads from */
  uint64_t head_seq;            /* sequence of the last produced frame */
  uint64_t tail_seq;            /* sequence of the last consumed frame */
  uint32_t flags;               /* future use; must be 0 */
  uint32_t pad[3];              /* reserved */
  /* slot_count * slot_stride bytes of slot storage follow this page */
  struct shm_frame_header slots[];  /* flexible array, index = slot number */
};

/* dma-buf export descriptor, passed between processes over SCM_RIGHTS. */
struct shm_dma_buf_export {
  int fd;                     /* dma-buf fd received via SCM_RIGHTS */
  uint64_t size;              /* mapping size in bytes */
  uint64_t offset;            /* frame offset within the dma-buf */
  uint32_t format;            /* enum shm_frame_format */
  uint32_t stride;            /* bytes per row */
  uint32_t width;             /* frame width in pixels */
  uint32_t height;            /* frame height in pixels */
};

/* Compile-time layout guarantees (header only when assertions are enabled). */
#ifdef ANDROID_PLAYER_SHM_STATIC_ASSERT
#include <assert.h>
_Static_assert(sizeof(struct shm_frame_header) == 64,
               "shm_frame_header must stay 64 bytes");
_Static_assert(_Alignof(struct shm_frame_header) == 8,
               "shm_frame_header must be 8-byte aligned");
_Static_assert(offsetof(struct shm_frame_header, seq) % 8 == 0,
               "seq must be 8-byte aligned for atomic access");
_Static_assert(sizeof(struct shm_ring) == 56,
               "shm_ring control page must stay 56 bytes");
_Static_assert(sizeof(struct shm_dma_buf_export) == 40,
               "shm_dma_buf_export must stay 40 bytes");
#endif

#endif /* ANDROID_PLAYER_DISPLAY_SHM_H */
