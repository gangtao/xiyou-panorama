# 三维《西游记》全景

用 three.js 在浏览器里搭出的一幅《西游记》立体长卷。32 处名场面放在同一片山海里，人物都会动，每处循环演一段主要情节并配中文字幕，妖怪会现出原形。

同一个题目做了两轮、两个模型的版本，源码按模型分目录：

| 目录 | 模型 | 怎么做出来的 | 在线访问 |
| --- | --- | --- | --- |
| [opus-5.5/](opus-5.5/) | Opus 5.5 | 6 轮人工反馈迭代 | https://gangtao.github.io/xiyou-panorama/opus-5.5/ |
| [fable-5.2/](fable-5.2/) | Fable 5.2 | 按 [prompt-v1.md](prompt-v1.md) 一次生成 | https://gangtao.github.io/xiyou-panorama/fable-5.2/ |
| [opus-5.5-ink/](opus-5.5-ink/) | Opus 5.5 | 国画水墨风格样板（黑风山一处，精细人物、贴图和光照） | https://gangtao.github.io/xiyou-panorama/opus-5.5-ink/ |
| [fable-5.2-ink/](fable-5.2-ink/) | Fable 5.2 | 按水墨版提示词生成全图，再按 9 条反馈修改 | https://gangtao.github.io/xiyou-panorama/fable-5.2-ink/ |

## 提示词

- [prompt.md](prompt.md)：最新的第 3 版，水墨风格，收进了水墨版所有反馈（全景、自由缩放旋转、三根滑杆的视角面板、可横滑的地名条、纸纹贴在景物上、人物细线、透明字幕）。
- [prompt-v2.md](prompt-v2.md)：第 2 版，第一次改成水墨风格。
- [prompt-v1.md](prompt-v1.md)：第 1 版，把 Opus 版 6 轮迭代的要求合成的一次性提示词。

## 技能

[skill/SKILL.md](skill/SKILL.md) 把整个制作过程写成了一个技能：给任意故事、小说或名画，照着做一幅三维水墨长卷（定范围、写提示词、先做样板、铺开全图、截图自查、发布）。

## 水墨版

![水墨版截图](fable-5.2-ink/contact-sheet.jpg)

水墨效果全部在一遍全屏后期里完成：深度和法线算出墨线，用噪声做提按、飞白和晕染；纸纹按每个像素的世界坐标贴在景物表面，随镜头一起动；人物材质打了标记，墨线只有山石的三分之一粗。重新构建：`FONT=霞鹜文楷.woff2 sh fable-5.2-ink/src/build.sh`。

## 第一轮对比

![对照截图](side-by-side.jpg)

左边是 Opus，右边是 Fable。每张图都是点同一个地名按钮后等 9 秒截的。

| | Opus 5.5（迭代 6 轮） | Fable 5.2（一次生成） |
| --- | --- | --- |
| 会动的人物 | 312 | 567 |
| 妖怪和角色变化 | 11 处 | 约 28 个角色 |
| 情节字幕 | 每处 4–8 步 | 每处 5–9 步，更贴原著 |
| 画面 | 地形、水光、殿宇更精致 | 造型简单，山多为锥体 |
| 取景 | 部分地方镜头偏远 | 人物和情节居中，看得清 |

说明：Fable 生成时读到过本项目的聊天记录（里面有 Opus 版的进展描述），但没有读 Opus 的代码，所以不算完全的盲测。两版都只在无头浏览器里用软件渲染测过。

## 许可证

本项目代码以 MIT 许可证发布，见 [LICENSE](LICENSE)。第三方资源沿用各自的许可证：three.js（MIT）、霞鹜文楷（SIL OFL 1.1）。
