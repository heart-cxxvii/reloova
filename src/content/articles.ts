import type { MarkdownInstance } from "astro";

interface ArticleFrontmatter {
  title: string;
  description: string;
  date: string;
  dateLabel: string;
}

const modules = import.meta.glob<MarkdownInstance<ArticleFrontmatter>>(
  "./articles/*.md",
  { eager: true },
);

export const articles = Object.entries(modules)
  .map(([path, article]) => ({
    slug: path.slice("./articles/".length, -".md".length),
    ...article.frontmatter,
    Content: article.Content,
  }))
  .sort((a, b) => a.date.localeCompare(b.date));

export const articleDateFormat = new Intl.DateTimeFormat("ja-JP", {
  dateStyle: "long",
  timeZone: "Asia/Tokyo",
});
