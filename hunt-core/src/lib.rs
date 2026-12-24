mod core;

use serde::Deserialize;
use wasm_bindgen::prelude::*;

#[derive(Deserialize, Clone, Copy)]
struct TimeRange { start: f64, end: f64 }

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct Night { time_range: Option<TimeRange> }

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct Conditions { first_night: Option<Night>, other_nights: Option<Night> }

#[derive(Deserialize)]
struct Duration { minutes: Option<f64> }

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct MobInput {
    moon_phase: Option<String>,
    time_range: Option<TimeRange>,
    time_ranges: Option<Vec<TimeRange>>,
    weather_seed_range: Option<(f64, f64)>,
    weather_seed_ranges: Option<Vec<(f64, f64)>>,
    weather_duration: Option<Duration>,
    conditions: Option<Conditions>,
}

fn range(r: TimeRange) -> core::Range { core::Range { start: r.start, end: r.end } }

/// 見つかれば [開始, 終了]、なければ空の配列
#[wasm_bindgen]
pub fn find_next_spawn(mob: JsValue, point: f64, limit: f64, now: f64) -> Result<Vec<f64>, JsValue> {
    let m: MobInput = serde_wasm_bindgen::from_value(mob)?;
    let has_conditions = m.conditions.is_some();
    let (first, other) = match m.conditions {
        Some(c) => (c.first_night, c.other_nights),
        None => (None, None),
    };
    let spec = core::Spec {
        moon_phase: m.moon_phase,
        time_range: m.time_range.map(range),
        time_ranges: m.time_ranges.map(|l| l.into_iter().map(range).collect()),
        weather_range: m.weather_seed_range,
        weather_ranges: m.weather_seed_ranges,
        weather_minutes: m.weather_duration.and_then(|d| d.minutes).unwrap_or(0.0),
        has_conditions,
        first_night: first.and_then(|n| n.time_range).map(range),
        other_nights: other.and_then(|n| n.time_range).map(range),
    };
    Ok(match core::find_next_spawn(&spec, point, limit, now) {
        Some((a, b)) => vec![a, b],
        None => Vec::new(),
    })
}
