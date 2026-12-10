use std::fs;
use std::path::{Path, PathBuf};
use std::time::{SystemTime, UNIX_EPOCH};

use base64::engine::general_purpose::STANDARD;
use base64::Engine as _;
use tauri::Manager;

const DEFAULT_FILENAME: &str = "watermark-export.png";

/// Sanitize a user-supplied filename so it contains no path separators or unsafe characters.
pub fn sanitize_filename(raw: &str) -> String {
    let base = raw
        .rsplit(['/', '\\'])
        .next()
        .unwrap_or("")
        .trim();

    let mut cleaned: String = base
        .chars()
        .filter(|c| !c.is_control() && !matches!(c, '<' | '>' | ':' | '"' | '/' | '\\' | '|' | '?' | '*'))
        .collect();

    while cleaned.starts_with('.') {
        cleaned.remove(0);
    }
    cleaned = cleaned.trim().to_string();

    if cleaned.is_empty() || cleaned == "." || cleaned == ".." {
        return DEFAULT_FILENAME.to_string();
    }

    cleaned
}

/// Strip an optional `data:...;base64,` prefix and decode a base64 payload.
pub fn decode_base64_payload(input: &str) -> Result<Vec<u8>, String> {
    let trimmed = input.trim();
    let payload = if let Some(rest) = trimmed.strip_prefix("data:") {
        if let Some(idx) = rest.find(";base64,") {
            &rest[idx + ";base64,".len()..]
        } else if let Some(idx) = rest.find(',') {
            &rest[idx + 1..]
        } else {
            trimmed
        }
    } else {
        trimmed
    };

    let compact: String = payload.chars().filter(|c| !c.is_ascii_whitespace()).collect();
    if compact.is_empty() {
        return Err("Empty export payload".to_string());
    }

    STANDARD
        .decode(compact.as_bytes())
        .map_err(|err| format!("Failed to decode base64 payload: {err}"))
}

/// Resolve a non-colliding output file path inside `dir`, appending a timestamp suffix if needed.
pub fn unique_output_path(dir: &Path, filename: &str) -> PathBuf {
    let candidate = dir.join(filename);
    if !candidate.exists() {
        return candidate;
    }

    let millis = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_millis())
        .unwrap_or(0);

    let file_path = Path::new(filename);
    let stem = file_path
        .file_stem()
        .and_then(|s| s.to_str())
        .filter(|s| !s.is_empty())
        .unwrap_or("export");
    let ext = file_path.extension().and_then(|s| s.to_str());

    let stamped_name = match ext {
        Some(e) if !e.is_empty() => format!("{stem}_{millis}.{e}"),
        _ => format!("{stem}_{millis}"),
    };
    let stamped_path = dir.join(stamped_name);
    if !stamped_path.exists() {
        return stamped_path;
    }

    let mut counter = 1u32;
    loop {
        let retry_name = match ext {
            Some(e) if !e.is_empty() => format!("{stem}_{millis}_{counter}.{e}"),
            _ => format!("{stem}_{millis}_{counter}"),
        };
        let retry_path = dir.join(retry_name);
        if !retry_path.exists() {
            return retry_path;
        }
        counter += 1;
    }
}

fn resolve_writable_export_dir(app: &tauri::AppHandle) -> Result<PathBuf, String> {
    let resolver = app.path();

    #[cfg(target_os = "ios")]
    let candidates: Vec<Option<PathBuf>> = vec![
        resolver.document_dir().ok(),
        resolver.app_data_dir().ok(),
    ];

    #[cfg(not(target_os = "ios"))]
    let candidates: Vec<Option<PathBuf>> = vec![
        resolver.download_dir().ok(),
        resolver.picture_dir().ok(),
        resolver.document_dir().ok(),
        resolver.app_data_dir().ok(),
    ];

    for dir in candidates.into_iter().flatten() {
        if fs::create_dir_all(&dir).is_ok() {
            return Ok(dir);
        }
    }

    Err("Unable to resolve a writable export directory".to_string())
}

#[tauri::command]
fn save_export_file(
    app: tauri::AppHandle,
    filename: String,
    data_base64: String,
) -> Result<String, String> {
    let safe_name = sanitize_filename(&filename);
    let bytes = decode_base64_payload(&data_base64)?;
    let export_dir = resolve_writable_export_dir(&app)?;
    let target_path = unique_output_path(&export_dir, &safe_name);

    fs::write(&target_path, &bytes)
        .map_err(|err| format!("Failed to write export file: {err}"))?;

    Ok(target_path.to_string_lossy().into_owned())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![save_export_file])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn sanitize_filename_strips_traversal_and_invalid_chars() {
        assert_eq!(sanitize_filename("../../etc/passwd"), "passwd");
        assert_eq!(sanitize_filename(r"C:\tmp\my:bad*file?.png"), "mybadfile.png");
        assert_eq!(sanitize_filename("...hidden.png"), "hidden.png");
        assert_eq!(sanitize_filename("   "), DEFAULT_FILENAME);
        assert_eq!(sanitize_filename("../.."), DEFAULT_FILENAME);
        assert_eq!(sanitize_filename("水印成品_01.png"), "水印成品_01.png");
    }

    #[test]
    fn decode_base64_payload_handles_data_url_and_raw_base64() {
        let raw = STANDARD.encode(b"PNG_DATA_TEST");
        assert_eq!(decode_base64_payload(&raw).unwrap(), b"PNG_DATA_TEST");

        let data_url = format!("data:image/png;base64, {raw}\n");
        assert_eq!(decode_base64_payload(&data_url).unwrap(), b"PNG_DATA_TEST");

        assert!(decode_base64_payload("   ").is_err());
        assert!(decode_base64_payload("not!valid!base64!").is_err());
    }

    #[test]
    fn unique_output_path_avoids_overwriting_existing_file() {
        let tmp = std::env::temp_dir().join(format!(
            "watermark_studio_test_{}",
            SystemTime::now()
                .duration_since(UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        fs::create_dir_all(&tmp).unwrap();

        let first = unique_output_path(&tmp, "output.png");
        assert_eq!(first, tmp.join("output.png"));

        fs::write(&first, b"one").unwrap();
        let second = unique_output_path(&tmp, "output.png");
        assert_ne!(second, first);
        assert_eq!(second.extension().and_then(|s| s.to_str()), Some("png"));
        let second_name = second.file_name().unwrap().to_str().unwrap();
        assert!(second_name.starts_with("output_"));

        let _ = fs::remove_dir_all(&tmp);
    }
}
