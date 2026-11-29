# 三维《西游记》全景

用 three.js 在浏览器里搭出的一幅《西游记》立体长卷：从花果山、东海龙宫一路到灵山，32 处名场面放在同一片山海里，三百多个人物都会动。每处地方循环演一段主要情节，并配有中文字幕。妖怪还会在一团烟里变出原形，比如黑熊精变大黑熊、牛魔王变大白牛、蜘蛛精变回七只花蜘蛛。

![预览](docs/preview.jpg)

## 在线访问

- Opus 5.5 版（本仓库主版本）：https://gangtao.github.io/xiyou-panorama/
- Fable 5.2 一次性版：https://gangtao.github.io/xiyou-panorama/compare/fable-5.2/

## 打开

直接用浏览器打开 `index.html` 就能看。它把 three.js 和字体都打包在里面，离线也能用。

- 点底部的地名按钮，镜头就飞过去，那里的故事从头演起。按钮按故事顺序排列。
- 鼠标移到地标或人物上会显示名字，点人物可以看他的故事。
- 左键拖动平移，右键拖动转视角，滚轮缩放，双击拉近。
- 左上角的介绍可以收起。“巡游”按钮会自动带你逛一圈。

## 构建

所有场景都由程序生成，没有外部模型文件。源码在 `src/`：

| 文件 | 内容 |
| --- | --- |
| core.js | 渲染器、基础零件、网格合并、程序贴图、地形高度 |
| build.js | 殿宇、宝塔、城墙、牌楼、洞府、树、山峰、云、火焰 |
| people.js | 人形角色（头、帽、兵器、衣着、凶相）和动作 |
| beasts.js | 妖怪原形：熊、狮、虎、象、牛、鹿、鼠、貂、大鹏、蜘蛛、金鱼 |
| geo.js | 取经路、山、河、桥 |
| places*.js | 32 处地方和人物 |
| story.js | 每处的情节动画、字幕和变化特效 |
| ui.js | 镜头、导航、提示、巡游 |

重新构建：

```bash
pip install fonttools brotli
python3 src/build.py
```

运行后会在仓库根目录生成两个文件：
- `index.html`：可离线打开的单文件版本
- `xiyouji-3d-artifact.html`：从 CDN 加载 three.js 的版本

构建脚本会按页面里实际用到的汉字裁剪字体。

## 第三方资源

- [three.js](https://threejs.org/) r128，MIT 许可证
- [霞鹜文楷](https://github.com/lxgw/LxgwWenKai) GB2312 子集，SIL Open Font License 1.1

## 模型对比

[compare/](compare/) 里有一次性测试提示词、Fable 5.2 按同一提示词生成的版本，以及两版的对照截图。

## 许可证

本项目代码以 MIT 许可证发布，见 [LICENSE](LICENSE)。第三方资源沿用各自的许可证。
