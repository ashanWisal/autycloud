export async function GET() {
  const baseUrl = process.env.FRONTEND_BASE_URL || "https://autycloud.com";

  const staticPages = [
    "home",
    "features",
    "pricing",
    "FAQ",
    "Contact-us",
    "blog",
    "https://app.autoupscale.com/signup",
    "https://app.autoupscale.com/login",
  ];

  const fullUrls = staticPages.map((path) =>
    path.startsWith("http") ? path : `${baseUrl}/${path}`
  );

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${fullUrls
        .map(
          (url) => `
          <url>
            <loc>${url}</loc>
            <lastmod>${new Date().toISOString()}</lastmod>
            <changefreq>weekly</changefreq>
            <priority>1.0</priority>
          </url>`
        )
        .join("\n")}
    </urlset>`;

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
