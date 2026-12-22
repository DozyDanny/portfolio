import { parse as parseYaml } from 'yaml';

const markdownFiles = import.meta.glob('../content/blog/posts/*.md', {
    eager: true,
    query: '?raw',
    import: 'default',
});

function parseBlogPost(filePath, source) {
    const [, frontmatter, content] = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    const metadata = parseYaml(frontmatter);
    const filename = filePath.slice(filePath.lastIndexOf('/') + 1, -3);

    return {
        slug: filename,
        title: metadata.title,
        date: metadata.date instanceof Date ? metadata.date.toISOString().slice(0, 10) : metadata.date,
        excerpt: metadata.excerpt,
        content: content.trim(),
    };
}

export const blogPosts = Object.entries(markdownFiles)
    .map(([filePath, source]) => parseBlogPost(filePath, source))
    .sort((a, b) => (b.date || '').localeCompare(a.date || '') || a.title.localeCompare(b.title));
