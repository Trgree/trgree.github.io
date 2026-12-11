#!/usr/bin/env bash
# 生成回忆照片缩略图。
#
# 用法（在仓库根目录执行）：
#   bash panhx/generate_thumbnails.sh
#
# 什么时候运行：
#   每次往 panhx/memories.js 的 photos 里新增或修改 Love_files/memories/*.jpg 后。
#
# 约定：
#   - 页面列表只加载 Love_files/memories/thumbs/ 下的缩略图
#   - 整张图等比缩小到长边 480px，不裁剪内容；页面再用 CSS 裁成 4:3 展示
#   - 点击后的灯箱仍加载 Love_files/memories/ 下的原图
#   - 缩略图与原图同名
#   - 依赖 macOS 自带的 sips

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SRC_DIR="$SCRIPT_DIR/Love_files/memories"
THUMB_DIR="$SRC_DIR/thumbs"

if ! command -v sips >/dev/null 2>&1; then
  echo "错误：未找到 sips；此脚本依赖 macOS 自带的 sips。" >&2
  exit 1
fi

if [ ! -d "$SRC_DIR" ]; then
  echo "错误：找不到原图目录 $SRC_DIR" >&2
  exit 1
fi

mkdir -p "$THUMB_DIR"

count=0
shopt -s nullglob
for src in "$SRC_DIR"/*.jpg; do
  name="$(basename "$src")"
  sips -Z 480 -s format jpeg -s formatOptions 68 "$src" --out "$THUMB_DIR/$name" >/dev/null
  count=$((count + 1))
done

echo "已生成/更新 $count 张缩略图：$THUMB_DIR"
echo "页面列表会自动使用 thumbs/ 下的同名文件，灯箱继续使用原图。"
