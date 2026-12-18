# 双路推塔 · 皇室对决 — 本地展示网站

## 启动

```powershell
# 在项目根目录（D:\数字系统大作业-皇室）：
powershell -ExecutionPolicy Bypass -File tools\serve_website.ps1
```

然后浏览器打开 **http://localhost**（80 端口；本地离线演示）。LCD1602 第 2 行滚动显示的公网地址是 **https://aurora-david.github.io/tower-clash/**。
也可以直接在本目录运行：

```powershell
python -m http.server 80
```

> 80 端口被占用时：先关闭占用程序；若必须换端口（如 8000），LCD 上的网址会超过 16 字符，
> 需要改 `game/lcd1602.v` 的 `LINE2`（或做滚动显示），并重新编译 .sof。

## 它是不是“随时都能打开”？

**不是公网网站，只是这台电脑上的本地服务：**

- `http://localhost` 只指向**当前这台电脑**；手机/别的电脑打开会指向它们自己，打不开；
- 它需要**后台的 `python -m http.server 80` 进程活着**：当前我起的这个服务在本次会话里运行；
  关掉会话/重启电脑/进程被杀之后，页面就打不开了，需要重新运行上面的启动命令；
- 不需要联网（无外网也能开），但 80 端口不能被其他程序占用。

如果你希望“开机后不用管它、随时能开”，可以安装登录自启（只在本机、且登录后生效）：

```powershell
powershell -ExecutionPolicy Bypass -File tools\install_website_autostart.ps1
# 取消自启：
powershell -ExecutionPolicy Bypass -File tools\uninstall_website_autostart.ps1
```

> 如果希望**任何设备、任何时间**都能访问，需要把 `website/` 部署到公网静态托管（GitHub Pages / Vercel / Netlify 等）；
> 届时 LCD 第 2 行的 `http://localhost` 也要改成 16 字符以内的公网短地址并重新编译 .sof（或改滚动显示）。

## 页面内容

> **v11 状态**：页面已更新为 v11（6 卡含滚木、4 兵槽、10 倍数数值、四阶段音乐、16×16 点阵结算、两个 .sof 的 DP9 模式说明）。
> 图集里的 640×480 实机帧来自 **v8**（5 卡）RTL 仿真；同页点阵滚动为设计预览图，v11 实拍以点阵版 .sof 上板为准。

- 首页 Hero：`VGA 640×480` 真实仿真帧 + 关键数字
- 概览：倒计时 / 加时平分血 / 国王塔 / 围杀巨人 / 单机双人 / LCD
- 玩法规则：圣水、兵线、塔与血条、倒计时与加时、巨人与围杀、操作
- 兵种图鉴：小兵 / 骑士（王子）/ 弓箭手（公主）/ 巨人（黄铠甲）、加农炮（v8 规划）
- 操作 & 拨码：声音模式 DP9=2 / LCD 模式 DP9=3 切换面板
- 实机画面：真实 RTL 仿真帧图集（点击可放大）
- 技术实现：模块框图、资源与时序
- 开发历程：v1–v7 与 v8 规划
- 团队：段智韬 1241001006、卢泊宇 1241001015、段富杰 1241001005

## 图片说明

- `assets/img/battle.png`、`dual.png`、`overtime.png`、`explode.png`、`draw.png`、`gianthunt.png`、`basehit.png`：
  **ModelSim 真实 RTL 仿真帧**（640×480，顶层测试平台按真实时钟采样）。
- `assets/img/sprites_v2.png`、`design_*.png`：**设计预览图**（由 `tools/mockup_*.py` 生成的示意图，页面已标注“设计图/预览”）。
- `assets/img/unit_*.png`：从第 2 版造型放大的兵种图标（8 色）。

## 部署到 GitHub Pages（长期在线 / 分享）

**已部署完成：**
- 在线网址：**https://aurora-david.github.io/tower-clash/**
- 源码仓库：**https://github.com/Aurora-David/tower-clash**（public，已启用 Pages：main / root）
- 本地 `website/` 的 git 已与 `origin/main` 对齐；以后改完 `git add . && git commit -m "update" && git push` 即可自动重新发布。
- 详见 [`DEPLOY.md`](DEPLOY.md)。GitHub Pages 地址 43 字符 > LCD 16 字符，因此 **v7b 的 LCD 第 2 行采用滚动窗口显示完整公网地址**（每 0.4s 左移 1 格，首尾停 1.6s）；现场断网演示仍建议用本地 `http://localhost`。

## 修改 / 重新生成

- 顶部图片、兵种图标由 `tools/gen_web_assets.py` 生成/拷贝；
- 页面无外部依赖（无 CDN、无在线字体），可离线运行；
- 修改 `index.html` / `styles.css` / `app.js` 后刷新即可。

## 部署到公网（可选）

把 `website/` 目录整体上传到任意静态托管（GitHub Pages / Vercel / Netlify 等）即可；
如需把 LCD 第 2 行改成公网短网址（16 字符以内），修改 `game/lcd1602.v` 的 `LINE2` 并重新编译。
