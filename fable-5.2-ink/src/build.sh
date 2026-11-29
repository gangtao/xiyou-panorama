#!/bin/sh
# 拼接源码为 ../index.html，再嵌入霞鹜文楷子集。字体文件路径用 FONT 环境变量指定。
cd "$(dirname "$0")/.."
{ cat src/00_head.html; cat src/10_core.js src/20_chars.js src/30_world.js src/40_cast.js src/50_places_a.js src/51_places_b.js src/52_places_c.js src/60_main.js; printf '</script>\n</body>\n</html>\n'; } > index.html
python3 src/font.py
ls -la index.html
