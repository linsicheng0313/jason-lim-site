# 林思成 · 個人主頁

## 檔案結構

```
jason-lim-site/
├── index.html              ← 主頁（雙擊打開）
├── README.md
└── assets/
    ├── css/main.css        ← 全部樣式
    ├── js/main.js          ← 語言切換、動畫、放大睇相
    └── img/
        ├── blackhole.jpg           ← 首頁背景（AI 渲染黑洞）
        ├── starry-mountain.jpg     ← 攝影作品大圖
        └── starry-mountain-small.jpg ← 首頁右下角小相
```

## 點樣改

- **換相片**：直接覆蓋 `assets/img/starry-mountain.jpg`（同名）即可，大圖同細圖最好一齊換。
- **改文字**：打開 `index.html`，搵 `data-t="..."`；四個語言字典喺 `assets/js/main.js` 底部（YUE、ZH_HANS、I18N.en），中文預設直接寫喺 HTML。
- **改顏色**：`assets/css/main.css` 最上面 `:root` 嘅 `--gold`、`--bg`、`--ink`。
- **改字體**：`index.html` 頂部嘅 Google Fonts 連結，同 CSS 嘅 `--serif`、`--sans`。

## 備註

- 直接雙擊 `index.html` 就用得，唔需要伺服器。
- 上載到網站時，將整個資料夾上載，入口係 `index.html`。
- 字體用 Google Fonts；離線時會自動用系統字體。
