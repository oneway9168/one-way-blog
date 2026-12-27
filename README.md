# 简记 · Markdown 静态博客

一个干净、快速的 Astro Markdown 博客模板。文章用 Markdown 写作，构建后输出纯静态文件到 `dist/`，可直接部署到 Cloudflare Pages。

## 特性

- 静态输出，无需服务器运行时
- 适合中文和英文阅读的简洁排版
- 浅色 / 深色模式，默认跟随系统
- 首页、归档、标签、关于、RSS
- 在 `src/content/blog/` 新增 `.md` 即可发布
- 自动生成 `/rss.xml`、`/sitemap-index.xml` 和 `/robots.txt`

## 环境要求

- Node.js `>= 22.23.4`（仓库已用 `.node-version` 固定为 `22.24.0`）

## 本地开发

```bash
npm install
npm run dev
```

构建与预览：

```bash
npm run build
npm run preview
```

构建成功后，静态文件位于 `dist/`。

## 如何添加一篇 Markdown 文章

1. 在 `src/content/blog/` 新建文件，例如 `my-first-post.md`。
2. 写入 frontmatter 和正文：

```md
---
title: 我的第一篇文章
description: 用一句话介绍这篇文章。
pubDate: 2026-12-27
tags:
  - 随笔
draft: false
---

从这里开始写正文。
```

3. 保存后，开发服务器会自动刷新。`draft: true` 的文章不会出现在站点、RSS 或 sitemap 中。

文件名会成为网址：`my-first-post.md` 对应 `/blog/my-first-post/`。建议文件名使用英文、数字和连字符。

必填字段是 `title`、`description`、`pubDate`。`tags` 和 `draft` 可选。

## 修改站点信息

- 站点地址：编辑 `astro.config.mjs` 中的 `site`。默认值是 `https://example.pages.dev`，部署前请改成你的真实地址，例如 `https://your-blog.pages.dev`。
- 站点标题和描述：编辑 `src/consts.ts`。
- 关于页：编辑 `src/pages/about.astro`。

`site` 会影响 RSS、sitemap 和 canonical 链接。

## 部署到 Cloudflare Pages

1. 将本仓库推送到 Git 托管平台。
2. 打开 [Cloudflare Dashboard](https://dash.cloudflare.com/)，进入 **Workers & Pages**，创建 Pages 项目并连接仓库。
3. 使用以下构建设置：

| 设置 | 值 |
| --- | --- |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | 仓库根目录 |

4. 部署完成后，把 `astro.config.mjs` 里的 `site` 改成 Pages 提供的地址或你的自定义域名，再推送一次。

这是纯静态站点，不需要 `@astrojs/cloudflare` adapter，也不需要 Pages Functions。

Cloudflare Pages 会读取 `.node-version`。如果构建环境 Node 版本过低，也可在项目环境变量中设置 `NODE_VERSION=22.24.0`。

## 目录说明

```text
src/content/blog/     Markdown 文章
src/pages/            页面路由
src/consts.ts         站点标题、描述、导航
astro.config.mjs      站点 URL 与构建配置
dist/                 npm run build 的输出目录
```

## 许可

可自由用于个人或团队博客。
