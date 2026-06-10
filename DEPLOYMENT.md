# 个人网站部署说明

## 当前状态
- 项目类型：`Vite` 静态网站
- 构建命令：`npm run build`
- 产物目录：`dist`
- 推荐部署平台：`Vercel`
- 当前仓库状态：本地目录已准备好，需创建 GitHub 远程仓库后再首次推送

## 1. 本地检查
在项目根目录执行：

```bash
npm install
npm run build
npm run preview
```

确认以下内容正常：
- 首页首屏加载正常
- 项目卡片与“详情”按钮可用
- 联系方式展示正常
- 页脚文案正常
- 音乐按钮可播放、暂停、再次播放
- 手机宽度下无明显错位

## 2. 初始化 Git 仓库
如果本地还没有 Git 仓库，执行：

```bash
git init -b main
git add .
git commit -m "Initial commit: personal website"
```

如果提交时报用户名或邮箱未配置，先执行：

```bash
git config --global user.name "你的 GitHub 用户名"
git config --global user.email "你的 GitHub 邮箱"
```

## 3. 创建 GitHub 仓库并首次推送
1. 打开 GitHub，新建一个仓库，推荐名为 `personal-website`
2. 不要勾选初始化 README、`.gitignore` 或 license
3. 创建后，在项目根目录执行：

```bash
git remote add origin https://github.com/<你的用户名>/personal-website.git
git push -u origin main
```

如果你更习惯 SSH，也可以把远程地址替换成 SSH 版本。

## 4. 部署到 Vercel
1. 打开 [Vercel](https://vercel.com/)
2. 使用 GitHub 账号登录
3. 点击 `Add New Project`
4. 选择刚刚推送的网站仓库，点击 `Import`
5. 保持或确认以下配置：
   - Framework Preset：`Vite`
   - Build Command：`npm run build`
   - Output Directory：`dist`
6. 点击 `Deploy`

首次部署成功后，Vercel 会生成一个默认域名，例如：

```text
https://your-project-name.vercel.app
```

## 5. 上线后检查
在 Vercel 提供的线上地址验证：
- 所有页面内容都正常显示
- 项目详情按钮都能跳到正确的 GitHub 页面
- 桌宠图片能正常加载
- 音乐按钮在连续点击时不出现卡住
- 桌面端和移动端排版都正常

## 6. 后续更新方式
以后每次改完代码，只需要：

```bash
git add .
git commit -m "描述这次修改"
git push
```

推送后，Vercel 会自动重新部署。

## 7. 当前已知上线注意项
- 当前背景音乐使用外部音频链接，短期可用，但长期建议改为放在 `public/` 下自托管
- 页面使用了外部字体、Lucide CDN 和外部图片，若后续想进一步提升稳定性，可以逐步本地化这些资源
