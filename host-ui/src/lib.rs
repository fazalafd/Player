//! Host UI application wiring: Tauri builder, shared state and command registry.

mod commands;
mod daemon_client;
mod keymapper;
mod memory;
mod profiles;
mod proxy;
mod shm_viewer;
mod state;
mod tab_model;

use tauri::Manager;
use state::AppState;

pub fn run() {
    tauri::Builder::default()
        .manage(AppState::new().expect("failed to initialize application state"))
        .invoke_handler(tauri::generate_handler![
            commands::list_profiles,
            commands::apply_profile,
            commands::list_instances,
            commands::create_instance,
            commands::start_instance,
            commands::suspend_instance,
            commands::resume_instance,
            commands::destroy_instance,
            commands::toggle_pin,
            commands::switch_tab,
            shm_viewer::get_frame,
            commands::memory_report,
            commands::proxy_test,
            commands::proxy_bulk_import,
            commands::proxy_set,
            commands::keymap_save,
            commands::keymap_load,
        ])
        .setup(|app| {
            let _handle = app.handle();
            let _window = app.get_webview_window("main");
            eprintln!("Host UI window ready");
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
