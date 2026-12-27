---
title: 如何添加文章并部署到 Cloudflare Pages
description: 在 src/content/blog/ 新增一篇 Markdown，然后用 npm run build 生成静态站点并发布到 Cloudflare Pages。
pubDate: 2026-12-20
tags:
  - 教程
  - Cloudflare
---

这个模板把博客文章放在 `src/content/blog/`。新增一篇 `.md` 文件，填好简单的 frontmatter，构建后就会自动出现在首页、归档、标签和 RSS 里。

## 新增一篇文章

在 `src/content/blog/` 新建文件，例如 `hello-world.md`：

```md
---
title: 你好，世界
description: 这是一篇示例文章。
pubDate: 2026-12-27
tags:
  - 随笔
draft: false
---

从这里开始写正文。支持标题、列表、引用、表格、图片和代码块。
```

字段说明：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | 是 | 文章标题 |
| `description` | 是 | 摘要，用于列表、SEO 和 RSS |
| `pubDate` | 是 | 发布日期，例如 `2026-12-27` |
| `tags` | 否 | 标签列表，缺省为空 |
| `draft` | 否 | 设为 `true` 时不会发布 |

文件名会成为网址的一部分。`hello-world.md` 对应 `/blog/hello-world/`。建议使用英文、数字和连字符。

本地预览：

```bash
npm install
npm run dev
```

浏览器打开提示的本地地址即可。确认无误后再构建。

## 修改站点信息

部署前改两处：

1. `astro.config.mjs` 里的 `site`，改成你的 Pages 地址，例如 `https://your-blog.pages.dev`。
2. `src/consts.ts` 里的站点标题和描述。

`site` 会影响 RSS、sitemap 和 canonical 链接，上线前务必改成真实域名。

## 部署到 Cloudflare Pages

1. 把本仓库推送到 GitHub、GitLab 或 Cloudflare 可访问的 Git 仓库。
2. 打开 [Cloudflare Dashboard](https://dash.cloudflare.com/)，进入 **Workers & Pages**，创建 Pages 项目并连接该仓库。
3. 构建设置如下：

| 项 | 值 |
| --- | --- |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/`（仓库根目录） |

4. 保存并部署。成功后会得到 `*.pages.dev` 地址。之后每次推送，Pages 都会重新构建。

本项目是纯静态输出，构建产物在 `dist/`，不需要服务器运行时，也不需要 Cloudflare Adapter。

## 本地先验证构建

```bash
npm run build
npm run preview
```

`npm run build` 成功后，检查 `dist/` 中是否有 `index.html`、`rss.xml`、`sitemap-index.xml` 和 `robots.txt`。
