# 随便说哈 · xlagrange.github.io

基于 **Astro 5** 构建的个人博客。

## 日常写作

在 `src/content/blog/` 下新建一个 Markdown 文件，文件名沿用 `YYYY-MM-DD-标题.md` 即可，例如 `2026-12-20-冬日随笔.md`：

```markdown
---
title: 冬日随笔
tags: 心情
---

正文内容……
```

- 只需写 `title`（`tags` 也完全可选，支持 `tags: 心情` 或 `tags: [心情, 总结与自省]`）。
- **日期**与**文章链接**（如 `/2026/12/20/冬日随笔.html`）会自动从文件名推导；**首页摘要**会自动从正文开头截取（如需自定义也可手动填 `excerpt:`）。
- 如果写 LeetCode 题解，加一句 `tags: leetcode` 就会自动归到 `/leetcode/` 独立归档。
- 图片放到 `public/assets/` 目录，正文中用 `![描述](/assets/xxx.jpg)` 引用；双图并排可用 `<div class="photo-grid">...</div>`。

## 本地预览与构建

```bash
npm install
npm run dev      # 本地开发预览
npm run build    # 生成静态站点与 Pagefind 全文索引到 dist/
npm run preview  # 预览构建后的 dist/（含全文检索）
```

## 自动部署

推送到 `master` 分支（或直接在 GitHub 网页新增文章提交到 `master`）后，`.github/workflows/deploy.yml` 会自动构建并发布到 https://xlagrange.github.io/ 。
