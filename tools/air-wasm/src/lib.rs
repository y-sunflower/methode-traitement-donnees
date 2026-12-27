//! Browser bindings for the Air parser and formatter used by the course editor.

use air_r_formatter::{context::RFormatOptions, format_node};
use air_r_parser::{RParserOptions, parse};
use biome_diagnostics::{Diagnostic, PrintDescription};
use serde_json::json;
use wasm_bindgen::prelude::*;

/// Returns the first syntax diagnostics as JSON with UTF-16 offsets.
///
/// # Errors
/// Returns an error if serialization fails.
#[wasm_bindgen]
pub fn diagnose_r(source: &str) -> Result<String, JsError> {
    let parsed = parse(source, RParserOptions::default());
    let offset = |byte: u32| {
        let boundary = source.floor_char_boundary(byte as usize);
        source[..boundary].encode_utf16().count()
    };
    let diagnostics: Vec<_> = parsed
        .diagnostics()
        .iter()
        .take(20)
        .map(|diagnostic| {
            let (start, end) = diagnostic.location().span.map_or((0, 0), |span| {
                (offset(span.start().into()), offset(span.end().into()))
            });
            json!({
                "start": start,
                "end": end,
                "message": PrintDescription(diagnostic).to_string(),
            })
        })
        .collect();
    Ok(serde_json::to_string(&diagnostics)?)
}

/// Formats an R program using Air's defaults.
///
/// # Errors
/// Returns an error if the program contains a syntax error or Air cannot print it.
#[wasm_bindgen]
pub fn format_r(source: &str) -> Result<String, JsError> {
    let parsed = parse(source, RParserOptions::default());
    if parsed.has_errors() {
        return Err(JsError::new(
            "corrigez la syntaxe avant de formater le code",
        ));
    }
    let formatted = format_node(RFormatOptions::default(), &parsed.syntax())?;
    Ok(formatted.print()?.into_code())
}
