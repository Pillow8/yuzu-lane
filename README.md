# 柚灯里 · Yuzu Lane

**《柚灯里Ⅴ｜人间烟火》（Yuzu Lane V — The City We Call Home）**

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Three.js](https://img.shields.io/badge/Engine-Three.js_0.187-orange.svg)](https://threejs.org/)
[![Zero Framework](https://img.shields.io/badge/UI-Vanilla_JS_%26_DOM-blue.svg)](#技术架构)

一款纯前端构建的 **3D 治愈系城市生活模拟小游戏**（Animal Crossing / 动森灵感）。在一座 384 × 360 米的微缩人间烟火之城里，步行或骑车穿行井巷与夜市、搭乘电车/巴士/渡轮/地铁、拜访 10 位各有作息与故事的邻居、布置自己的小屋，并参与改变街区样貌的社区议题。

> A cozy, zero-framework 3D city life simulation game built with Three.js — explore a handcrafted 384×360m town with 10 switchable residents, 31 enterable interiors, 4 working transit lines (tram, bus, ferry, metro), home decorating, seasonal/weather cycles, and neighborhood stories.

![万语夜市夜景](docs/screenshots/night-market.jpg)

---

## 实机画面 · Screenshots

| 井巷门前与邻里日常 | 温馨室内与家具布置 |
| :---: | :---: |
| ![井巷街景](docs/screenshots/lane-street.jpg) | ![室内空间](docs/screenshots/home-interior.jpg) |
| **地下地铁 M1 潮门站台** | **万语夜市灯火** |
| ![地铁站台](docs/screenshots/metro-station.jpg) | ![万语夜市](docs/screenshots/night-market.jpg) |

---

## 核心特色 · Features

- **立体微缩城市**：384 × 360 米全程序化拼装 3D 城市场景，包含 **144 个建筑对象、23 个分区、9 种住宅文化、31 处可进入室内空间**。
- **真实运行的四线公交**：
  - `T1 柚灯线`（路面有轨电车）
  - `B2 港湾线`（单向环行巴士）
  - `F1 白沙渡`（跨河渡轮）
  - `M1 潮门线`（含站厅与站台的地下地铁）
- **10 位可切换居民与日常模拟**：每位居民拥有独立居所、作息表、职业收入与生活偏好，支持随时切换身份并共享同一座城市的世界进度。
- **室内布置与「拾木旧物家具行」**：每日轮换 16 款手作与复古家具，0.4 米网格自由摆放最多 12 件家具、切换墙裙与地板、煮柚子茶、邀请熟人做客、收发次日来信。
- **57,600 ㎡ 独立无马路「柚灯城市湿地绿洲大公园」**：东南西北四座实体木闸门直达 240×240m 纯自然起伏地形大公园，含 60m 白鹭湿地大湖、湖心观鸟亭、西南热带大草原（大象「踩踩背」与 3.2m 长颈鹿天空观景台）、西北阳光风车大牧场（实体双开木闸门与小猪「猪皮」防越界隔离）、东南温泉溪谷与南极极地冰湾、东北青竹海与 35m 秋枫梅花鹿林。
- **「白沙海底世界」地下巨型海洋馆、亲水垂钓与「柚子河灯节」**：潜入白沙河底 14 米的 140×96m 海洋王国，打卡 40m 鲸鲨巨幕、360° 河心玻璃海底隧道、8 塔水母万花筒与极地白鲸池；河畔垂钓 10 种水产可捐进活体珊瑚缸，夜晚放飞发光柚子河灯。
- **自由换装系统 &「织云服装工坊」**：支持自由定制 7 款 3D 帽子头饰、4 款上衣版型与 10 种全身配色，告别与 NPC 撞脸。
- **治愈细节与防晕 3D 舒适模式**：桌面流畅 60 FPS、分场景视角记忆与锁视角（`K`）、一键「防晕舒适模式」、24h 分时段 lo-fi 声景、长椅发呆慢游、四季氛围粒子、雨后彩虹、星空流星许愿、12 只小柚子精灵与拍立得相框拍照。
- **全端成熟体验**：高清局部/全城小地图、桌面常驻快捷栏与手机 360° 模拟摇杆触控版，基于 Three.js 0.187 + 原生 DOM，**无需后端或外部 CDN**，支持本地自动存档 + 两份手动存档槽。

---

## 快速开始 · Quick Start

### 方式一：直接下载离线包（推荐玩家）
前往本仓库右侧 **[Releases](../../releases)** 页面下载：
- `Play.html` — 桌面单文件版，浏览器直接双击打开即玩。
- `Yuzu-Lane-V-Windows.zip` — Windows 离线便携包，解压后一键启动。

### 方式二：克隆仓库本地运行（无需安装 Node）
仓库已包含可直接运行的 `dist/` 构建产物，只需 Python 3 即可在本机稳定启动（同端口保留本地存档）：

```bash
git clone https://github.com/Pillow8/yuzu-lane.git
cd yuzu-lane
python3 tools/serve.py
```

- macOS 用户也可直接双击根目录的 [`Start.command`](Start.command)（默认监听 `http://127.0.0.1:8205/`，结束按 `Ctrl+C`）。
- 也可直接用浏览器打开 [`dist/index.html`](dist/index.html)（注：`file://` 与不同端口的浏览器本地存档相互独立）。

### 方式三：二次开发与重新构建
开发构建环境需要 **Python 3** 和 **Node.js**（验证环境为 Node 24）：

```bash
npm ci
./tools/build.sh
```

- 源码位于 [`src/`](src/)，共 36 个按数字前缀排序的模块（约 9,600 行 JS）。
- `./tools/build.sh` 会将 `src/*.js` 按顺序合并至 `logs/scene.js`，再由 `esbuild` 打包压缩到 [`dist/lane.js`](dist/lane.js)。
- `dist/` 下的 `index.html`、`lane.css`、`fruit.svg` 及 `dist/city/`（城市台账、日程、路线数据）修改后直接生效。
- 如需生成桌面单文件版或移动端触控版，请在构建后依次执行：
  ```bash
  python3 tools/windows-player.py  # 同步生成 Play.html 和 Yuzu-Lane-V-Windows.zip
  node tools/online.cjs            # 校验 Play.html 并生成带触控面板的 online/index.html
  ./tools/run single node tools/single-html.cjs  # 用本机 Chrome 验证离线运行和存档
  ./tools/run v110 node tools/verify-v110.cjs   # 验证构建产物、镜头、交互、小地图和触控
  ```

---

验证脚本默认使用 macOS 上的 Google Chrome。可通过 `COZY_CHROME` 指定 Chromium 可执行文件路径。无法启动多进程浏览器时，可设置 `COZY_SINGLE_PROCESS=1` 使用单进程模式。测试输出按次保存在 `runs/` 下。

## 常用按键 · Controls

| 按键 | 功能 |
| :--- | :--- |
| `W A S D` / `Shift` / `Space` | 步行、奔跑、跳跃 |
| 鼠标拖动 / 方向键 / 滚轮 | 旋转视角、俯仰、缩放 |
| `K` | 锁定或解锁当前视角，方向键仍可主动调整 |
| `V` | 切换镜头（斜俯 / 远焦 / 近身 / 第一人称 / 乘客视角） |
| `E` / `Q` | 与门、设施、车站或居民互动（重叠时 `Q` 优先找人） |
| `F` / `G` | 车架借还自行车 / 响铃（步行时挥手） |
| `N` / `M` / `X` | 寻路地图 / 全景视角 / 地上地下剖面 |
| `I` / `R` | 室内家具布置与招待 / 室内活动与商店菜单 |
| `J` / `B` / `U` / `Y` | 居民手账与换人 / 背包来信 / 城市政策 / 社区议事簿 |
| `T` / `L` / `H` / `P` | 时间天气季节 / 音量控制 / 净屏 / 截图保存 |
| `Esc` | 设置菜单、画质与帧率（30/60 FPS）、手动存档槽、回到巷口 |

完整上手路线与公交时刻表请查看 [GAMEPLAY.md](GAMEPLAY.md)。

---

## 技术架构与目录结构

```text
yuzu-lane/
├── src/                  # 36 个有序模块（00 材质、10-47 城建与交通、48-52 居民与玩法、60 镜头、90-91 UI 与寻路）
├── dist/                 # 可直接运行的静态成品（index.html, lane.css, lane.js, city/ 城市数据）
├── online/               # 移动端触控适配样式与脚本（touch.css, touch.js）
├── data/                 # 城市原始台账与口径文档
├── tools/                # 构建（build.sh）、本机服务（serve.py）、单文件打包与 Playwright 自动化校验脚本
├── docs/screenshots/     # 实机展示截图
├── GAMEPLAY.md           # 详细按键与半小时体验路线
├── SIMULATION.md         # 十户居民、日程、社区议题与模拟边界
├── ART_DIRECTION.md      # 美术指导与场景设计说明
├── CHANGELOG.md          # 版本更新日志
└── LICENSE               # MIT 开源协议
```

---

## 开源协议 · License

本项目源代码基于 [MIT License](LICENSE) 开源。内置打包使用的 Three.js 遵循其对应的 [MIT 协议](dist/THREE-LICENSE.txt)。
