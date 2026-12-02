import { getCollection } from "astro:content";
const SITE = "https://www.kitno.com.br";
const x = (s: string) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export async function GET() {
  const posts = (await getCollection("blog", ({ data }) => !data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  const itens = posts.map((p) => `<item><title>${x(p.data.title)}</title><link>${SITE}/blog/${p.id}/</link><guid>${SITE}/blog/${p.id}/</guid><pubDate>${p.data.date.toUTCString()}</pubDate><description>${x(p.data.description)}</description></item>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Blog do Kitnô</title><link>${SITE}/blog/</link><description>Dicas práticas para quem aluga kitnets e casas.</description><language>pt-BR</language>\n${itens}\n</channel></rss>\n`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
