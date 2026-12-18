# 随便说哈 · xlagrange.github.io

基于 **Astro 5** 构建的个人博客，采用温润书卷风格（衬线标题 + 无衬线正文）、浅/深色双主题、KaTeX 公式、Shiki 代码高亮与 Pagefind 全文检索。

## 日常写作

在 `src/content/blog/` 下新建一个 Markdown 文件，例如 `2026-08-01-my-post.md`：

```markdown
---
title: "文章标题"
date: 2026-08-01
tags:
  - 心情
section: blog
legacyUrl: 2026/08/01/my-post
excerpt: "一两句简短摘要（显示在首页目录流中）"
---

正文内容……
```

- 个人文章设置 `section: blog`（默认值），显示在首页与 `/archive/`。
- 算法刷题笔记设置 `section: leetcode`，自动收纳到 `/leetcode/` 独立归档。
- 图片放到 `public/assets/` 目录，在正文中用 `/assets/...` 引用；多图并排可使用 `<div class="photo-grid">...</div>`。

## 本地预览与构建

```bash
npm install
npm run dev      # 本地开发预览
npm run build    # 生成静态站点与 Pagefind 全文索引到 dist/
npm run preview  # 预览构建后的 dist/（含全文检索）
```

## 部署到 GitHub Pages

已配置 `.github/workflows/deploy.yml`：
1. 在 GitHub 仓库的 **Settings → Pages → Build and deployment → Source** 中选择 **GitHub Actions**。
2. 每次推送到 `master` 分支时，GitHub Actions 会自动构建并部署到 `https://xlagrange.github.io/`。
