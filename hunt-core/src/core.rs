// cal.ts の出現区間探索と同じ計算。違いが出ないよう、処理の順番もそろえている
const ET_HOUR: f64 = 175.0;
const WEATHER: f64 = 1400.0;
const ET_DAY: f64 = ET_HOUR * 24.0;
const MOON_CYCLE: f64 = ET_DAY * 32.0;
const MOON_DURATION: f64 = ET_DAY * 4.0;
const SPEED: f64 = 20.57142857142857;
const MAX_ITER: u32 = 5000;
const LIMIT_SEC: f64 = 20.0 * 24.0 * 3600.0;

#[derive(Clone, Copy)]
pub struct Range { pub start: f64, pub end: f64 }

#[derive(Default)]
pub struct Spec {
    pub moon_phase: Option<String>,
    pub time_range: Option<Range>,
    pub time_ranges: Option<Vec<Range>>,
    pub weather_range: Option<(f64, f64)>,
    pub weather_ranges: Option<Vec<(f64, f64)>>,
    pub weather_minutes: f64,
    pub has_conditions: bool,
    pub first_night: Option<Range>,
    pub other_nights: Option<Range>,
}

type Span = (f64, f64);
type Visit<'a> = dyn FnMut(f64, f64) -> Option<Span> + 'a;

fn moon_phase(sec: f64) -> f64 { ((sec * SPEED) / 86400.0) % 32.0 + 1.0 }

fn weather_seed(sec: f64) -> f64 {
    let unix = (sec / WEATHER).floor() * WEATHER;
    let hours = (unix / ET_HOUR).floor() as i64;
    let days = (unix / ET_HOUR / 24.0).floor() as i64;
    let chunk = ((hours % 24) - (hours % 8) + 8) % 24;
    let seed = (days * 100 + chunk) as i32;
    let step1 = (seed << 11) ^ seed;
    let step2 = ((step1 as u32) >> 8) ^ (step1 as u32);
    (step2 % 100) as f64
}

fn weather_ok(s: &Spec, sec: f64) -> bool {
    let seed = weather_seed(sec);
    if let Some((min, max)) = s.weather_range { return seed >= min && seed <= max; }
    if let Some(list) = &s.weather_ranges { return list.iter().any(|&(min, max)| seed >= min && seed <= max); }
    false
}

fn et_hour(sec: f64) -> f64 { (sec / ET_HOUR).floor() % 24.0 }

fn in_range(r: Range, hour: f64) -> bool {
    if r.start < r.end { hour >= r.start && hour < r.end } else { hour >= r.start || hour < r.end }
}

fn cycle_hits_et(s: &Spec, start: f64) -> bool {
    if s.has_conditions || (s.time_range.is_none() && s.time_ranges.is_none()) { return true; }
    let base = et_hour(start);
    (0..8).any(|h| {
        let hour = (base + h as f64) % 24.0;
        s.time_range.map_or(false, |r| in_range(r, hour))
            || s.time_ranges.as_ref().map_or(false, |l| l.iter().any(|&r| in_range(r, hour)))
    })
}

fn et_ok(s: &Spec, sec: f64) -> bool {
    let check = |r: Range| in_range(r, et_hour(sec));
    if s.has_conditions {
        let p = moon_phase(sec);
        if let Some(r) = s.first_night { if p >= 32.5 || p < 1.5 { return check(r); } }
        if let Some(r) = s.other_nights { if p >= 1.5 && p < 4.5 { return check(r); } }
        return false;
    }
    if let Some(r) = s.time_range { return check(r); }
    if let Some(l) = &s.time_ranges { return l.iter().any(|&r| check(r)); }
    true
}

