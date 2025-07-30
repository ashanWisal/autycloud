import ArticleApi from "@/app/api/articleapi";

export async function GET() {
  const baseUrl = process.env.FRONTEND_BASE_URL || "https://autycloud.com";

  // Internal static paths
  const staticPaths = [
    "", // homepage
    "features",
    "pricing",
    "faq",
    "contact-us",
    "blog",
  ];

  // External URLs on other subdomain/app
  const externalUrls = [
    "https://app.autoupscale.com/signup",
    "https://app.autoupscale.com/login",
  ];

  // Full static page URLs
  const staticUrls = staticPaths.map((path) => `${baseUrl}/${path}`);

  // Dynamically fetch blog articles
  let blogUrls = [];

  try {
    const articleApi = new ArticleApi();
    const response = await articleApi.getAllArticle();

    const articles = Array.isArray(response?.data) ? response.data : [];
    console.log(articles, "articles");

    blogUrls = articles
      .filter((article) => article?.url_name)
      .map((article) => ({
        loc: `${baseUrl}/blog/${article.url_name}`,
        lastmod: article.updatedAt || new Date().toISOString(), // ✅ Use updatedAt instead of createdAt
      }));
  } catch (error) {
    console.error("❌ Failed to fetch blog articles for sitemap:", error);
  }

  // Combine everything into a valid XML sitemap
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[
  ...staticUrls.map(
    (url) => `
  <url>
    <loc>${url}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>`,
  ),
  ...externalUrls.map(
    (url) => `
  <url>
    <loc>${url}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`,
  ),
  ...blogUrls.map(
    ({ loc, lastmod }) => `
  <url>
    <loc>${loc}</loc>
    <lastmod>${new Date(lastmod).toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>`,
  ),
].join("")}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
