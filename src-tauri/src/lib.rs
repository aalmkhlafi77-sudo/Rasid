#[tauri::command]
fn open_designer_site() -> Result<(), String> {
    std::process::Command::new("explorer.exe")
        .arg("https://almkhlafi.carpetbazar.org/")
        .spawn()
        .map(|_| ())
        .map_err(|error| error.to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![open_designer_site])
        .plugin(tauri_plugin_clipboard_manager::init())
        .run(tauri::generate_context!())
        .expect("error while running Rasid");
}
