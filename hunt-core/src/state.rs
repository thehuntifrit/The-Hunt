// cal.ts の calculateRepop(条件区間・状態判定・メンテ判定・次の境界)と同じ計算
use crate::core::{find_next_spawn, Spec};

const ET_DAY: f64 = 175.0 * 24.0;
const WEATHER: f64 = 1400.0;
const LIMIT_SEC: f64 = 20.0 * 24.0 * 3600.0;
const MAINT_FACTOR: f64 = 0.6;

#[derive(Clone, Copy)]
pub struct Cache { pub applied_factor: f64, pub min_repop: f64, pub start: f64, pub end: f64 }

pub struct Input { pub repop: f64, pub max: f64, pub rank_f: bool, pub last_kill: f64, pub maint_start: f64, pub server_up: f64, pub now: f64 }

pub struct State {
    pub min_repop: f64, pub max_repop: f64, pub elapsed: f64, pub status: &'static str,
    pub cond_start: Option<f64>, pub cond_end: Option<f64>, pub in_window: bool,
    pub stop: bool, pub blocked: bool, pub boundary: f64, pub remaining: f64,
    pub has_condition: bool, pub cache: Option<Cache>,
}

fn repop_range(i: &Input) -> (f64, f64, f64) {
    let start = i.maint_start;
    let mut up = i.server_up;
    let grace = i.now >= start && i.now < start + 1800.0;
    let normal = (i.last_kill + i.repop, i.last_kill + i.max, 1.0);
    if grace && up > start { return normal; }
    if i.now >= start && !grace && up <= start { up = start; }
    if i.last_kill == 0.0 || i.last_kill <= up {
        let f = if i.rank_f { 1.0 } else { MAINT_FACTOR };
        return (up + i.repop * f, up + i.max * f, f);
    }
    normal
}

// JavaScript の Date はミリ秒未満を切り捨てる
fn to_ms(sec: f64) -> f64 { (sec * 1000.0).trunc() / 1000.0 }

pub fn calculate(spec: &Spec, i: &Input, previous: Option<Cache>) -> State {
    let now = i.now;
    let (min, max, factor) = repop_range(i);
    let has_condition = spec.moon_phase.as_deref().map_or(false, |p| !p.is_empty())
        || spec.time_range.is_some() || spec.time_ranges.is_some()
        || spec.weather_range.is_some() || spec.weather_ranges.is_some()
        || spec.has_conditions;

    let mut cache = previous;
    let (mut cond_start, mut cond_end, mut in_window) = (None, None, false);

    if has_condition {
        let need = cache.map_or(true, |c| c.applied_factor != factor || c.min_repop != min || now >= c.end);
        if need {
            let base = min.max(now);
            let lookback = ET_DAY.max(spec.weather_minutes * 60.0 + WEATHER);
            cache = find_next_spawn(spec, base - lookback, base + LIMIT_SEC, base).map(|(a, b)| {
                let start = match previous {
                    Some(p) if a <= p.end && b >= p.start => p.start.min(a),
                    _ => a,
                };
                Cache { applied_factor: factor, min_repop: min, start, end: b }
            });
        }
        if let Some(c) = cache {
            let start = c.start.max(min);
            if start < c.end {
                cond_start = Some(to_ms(start));
                cond_end = Some(to_ms(c.end));
                in_window = now >= start && now < c.end && now >= min;
            }
        }
    }

    let mut elapsed = 0.0;
    let mut status;
    if now >= max {
        status = "MaxOver";
        elapsed = 100.0;
    } else if now < min {
        status = "Next";
    } else {
        status = "PopWindow";
        elapsed = if max <= min { 0.0 } else { (((now - min) / (max - min)) * 100.0).floor().min(100.0) };
        if has_condition && cond_start.map_or(false, |s| s > now) { status = "NextCondition"; }
    }
    if in_window && now >= min && status != "MaxOver" { status = "ConditionActive"; }

    let remaining = match (in_window, cond_end) {
        (true, Some(e)) => e - now,
        _ => match status {
            "MaxOver" => now - max,
            "Next" => match cond_start { Some(s) if has_condition && s > min => s - now, _ => min - now },
            "PopWindow" => max - now,
            "NextCondition" => cond_start.unwrap_or(max) - now,
            _ => max - now,
        },
    };

    let ms = i.maint_start;
    let up = i.server_up;
    let stop = now >= ms + 1800.0 && !(up > ms && now >= up);
    let blocked = ms != 0.0 && now < ms + 1800.0 && (min >= ms || cond_start.map_or(false, |s| s >= ms));
    if stop || blocked { status = "Maintenance"; }

    let boundary = [Some(min), Some(max), cond_start, cond_end, Some(ms), Some(ms + 1800.0), if up > ms { Some(up) } else { None }]
        .into_iter().flatten().filter(|&t| t > now).fold(f64::INFINITY, f64::min);

    State { min_repop: min, max_repop: max, elapsed, status, cond_start, cond_end, in_window, stop, blocked, boundary, remaining, has_condition, cache }
}
