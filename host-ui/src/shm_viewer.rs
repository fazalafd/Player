//! Shared-memory frame reader: maps the gpu-bridge SHM ring
//! (`contracts/abi/display-shm.h`, magic 0x41504453 "APDS") and exposes the
//! latest frame's metadata so the frontend can size its viewport canvas.
//!
//! The ring is exposed by gpu-bridge/daemon at a well-known path. When running
//! headless or before the daemon publishes a ring, all operations degrade
//! gracefully (return None / an error) instead of crashing.

use libc::{mmap, munmap, MAP_FAILED, MAP_SHARED, PROT_READ};
use std::fs::File;
use std::os::unix::io::AsRawFd;
use std::ptr;

use android_player_daemon::ffi_shm::{shm_frame_header, shm_ring};
use android_player_daemon::ffi_shm::{SHM_MAGIC, SHM_VERSION, SHM_MAX_SLOTS};

const RING_SIZE: usize = 56;
const HEADER_SIZE: usize = 64;

const DEFAULT_RING_PATH: &str = "/run/android-player/shm/ring";
const DEFAULT_DMA_DIR: &str = "/run/android-player/shm";

#[derive(Debug, Clone, serde::Serialize)]
pub struct FrameInfo {
    pub width: u32,
    pub height: u32,
    pub stride: u32,
    pub format: u32,
    pub seq: u64,
    pub timestamp_ns: u64,
    pub dma_buf_id: i32,
    pub dma_buf_offset: u64,
    pub dma_buf_size: u64,
    pub flags: u32,
}

pub struct ShmViewer {
    map: *mut u8,
    len: usize,
    _file: File,
}

impl ShmViewer {
    pub fn new() -> Result<Self, String> {
        let path = std::env::var("ANDROID_PLAYER_SHM_RING")
            .unwrap_or_else(|_| DEFAULT_RING_PATH.into());
        let file = File::open(&path).map_err(|e| format!("open shm ring {path}: {e}"))?;
        let len = file
            .metadata()
            .map_err(|e| e.to_string())?
            .len() as usize;
        let map = unsafe {
            mmap(
                ptr::null_mut(),
                len,
                PROT_READ,
                MAP_SHARED,
                file.as_raw_fd(),
                0,
            )
        };
        if map == MAP_FAILED {
            return Err("mmap shm ring failed".into());
        }
        Ok(Self { map: map as *mut u8, len, _file: file })
    }

    pub fn latest_frame(&self) -> Option<FrameInfo> {
        if self.len < RING_SIZE {
            return None;
        }
        let ring: &shm_ring = unsafe { &*(self.map as *const shm_ring) };
        if ring.magic != SHM_MAGIC || ring.version != SHM_VERSION {
            return None;
        }
        let slot_count = ring.slot_count as usize;
        if slot_count == 0 || slot_count > SHM_MAX_SLOTS as usize {
            return None;
        }
        let head = ring.head as usize % slot_count;
        let slot_off = RING_SIZE + head * ring.slot_stride as usize;
        if slot_off + HEADER_SIZE > self.len {
            return None;
        }
        let hdr: &shm_frame_header =
            unsafe { &*(self.map.add(slot_off) as *const shm_frame_header) };
        if hdr.width == 0 || hdr.height == 0 {
            return None;
        }
        Some(FrameInfo {
            width: hdr.width,
            height: hdr.height,
            stride: hdr.stride,
            format: hdr.format as u32,
            seq: hdr.seq,
            timestamp_ns: hdr.timestamp_ns,
            dma_buf_id: hdr.dma_buf_id as i32,
            dma_buf_offset: hdr.dma_buf_offset,
            dma_buf_size: hdr.dma_buf_size as u64,
            flags: hdr.flags,
        })
    }

    pub fn frame_pixels(&self, info: &FrameInfo) -> Option<Vec<u8>> {
        // DMA-BUF backing exposed per-frame by gpu-bridge.
        let path = format!("{DEFAULT_DMA_DIR}/dma_{}", info.dma_buf_id);
        let data = std::fs::read(&path).ok()?;
        let start = info.dma_buf_offset as usize;
        let end = start.saturating_add(info.dma_buf_size as usize);
        if end > data.len() {
            return None;
        }
        Some(data[start..end].to_vec())
    }
}

impl Drop for ShmViewer {
    fn drop(&mut self) {
        if !self.map.is_null() {
            unsafe { munmap(self.map as *mut _, self.len) };
        }
    }
}

unsafe impl Send for ShmViewer {}
unsafe impl Sync for ShmViewer {}

/// TAURI COMMAND: latest frame metadata for the viewport canvas.
#[tauri::command]
pub fn get_frame(_dma_buf_id: i32) -> Result<FrameInfo, String> {
    let viewer = ShmViewer::new()?;
    viewer.latest_frame().ok_or("no frame available in shm ring".into())
}
