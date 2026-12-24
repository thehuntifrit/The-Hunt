mod core;
mod sort;
mod state;

use serde::{Deserialize, Serialize};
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

fn to_spec(m: MobInput) -> core::Spec {
    let has_conditions = m.conditions.is_some();
    let (first, other) = match m.conditions {
        Some(c) => (c.first_night, c.other_nights),
        None => (None, None),
    };
    core::Spec {
        moon_phase: m.moon_phase,
        time_range: m.time_range.map(range),
        time_ranges: m.time_ranges.map(|l| l.into_iter().map(range).collect()),
        weather_range: m.weather_seed_range,
        weather_ranges: m.weather_seed_ranges,
        weather_minutes: m.weather_duration.and_then(|d| d.minutes).unwrap_or(0.0),
        has_conditions,
        first_night: first.and_then(|n| n.time_range).map(range),
        other_nights: other.and_then(|n| n.time_range).map(range),
    }
}

/// 見つかれば [開始, 終了]、なければ空の配列
#[wasm_bindgen]
pub fn find_next_spawn(mob: JsValue, point: f64, limit: f64, now: f64) -> Result<Vec<f64>, JsValue> {
    let spec = to_spec(serde_wasm_bindgen::from_value(mob)?);
    Ok(match core::find_next_spawn(&spec, point, limit, now) {
        Some((a, b)) => vec![a, b],
        None => Vec::new(),
    })
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct RepopInput { repop_seconds: f64, max_repop_seconds: f64, rank: String }

#[derive(Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct CacheIo { applied_factor: f64, min_repop: f64, start: f64, end: f64 }

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct StateOut {
    min_repop: f64, max_repop: f64, elapsed_percent: f64, status: &'static str,
    cond_start: Option<f64>, cond_end: Option<f64>, is_in_condition_window: bool,
    is_maintenance_stop: bool, is_blocked_by_maintenance: bool,
    next_boundary_sec: f64, remaining_sec: f64, has_condition: bool, cache: Option<CacheIo>,
}

#[wasm_bindgen]
pub fn calculate_state(mob: JsValue, last_kill: f64, maint_start: f64, server_up: f64, now: f64, cache: JsValue) -> Result<JsValue, JsValue> {
    let r: RepopInput = serde_wasm_bindgen::from_value(mob.clone())?;
    let spec = to_spec(serde_wasm_bindgen::from_value(mob)?);
    let previous: Option<CacheIo> = serde_wasm_bindgen::from_value(cache)?;
    let input = state::Input {
        repop: r.repop_seconds, max: r.max_repop_seconds, rank_f: r.rank == "F",
        last_kill, maint_start, server_up, now,
    };
    let s = state::calculate(&spec, &input, previous.map(|c| state::Cache {
        applied_factor: c.applied_factor, min_repop: c.min_repop, start: c.start, end: c.end,
    }));
    Ok(serde_wasm_bindgen::to_value(&StateOut {
        min_repop: s.min_repop, max_repop: s.max_repop, elapsed_percent: s.elapsed, status: s.status,
        cond_start: s.cond_start, cond_end: s.cond_end, is_in_condition_window: s.in_window,
        is_maintenance_stop: s.stop, is_blocked_by_maintenance: s.blocked,
        next_boundary_sec: s.boundary, remaining_sec: s.remaining, has_condition: s.has_condition,
        cache: s.cache.map(|c| CacheIo { applied_factor: c.applied_factor, min_repop: c.min_repop, start: c.start, end: c.end }),
    })?)
}

#[wasm_bindgen]
pub fn sort_mobs(data: &[f64]) -> Vec<u32> { sort::order(data) }
