# The Hunt - FF7風SVG素材

## 内容
- `ff7_cursor.svg` : 人差し指カーソル（viewBox `0 0 120 60`）
- `ff7_cursor_small.svg` : メニュー項目向け小型ポインター（`32×16`、viewBox `0 0 120 60`）
- `materia_green.svg` : 緑（魔法 / Magic）
- `materia_red.svg` : 赤（召喚 / Summon）
- `materia_yellow.svg` : 黄（コマンド / Command）
- `materia_purple.svg` : 紫（独立 / Independent）
- `materia_blue.svg` : 青（支援 / Support）
- `materia_socket_single.svg` : 単独ソケット枠（`88×88`）
- `materia_socket_linked.svg` : 連結ソケット枠（`188×88`）

## カーソルのホットスポット
参考画像（`Gemini_Generated_Image_rw6zjprw6zjprw6z.jpeg`）の指定に合わせ、人差し指先端付近の `x=105, y=25` をホットスポットとしています。

CSS例：
```css
.menu-item {
  cursor: url("./ff7_cursor.svg") 105 25, auto;
}
```

※ブラウザや OS によってカスタムカーソルの最大サイズ制限が異なるため、メニュー選択表示には `ff7_cursor_small.svg` 等を `<img>` や CSS `background` として併用するのがおすすめです。
