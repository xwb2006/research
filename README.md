# Wenbo Xie (谢文博) · Academic Research Portfolio

独立学术研究作品集源码，部署于 GitHub Pages：<https://xwb2006.github.io/research/>

## 目录结构

```text
research/
├── index.html          # 页面结构与深度研究详情弹窗
├── styles.css          # 视觉样式（亮/暗色、卡片画廊与响应式布局）
├── app.js              # 筛选、检索、SVG 架构图渲染、URL 直达锚点（#study=...）
├── research-data.js    # 全部中英文研究课题配置（日常维护只需编辑此文件）
├── .nojekyll           # 禁用 Jekyll，纯静态极速部署
└── README.md
```

## 后续如何添加新研究或论文链接

打开 `research-data.js`：
1. **给现有课题补加论文 / 代码 / BibTeX**：找到对应课题的 `links`（支持 `paper` / `arxiv` / `code` / `report` / `demo`）和 `bibtex` 字段填入即可。
2. **替换真实架构图**：将图片放到 `assets/` 下，并在课题对象中增加 `figureUrl: "assets/your-figure.png"`，即可自动替代内置 SVG 架构图。
3. **新增研究课题**：在 `studies` 数组中追加一条新对象即可自动出现在画廊、筛选和搜索中。
4. **单独分享某项研究**：点开任意课题后点击右上角“复制本课题链接”，即可生成 `#study=<id>` 直达链接。