fn weather_intervals(s: &Spec, from: f64, to: f64, visit: &mut Visit) -> Option<Span> {
    let required = s.weather_minutes * 60.0;
    if s.weather_range.is_none() && s.weather_ranges.is_none() { return visit(from, to); }

    let align = |t: f64| (t / WEATHER).floor() * WEATHER;
    let mut safety = 0u32;
    let mut over = move || { let o = safety > MAX_ITER; safety += 1; o };
    let mut cursor = align(from);

    if required > 0.0 && weather_ok(s, cursor) {
        let back = (from - LIMIT_SEC).max(align(from - required));
        loop {
            let prev = cursor - WEATHER;
            if prev < back || !weather_ok(s, prev) { break; }
            cursor = prev;
        }
    }

    while cursor < to {
        if over() { break; }
        let mut active = None;
        while cursor < to {
            if over() { break; }
            if (required > 0.0 || cycle_hits_et(s, cursor)) && weather_ok(s, cursor) {
                active = Some(cursor);
                break;
            }
            cursor += WEATHER;
            if cursor - from > LIMIT_SEC { break; }
        }
        let Some(start) = active else { break };
        let mut end = start + WEATHER;
        while weather_ok(s, end) {
            if over() { break; }
            end += WEATHER;
        }
        if end - start >= required {
            let a = (start + required).max(from);
            let b = end.min(to);
            if a < b { if let Some(found) = visit(a, b) { return Some(found); } }
        }
        cursor = end;
    }
    None
}

fn et_intervals(s: &Spec, from: f64, to: f64, visit: &mut Visit) -> Option<Span> {
    if s.time_range.is_none() && s.time_ranges.is_none() && !s.has_conditions { return visit(from, to); }
    let mut safety = 0u32;

    if s.has_conditions {
        let mut cursor = (from / ET_HOUR).floor() * ET_HOUR;
        while cursor < to {
            if safety > MAX_ITER { break; }
            safety += 1;
            if et_ok(s, cursor) {
                let start = cursor;
                let mut end = cursor + ET_HOUR;
                while end < to + ET_HOUR && et_ok(s, end) { end += ET_HOUR; }
                let a = start.max(from);
                let b = end.min(to);
                if a < b { if let Some(found) = visit(a, b) { return Some(found); } }
                cursor = end;
            } else {
                cursor += ET_HOUR;
            }
        }
        return None;
    }

    let ranges: Vec<Range> = match &s.time_ranges {
        Some(l) => {
            let mut v = l.clone();
            v.sort_by(|a, b| a.start.partial_cmp(&b.start).unwrap_or(std::cmp::Ordering::Equal));
            v
        }
        None => s.time_range.into_iter().collect(),
    };
    let mut day = (from / ET_DAY).floor() * ET_DAY - ET_DAY;
    while day < to {
        if safety > MAX_ITER { break; }
        safety += 1;
        for r in &ranges {
            let end_hour = if r.start < r.end { r.end } else { r.end + 24.0 };
            let a = (day + r.start * ET_HOUR).max(from);
            let b = (day + end_hour * ET_HOUR).min(to);
            if a < b { if let Some(found) = visit(a, b) { return Some(found); } }
        }
        day += ET_DAY;
    }
    None
}

fn moon_intervals(s: &Spec, point: f64, limit: f64, visit: &mut Visit) -> Option<Span> {
    let phase = match s.moon_phase.as_deref() {
        Some(p) if !p.is_empty() => p,
        _ => return visit(point, limit),
    };
    let target = if phase == "新月" { 32.5 } else { 16.5 };
    let now_phase = moon_phase(point);

    if (phase == "新月" && (now_phase >= 32.5 || now_phase < 4.5))
        || (phase == "満月" && now_phase >= 16.5 && now_phase < 20.5)
    {
        let mut start = point - (now_phase - target) * ET_DAY;
        while start > point { start -= MOON_CYCLE; }
        let end = start + MOON_DURATION;
        if end > point { if let Some(found) = visit(point, end) { return Some(found); } }
    }

    let mut diff = target - now_phase;
    if diff < 0.0 { diff += 32.0; }
    let mut start = point + diff * ET_DAY;
    if start < point { start += MOON_CYCLE; }
    while start < limit {
        if let Some(found) = visit(start, start + MOON_DURATION) { return Some(found); }
        start += MOON_CYCLE;
    }
    None
}

pub fn find_next_spawn(s: &Spec, point: f64, limit: f64, now: f64) -> Option<Span> {
    moon_intervals(s, point, limit, &mut |m0, m1| {
        weather_intervals(s, m0, m1, &mut |w0, w1| {
            et_intervals(s, w0, w1, &mut |e0, e1| {
                let a = e0.max(point);
                if a < e1 && !(now > 0.0 && e1 <= now) { Some((a, e1)) } else { None }
            })
        })
    })
}
