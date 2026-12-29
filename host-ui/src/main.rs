use log::info;

fn main() {
    env_logger::init();
    info!("Starting android-player host UI");

    host_ui::run();
}
