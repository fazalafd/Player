//! FFI mirror of contracts/abi/display-shm.h (shared-memory frame transport ABI).
//! Layout must match the C header exactly: fixed-width fields, natural alignment.

/// Magic identifying a valid shm control page ("APDS").
pub const SHM_MAGIC: u32 = 0x41504453;
pub const SHM_VERSION: u32 = 1;
pub const SHM_MAX_SLOTS: u32 = 64;

#[repr(C)]
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum shm_frame_format {
    Invalid = 0,
    Rgba8888 = 1,
    Rgbx8888 = 2,
    Nv12 = 3,
    Yuv420 = 4,
}

#[repr(C)]
#[derive(Debug, Clone, Copy)]
pub struct shm_frame_header {
    pub width: u32,
    pub height: u32,
    pub stride: u32,
    pub format: u32,
    pub fence_fd: i32,
    pub pad0: u32,
    pub seq: u64,
    pub timestamp_ns: u64,
    pub dma_buf_id: u64,
    pub dma_buf_offset: u64,
    pub dma_buf_size: u32,
    pub flags: u32,
}

#[repr(C)]
#[derive(Debug, Clone, Copy)]
pub struct shm_ring {
    pub magic: u32,
    pub version: u32,
    pub slot_count: u32,
    pub slot_stride: u32,
    pub head: u32,
    pub tail: u32,
    pub head_seq: u64,
    pub tail_seq: u64,
    pub flags: u32,
    pub pad: [u32; 3],
    /* flexible array of slots follows in C; not represented here */
}

#[repr(C)]
#[derive(Debug, Clone, Copy)]
pub struct shm_dma_buf_export {
    pub fd: i32,
    pub pad0: u32,
    pub size: u64,
    pub offset: u64,
    pub format: u32,
    pub stride: u32,
    pub width: u32,
    pub height: u32,
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn layout_matches_c_abi() {
        assert_eq!(core::mem::size_of::<shm_frame_header>(), 64);
        assert_eq!(core::mem::align_of::<shm_frame_header>(), 8);
        assert_eq!(core::mem::size_of::<shm_ring>(), 56);
        assert_eq!(core::mem::size_of::<shm_dma_buf_export>(), 40);
    }
}
