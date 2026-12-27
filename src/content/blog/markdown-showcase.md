---
title: Markdown 样式示例
description: A short sample post showing headings, quotes, tables, code blocks, images, and inline code.
pubDate: 2026-12-18
tags:
  - Markdown
  - Sample
---

This starter post shows how common Markdown elements look in both English and 中文. Use it as a visual check after you change styles.

## Quote

> Simplicity is the ultimate sophistication.
>
> 简洁是最终的 sophistication，也是长时间阅读最需要的东西。

## Table

| Feature | Status | Notes |
| --- | --- | --- |
| Static HTML | Ready | Output goes to `dist/` |
| RSS | Ready | Available at `/rss.xml` |
| Dark mode | Ready | Follows system preference |

## Code

Inline code looks like `npm run build`. A fenced block is highlighted automatically:

```ts
export function greet(name: string): string {
  return `Hello, ${name}`;
}

console.log(greet('Astro'));
```

```bash
npm install
npm run build
```

## Image

Images in Markdown are responsive and centered in the article column.

![一张简单的示例图](/images/sample.svg)

## List

1. Write a `.md` file.
2. Fill in the frontmatter.
3. Run `npm run build`.

That is enough to publish.
