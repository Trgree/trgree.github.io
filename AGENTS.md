# 项目说明

## 常用路径

- 纪念页：`panhx/index.html`
- 回忆数据：`panhx/memories.js`
- 回忆原图：`panhx/Love_files/memories/*.jpg`
- 回忆缩略图：`panhx/Love_files/memories/thumbs/*.jpg`

## 照片开发约定（必须遵守）

- 页面列表只加载缩略图，点击后的灯箱加载原图。
- 每次新增或修改 `panhx/memories.js` 里 `photos.src` 指向的原图后，必须执行：

```bash
bash panhx/generate_thumbnails.sh
```

- 该脚本会把整张原图等比缩小到长边 480px、JPEG 质量 68，生成与原图同名的缩略图，输出到 `panhx/Love_files/memories/thumbs/`，依赖 macOS 自带的 `sips`。不要在脚本里裁剪内容；页面通过 CSS `aspect-ratio: 4/3` + `object-fit: cover` 负责展示裁剪。
- 不要再把原图路径直接写进列表图片的 `src`。`panhx/index.html` 的列表渲染使用占位图 + `data-src` + `data-full`，并通过 `IntersectionObserver` 在接近视口时才加载缩略图。
- 新增 HEIC 照片时，请先转成 JPG，并把 `panhx/memories.js` 的 `src` 改为 `.jpg`；页面和缩略图脚本按 JPG 约定工作。

## 验证方式

- 本地预览：

```bash
python3 -m http.server 8765 --directory .
```

然后访问 `http://localhost:8765/panhx/`。

- 检查首屏只请求少量缩略图，滚动时逐步加载，点击照片后灯箱使用原图。
