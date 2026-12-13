# The Hunt - FF7風SVG素材

## 内容
- `ff7_cursor.svg` : 人差し指カーソル。viewBox 430×220
- `ff7_cursor_small.svg` : メニュー項目向け小型ポインター
- `materia_green.svg` : 緑（魔法）
- `materia_red.svg` : 赤（召喚）
- `materia_yellow.svg` : 黄（コマンド）
- `materia_purple.svg` : 紫（独立）
- `materia_blue.svg` : 青（支援）
- `materia_socket_single.svg` : 単独ソケット枠
- `materia_socket_linked.svg` : 連結ソケット枠

## カーソルのホットスポット
元画像の赤い点を参考に、人差し指先端付近をホットスポットとして想定しています。
SVGのviewBox上ではおよそ `x=385, y=84` です。

CSS例：
```css
.menu-item {
  cursor: url("./assets/ff7_cursor.svg") 385 84, pointer;
}
```

ブラウザやOSによってカスタムカーソルの最大サイズ制限が異なるため、実運用時は表示サイズを小さくした版も用意するか、通常ポインターと併用してください。

## 注意
これらは添付された参考画像をもとに再構成したオリジナルSVG素材です。元画像の文字やパネル背景は含みません。各SVGは個別に色・サイズ・線幅を調整できます。
