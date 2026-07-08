import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const ARTICLES_DIR = path.join(process.cwd(), 'content', 'articles');

// Parse a Markdown body string into the typed block array the renderer expects.
// Supported: ## h2, ### h3, > quote, :::callout ... :::, - list items, paragraphs.
function parseBody(md) {
  const lines = md.split('\n');
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    let line = lines[i];

    // skip blank lines
    if (line.trim() === '') {
      i++;
      continue;
    }

    // callout fence
    if (line.trim() === ':::callout') {
      const buff = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ':::') {
        buff.push(lines[i]);
        i++;
      }
      i++; // skip closing :::
      blocks.push({ type: 'callout', text: buff.join(' ').trim() });
      continue;
    }

    // headings
    if (line.startsWith('### ')) {
      blocks.push({ type: 'h3', text: line.slice(4).trim() });
      i++;
      continue;
    }
    if (line.startsWith('## ')) {
      blocks.push({ type: 'h2', text: line.slice(3).trim() });
      i++;
      continue;
    }

    // blockquote
    if (line.startsWith('> ')) {
      const buff = [line.slice(2).trim()];
      i++;
      while (i < lines.length && lines[i].startsWith('> ')) {
        buff.push(lines[i].slice(2).trim());
        i++;
      }
      blocks.push({ type: 'quote', text: buff.join(' ') });
      continue;
    }

    // list (consecutive - items)
    if (line.startsWith('- ')) {
      const items = [];
      while (i < lines.length && lines[i].startsWith('- ')) {
        items.push(lines[i].slice(2).trim());
        i++;
      }
      blocks.push({ type: 'list', items });
      continue;
    }

    // paragraph (gather until blank line or a block marker)
    const buff = [line];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].startsWith('#') &&
      !lines[i].startsWith('> ') &&
      !lines[i].startsWith('- ') &&
      lines[i].trim() !== ':::callout'
    ) {
      buff.push(lines[i]);
      i++;
    }
    blocks.push({ type: 'p', text: buff.join(' ').trim() });
  }

  return blocks;
}

let cache = null;

// Load and parse all Markdown articles. Cached per build.
export function getMarkdownArticles() {
  if (cache) return cache;
  let files = [];
  try {
    files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith('.md'));
  } catch {
    return [];
  }

  cache = files.map((file) => {
    const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), 'utf8');
    const { data, content } = matter(raw);
    return {
      slug: data.slug || file.replace(/\.md$/, ''),
      title: data.title,
      date: data.date,
      image: data.image,
      category: data.category,
      author: data.author,
      readTime: data.readTime,
      excerpt: data.excerpt,
      keywords: data.keywords || [],
      references: data.references || [],
      body: parseBody(content.trim()),
    };
  });

  return cache;
}
