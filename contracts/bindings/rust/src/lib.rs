//! Rust bindings for the Lightweight Tabbed Android Player daemon IPC contract.
//! The gRPC/Unix-socket messages are generated from contracts/proto/daemon-api.proto
//! with prost; the FFI modules mirror contracts/abi/display-shm.h and
//! contracts/abi/input-event.h as #[repr(C)] types.

include!(concat!(env!("OUT_DIR"), "/android.player.daemon.rs"));

pub mod ffi_input;
pub mod ffi_shm;
