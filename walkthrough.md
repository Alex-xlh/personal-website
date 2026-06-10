# 个人网站说明

当前网站已经整理为一个适合直接部署的 `Vite` 静态站，主要内容包括个人介绍、项目展示、联系方式和少量前端交互效果。

## 当前实现
- 技术栈：`Vite + Vanilla JS + CSS`
- 页面结构：首页、关于、技能、项目、联系方式
- 项目详情：统一跳转到对应 GitHub 仓库
- 联系区：仅保留公开联系方式，不包含留言表单
- 部署目标：优先使用 `Vercel`

## 本地预览
在项目根目录执行：

```bash
npm install
npm run dev
```

打开 `http://localhost:5173` 即可预览。

## 部署文档
完整部署步骤见 [DEPLOYMENT.md](./DEPLOYMENT.md)。

## 后续维护
- 修改页面文案：直接编辑 `index.html`
- 修改交互逻辑：编辑 `src/js/main.js`
- 替换静态资源：放入 `public/` 目录，并使用以 `/` 开头的资源路径
