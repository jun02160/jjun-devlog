# JJUN's Dev Log

A personal technical blog for documenting ideas, learnings, and engineering insights.

## ✨ Features & Design Philosophy

- **Editorial Design System**: Readability-first design with a restrained color palette and Pretendard typography.
- **Content-First Layouts**: Single-column post layout (`max-w-3xl`) with a sticky Table of Contents on desktop.
- **Flexible Content Model**: Multi-category posts with rich MDX components and Mermaid diagram support.

## 🛠️ Tech Stack

| Category      | Technology           |
| ------------- | -------------------- |
| Framework     | Next.js (App Router) |
| Language      | TypeScript           |
| Styling       | Tailwind CSS         |
| Content       | MDX + Contentlayer2  |
| Font          | **Pretendard**       |
| Diagrams      | **Mermaid**          |
| UI Components | shadcn/ui (Radix)    |
| Comments      | Giscus               |
| Search        | kbar                 |
| Analytics     | Umami                |

## ✍️ Blog Post Frontmatter

The frontmatter has been updated to support a multi-category system.

```yaml
---
title: 'Your Awesome Post Title'
date: '2026-02-15'
tags: ['tag-one', 'tag-two', 'tag-three']
summary: 'A brief and engaging summary of what this post is about, usually one or two sentences.'
draft: false
featured: false
# A post can have multiple categories.
# The first category is often used as the primary display category.
categories:
  - 'Primary Category > Sub Category'
  - 'Another Top-Level Category'
---
```

## 🚀 Getting Started

1.  **Install dependencies:**
    ```bash
    npm install
    ```
2.  **Run the development server:**

    ```bash
    npm run dev
    ```

    The blog will be available at `http://localhost:3000`.

3.  **Build for production:**
    ```bash
    npm run build
    ```

## ⚙️ Configuration

Key configuration files:

- **`data/siteMetadata.js`**: Site info, author details, social links, and integrations (analytics, comments).
- **`css/tailwind.css`**: The core of the new design system. Modify CSS variables here to tweak colors and base styles.
- **`contentlayer.config.ts`**: Content schema (e.g., post frontmatter) and MDX plugins.
- **`data/headerNavLinks.ts`**: Navigation links in the header.

## License

[MIT](LICENSE) • Based on the [Tailwind Next.js Starter Blog](https://github.com/timlrx/tailwind-nextjs-starter-blog).
