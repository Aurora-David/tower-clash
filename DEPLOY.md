# 部署到 GitHub Pages（让网址长期在线）

> **当前状态：已部署完成 ✅**
> - 在线网址：**https://aurora-david.github.io/tower-clash/**
> - 源码仓库：**https://github.com/Aurora-David/tower-clash**（public）
> - 本地 `website/` 的 git 已与远端 `origin/main` 对齐；
> - 以后修改网站：改文件 → `git add . && git commit -m "..." && git push`，Pages 会自动重新构建（1–2 分钟）。
> - 备选：直接在 GitHub 仓库网页 “Add file → Upload files” 上传新文件。
> - 注：本机 `git push/fetch` 到 github.com 偶尔会被网络重置，失败时重试或改用网页上传即可。
> - **LCD 显示**：v7b 起 LCD 第 2 行滚动显示完整公网地址（43 字符；16 字符窗口、0.4s/格、首尾各停 1.6s）；现场断网仍可用本地 `http://localhost`。

GitHub Pages 可以把 `website/` 这个纯静态站点免费托管成公网网址，任何设备、任何时间都能打开。
项目**已在本目录执行过 `git init` 并做了首次提交**（`main` 分支），你只需要创建 GitHub 仓库并 push。

## 0. 先弄清楚两件事

1. **Pages 地址一般比较长**，例如 `https://你的用户名.github.io/tower-clash/`（30+ 字符），
   而 LCD1602 一行只有 16 字符；v7b 起第 2 行改用滚动窗口显示完整公网地址（43 字符），本地 `http://localhost` 仍可离线访问。
   - 现场演示/断网环境：建议继续用本地 `http://localhost`（需要本地 80 端口服务）；
   - 想让 LCD 显示公网地址：需要「LCD 第 2 行滚动显示完整长网址」（改 `lcd1602.v` 重编译）或购买一个短域名（如 `https://xx.cn`，12 字符左右）；详见后面。
2. **“永存”是相对的**：只要 GitHub 账号和仓库还在、Pages 还开着，网址就一直能访问；删仓库/删账号/违反平台规则会失效。
   建议本地保留一份 `website/` 备份（或导出 zip），答辩/交作业时更稳妥。

## 方式一：网页上传（不用 git，最简单）

1. 登录 GitHub，右上角 **+ → New repository**：
   - Repository name：`tower-clash`（可自定）；
   - 选 **Public**（免费 Pages 要求公开仓库）；
   - 不要勾选 “Add a README”（避免多一层）。
2. 进入新仓库，点 **uploading an existing file**；
   把 `website/` **里面的内容**（`index.html`、`styles.css`、`app.js`、`assets/` 文件夹、`README.md` 等）整体拖进去；
   注意：`index.html` 要在仓库根目录，不要多套一层 `website/`。
3. 点 **Commit changes**。
4. 仓库 **Settings → Pages**：
   - Build and deployment → Source：**Deploy from a branch**；
   - Branch：**main**，目录选 **/ (root)** → Save。
5. 等 1–2 分钟刷新 Pages 页面，会显示：
   `https://<你的用户名>.github.io/tower-clash/`，打开检查图片、导航、灯箱是否正常。

## 方式二：git push（推荐，后续更新方便）

本目录已初始化并提交；只需把远程仓库地址换成你的：

```powershell
cd "D:\数字系统大作业-皇室\website"
git remote add origin https://github.com/<你的GitHub用户名>/tower-clash.git
git push -u origin main
```

- 首次 push 会要求登录：按 Git Credential Manager 弹窗用浏览器登录 GitHub 即可；
  或使用 Personal Access Token（Settings → Developer settings → Personal access tokens，勾选 `repo`）。
- 之后每次改完网站：
  ```powershell
  cd "D:\数字系统大作业-皇室\website"
  git add .
  git commit -m "update site"
  git push
  ```
- 然后在仓库 **Settings → Pages → Source: Deploy from a branch → main / (root) → Save** 开启 Pages。

> 如果你不想用我预置的提交：删掉 `website/.git` 后按网页方式上传，或重新 `git init` 后提交。

## 怎么让 LCD 显示公网网址（可选）

LCD 一行 16 字符，`https://用户名.github.io/tower-clash/` 放不下。三个办法：

1. **LCD 第 2 行滚动显示长网址（v7b，已做）**：
   - 每次显示 16 个字符，每 0.4s 左移 1 格，首尾各停 1.6s，约 14 秒一轮；LCD 能完整轮播 `https://aurora-david.github.io/tower-clash/`；
   - 本地 `http://localhost` 仍可离线访问（运行 `tools\serve_website.ps1`）。
2. **买一个短域名**（可选）：
   - 例如 `xx.cn` / `tower.xx`；GitHub Pages 的 Custom domain 填 `xx.cn`，DNS 加 CNAME 指向 `<用户名>.github.io`；
   - 若完整网址 ≤16 字符（如 `https://ab.cn` = 12 字符），把 `lcd1602.v` 的 `URL2` 与 `URL_LAST` 改成它并重新编译即可。

## 注意

- 这是纯静态站（HTML/CSS/JS/PNG），不需要服务器、数据库，GitHub Pages 完全够用；
- 公网访问需要电脑联网；答辩现场若断网，请用本地 `http://localhost` 方式；
- 页面里的图片都来自 `website/assets/img/`，上传时不要漏掉 `assets` 文件夹。
