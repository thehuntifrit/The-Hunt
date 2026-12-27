// mobSorter.ts の allTabComparator と同じ並び順
use std::cmp::Ordering;

pub const FIELDS: usize = 9;

struct Row {
    maint: bool, status: u8, in_window: bool, max: f64, min: f64,
    pct: f64, rank: u8, expansion: f64, no: u32,
}

// status: 1=MaxOver 2=出現中(PopWindow/ConditionActive/NextCondition) 0=その他
// rank: 0=S 1=A 2=F 99=その他
fn group(r: &Row) -> u8 {
    if r.maint { 3 } else if r.status == 1 { 0 } else if r.status == 2 { 1 } else { 2 }
}

fn over_priority(rank: u8) -> u8 { match rank { 0 => 0, 2 => 1, 1 => 2, _ => 99 } }

fn num(a: f64, b: f64) -> Ordering { a.partial_cmp(&b).unwrap_or(Ordering::Equal) }

fn by_expansion_and_no(a: &Row, b: &Row) -> Ordering {
    if !a.expansion.is_nan() && !b.expansion.is_nan() && a.expansion != b.expansion {
        return num(b.expansion, a.expansion);
    }
    (a.no % 10).cmp(&(b.no % 10)).then((a.no / 10 % 1000).cmp(&(b.no / 10 % 1000)))
}

fn compare(a: &Row, b: &Row) -> Ordering {
    let head = a.maint.cmp(&b.maint).then(group(a).cmp(&group(b)));
    if head != Ordering::Equal { return head; }

    let (a_over, b_over) = (a.status == 1, b.status == 1);
    if a_over != b_over { return b_over.cmp(&a_over); }
    if a_over {
        if (a.rank == 0 || a.rank == 2) && (b.rank == 0 || b.rank == 2) {
            let o = b.in_window.cmp(&a.in_window).then(num(a.max, b.max));
            if o != Ordering::Equal { return o; }
        }
        return over_priority(a.rank).cmp(&over_priority(b.rank)).then_with(|| by_expansion_and_no(a, b));
    }

    if a.in_window != b.in_window { return b.in_window.cmp(&a.in_window); }

    let or_inf = |v: f64| if v == 0.0 { f64::INFINITY } else { v };
    let g = group(a);
    if g >= 2 {
        let o = num(or_inf(a.min), or_inf(b.min));
        if o != Ordering::Equal { return o; }
    }
    let mut o = num(b.pct, a.pct);
    if g == 1 { o = o.then(num(or_inf(a.max), or_inf(b.max))); }
    o.then(a.rank.cmp(&b.rank)).then_with(|| by_expansion_and_no(a, b))
}

/// data は1体あたり FIELDS 個の数値。戻り値は並べ替え後の元の位置
pub fn order(data: &[f64]) -> Vec<u32> {
    let rows: Vec<Row> = data.chunks_exact(FIELDS).map(|c| Row {
        maint: c[0] != 0.0, status: c[1] as u8, in_window: c[2] != 0.0, max: c[3], min: c[4],
        pct: c[5].floor(), rank: c[6] as u8, expansion: c[7], no: c[8] as u32,
    }).collect();
    let mut idx: Vec<u32> = (0..rows.len() as u32).collect();
    idx.sort_by(|&i, &j| compare(&rows[i as usize], &rows[j as usize]));
    idx
}
