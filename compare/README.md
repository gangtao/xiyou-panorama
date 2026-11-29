# 模型对比：Opus 5.5 与 Fable 5.2

在线访问：[Opus 5.5 版](https://gangtao.github.io/xiyou-panorama/)，[Fable 5.2 版](https://gangtao.github.io/xiyou-panorama/compare/fable-5.2/)。

[prompt.md](prompt.md) 把本项目历次迭代里的要求合成了一份一次性提示词。Fable 5.2 按这份提示词从零生成了一版，放在 [fable-5.2/](fable-5.2/)。它是单文件，用浏览器打开 `fable-5.2/index.html` 就能看；源码在 `fable-5.2/src/`，用 `node fable-5.2/build.js` 构建。

仓库根目录的版本是 Opus 5.5 经过 6 轮人工反馈迭代出来的，并不是一次生成。

[side-by-side.jpg](side-by-side.jpg) 是两版的对照截图，左边 Opus、右边 Fable。每张图都是点同一个地名按钮后等 9 秒截的。

| | Opus 5.5（迭代 6 轮） | Fable 5.2（一次生成） |
| --- | --- | --- |
| 会动的人物 | 312 | 567 |
| 妖怪和角色变化 | 11 处 | 约 28 个角色 |
| 情节字幕 | 每处 4–8 步 | 每处 5–9 步，更贴原著 |
| 画面 | 地形、水光、殿宇更精致 | 造型简单，山多为锥体 |
| 取景 | 部分地方镜头偏远 | 人物和情节居中，看得清 |

说明：Fable 生成时读到过本项目的聊天记录（里面有 Opus 版的进展描述），但没有读 Opus 的代码，所以不算完全的盲测。两版都只在无头浏览器里用软件渲染测过。
