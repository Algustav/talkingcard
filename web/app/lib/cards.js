import { readFileSync, readdirSync } from "node:fs";
import { relative, resolve } from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const root = resolve(process.cwd(), "../card-text");
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function files(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(directory, entry.name);
    return entry.isDirectory() ? files(path) : entry.name.endsWith(".md") ? [path] : [];
  });
}

export function loadCards(sourceRoot = root) {
  return files(sourceRoot).map((path) => {
    const { data, content } = matter(readFileSync(path, "utf8"));
    const title = data.card_title ?? content.match(/^#\s+(.+)$/m)?.[1]?.trim();
    const summary = data.card_summary ?? content.match(/^>\s+(.+)$/m)?.[1]?.trim();
    const slug = relative(sourceRoot, path).replaceAll("\\", "/").replace(/\.md$/, "");
    const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : data.date;
    if (!Number.isInteger(data.id) || data.id < 1) throw new Error(`Card source ${slug}: invalid id`);
    if (!data.category) throw new Error(`Card source ${slug}: missing category`);
    if (!DATE.test(date ?? "")) throw new Error(`Card source ${slug}: invalid date`);
    if (!title || !summary) throw new Error(`Card source ${slug}: missing title or summary`);
    const body = data.card_body ?? content.replace(/^#\s+.+$/m, "").replace(/^>\s+.+$/m, "").trim();
    return { id: data.id, slug, category: data.category, date, title, summary, tags: Array.isArray(data.tags) ? data.tags : [], bodyHtml: marked.parse(body) };
  }).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function listCategories(cards) {
  return [...new Set(cards.map((card) => card.category))].sort((a, b) => a.localeCompare(b, "zh-CN"));
}
