import { getCollection } from "astro:content";
const SITE = "https://www.kitno.com.br";
const HOJE = new Date().toISOString().slice(0, 10);
const PAGINAS: [string, string, string][] = [
  ["/", "weekly", "1.0"],
  ["/gerador-de-recibo-de-aluguel/", "monthly", "0.9"],
  ["/calculadora-de-reajuste-de-aluguel/", "weekly", "0.9"],
  ["/troca-de-titularidade/", "monthly", "0.7"],
  ["/blog/", "weekly", "0.8"],
  ["/termos/", "yearly", "0.2"],
  ["/privacidade/", "yearly", "0.2"],
];
export async function GET() {
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  const urls = [
    ...PAGINAS.map(([p, f, pr]) => `<url><loc>${SITE}${p}</loc><lastmod>${HOJE}</lastmod><changefreq>${f}</changefreq><priority>${pr}</priority></url>`),
    ...posts.map((p) => `<url><loc>${SITE}/blog/${p.id}/</loc><lastmod>${(p.data.updated || p.data.date).toISOString().slice(0, 10)}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>`),
  ];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
