export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  tags: string[];
  readTime: string;
}

// Simple frontmatter parser to avoid Node.js Buffer dependency
function parseFrontmatter(text: string) {
  const frontmatterRegex = /^---\s*([\s\S]*?)\s*---\s*([\s\S]*)$/;
  const match = frontmatterRegex.exec(text);

  if (!match) {
    return { data: {}, content: text };
  }

  const frontmatterBlock = match[1];
  const content = match[2];
  const data: Record<string, any> = {};

  frontmatterBlock.split('\n').forEach(line => {
    const [key, ...valueParts] = line.split(':');
    if (key && valueParts.length > 0) {
      let value = valueParts.join(':').trim();
      // Remove quotes if present
      if (value.startsWith('"') && value.endsWith('"')) {
        value = value.slice(1, -1);
      }
      // Parse arrays (simple comma-separated)
      if (value.startsWith('[') && value.endsWith(']')) {
        const arrayContent = value.slice(1, -1);
        data[key.trim()] = arrayContent.split(',').map(item => {
          item = item.trim();
          if (item.startsWith('"') && item.endsWith('"')) {
            return item.slice(1, -1);
          }
          return item;
        });
      } else {
        data[key.trim()] = value;
      }
    }
  });

  return { data, content };
}

const modules = import.meta.glob('/src/content/blog/*.md', { as: 'raw', eager: true });

export function getAllPosts(): BlogPost[] {
  const posts = Object.entries(modules).map(([path, content]) => {
    const { data, content: markdownContent } = parseFrontmatter(content as string);
    const slug = path.split('/').pop()?.replace('.md', '') || '';
    
    return {
      slug,
      title: data.title || 'Untitled',
      date: data.date || new Date().toISOString(),
      excerpt: data.excerpt || '',
      content: markdownContent,
      tags: Array.isArray(data.tags) ? data.tags : [],
      readTime: data.readTime || '5 min read',
    };
  });

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  const posts = getAllPosts();
  return posts.find((post) => post.slug === slug);
}
