// 告知・メンテ欄(Rust UI の試作)
use leptos::mount::mount_to;
use leptos::prelude::*;
use std::cell::RefCell;
use wasm_bindgen::prelude::*;
use web_sys::{Element, HtmlElement};

#[derive(Clone, Copy)]
struct Info {
    maintenance: RwSignal<String>,
    telop: RwSignal<String>,
}

thread_local! {
    static PANELS: RefCell<Vec<Info>> = RefCell::new(Vec::new());
}

fn elements(selector: &str) -> Vec<Element> {
    let Some(document) = web_sys::window().and_then(|w| w.document()) else { return Vec::new() };
    let Ok(list) = document.query_selector_all(selector) else { return Vec::new() };
    (0..list.length()).filter_map(|i| list.item(i)?.dyn_into::<Element>().ok()).collect()
}

// 「//」と「<br>」で改行する
fn lines(message: &str) -> Vec<String> {
    let mut text = message.to_string();
    for tag in ["<br>", "<BR>", "<Br>", "<bR>"] {
        text = text.replace(tag, "//");
    }
    text.split("//").map(str::to_string).collect()
}

fn telop_view(message: String) -> impl IntoView {
    if message.is_empty() {
        return view! { <span>"メッセージはありません。"</span> }.into_any();
    }
    let parts = lines(&message)
        .into_iter()
        .enumerate()
        .map(|(i, part)| view! { {(i > 0).then(|| view! { <br/> })} {part} })
        .collect_view();
    view! { <span>{parts}</span> }.into_any()
}

#[wasm_bindgen]
pub fn mount_info() {
    let info = PANELS.with(|p| p.borrow().first().copied());
    if info.is_some() {
        return;
    }
    let maintenance_panels = elements(".js-maintenance-content");
    let telop_panels = elements(".js-telop-content");
    let Some(root) = web_sys::window().and_then(|w| w.document()).and_then(|d| d.body()) else { return };

    // 状態の持ち主になる、画面に出ない要素
    let Ok(host) = root.owner_document().unwrap().create_element("div") else { return };
    let host: HtmlElement = host.unchecked_into();
    mount_to(host, move || {
        let info = Info { maintenance: RwSignal::new(String::new()), telop: RwSignal::new(String::new()) };
        for panel in maintenance_panels {
            panel.set_text_content(Some(""));
            mount_to(panel.unchecked_into(), move || view! { {move || info.maintenance.get()} }).forget();
        }
        for panel in telop_panels {
            panel.set_text_content(Some(""));
            mount_to(panel.unchecked_into(), move || view! { {move || telop_view(info.telop.get())} }).forget();
        }
        PANELS.with(|p| p.borrow_mut().push(info));
    })
    .forget();
}

#[wasm_bindgen]
pub fn update_info(maintenance: String, has_maintenance: bool, telop: String) {
    for panel in elements(".js-maintenance-content") {
        let classes = panel.class_list();
        let _ = classes.toggle_with_force("is-maint-time", has_maintenance);
        let _ = classes.toggle_with_force("is-maint-empty", !has_maintenance);
    }
    let Some(info) = PANELS.with(|p| p.borrow().first().copied()) else { return };
    info.maintenance.set(maintenance);
    info.telop.set(if telop.trim().is_empty() { String::new() } else { telop });
}
