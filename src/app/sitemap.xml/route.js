import ArticleApi from "@/app/api/articleapi";

export async function GET() {
  const baseUrl = process.env.FRONTEND_BASE_URL || "https://www.autycloud.com";

  // Static pages with their priorities
  const staticPages = [
    { path: "", priority: "1.00" },
    { path: "about-us", priority: "0.80" },
    { path: "pricing", priority: "0.80" },
    { path: "blog", priority: "0.80" },
    { path: "Contact-us", priority: "0.80" },
    { path: "Car-Rental-Software-Dashboard", priority: "0.80" },
    { path: "Car-Owner-Rental-Software", priority: "0.80" },
    { path: "Customer-Management-Car-Rental-Software", priority: "0.80" },
    { path: "Vechicle-Car-Rental-Software", priority: "0.80" },
    { path: "Reservation-Car-Rental-Software", priority: "0.80" },
    { path: "Reports-Car-Rental-Software", priority: "0.80" },
    // { path: "home", priority: "0.80" },
  ];

  // Generate static page URLs
  const staticUrls = staticPages.map(({ path, priority }) => ({
    loc: `${baseUrl}/${path}`,
    lastmod: new Date().toISOString(),
    priority,
  }));

  // Dynamically fetch blog articles
  let blogUrls = [];
  try {
    const articleApi = new ArticleApi();
    const response = await articleApi.getAllArticle();
    
    const articles = Array.isArray(response?.data) ? response.data : [];
    
    blogUrls = articles
      .filter((article) => article?.url_name)
      .map((article) => ({
        loc: `${baseUrl}/blog/${article.url_name}`,
        lastmod: article.updatedAt || article.createdAt || new Date().toISOString(),
        priority: "0.70", // Blog posts get slightly lower priority
      }));
  } catch (error) {
    console.error("❌ Failed to fetch blog articles for sitemap:", error);
  }

  // Combine all URLs
  const allUrls = [...staticUrls, ...blogUrls];

  // Generate XML sitemap
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
<!--  Auto-generated sitemap with dynamic blog posts  -->
${allUrls.map(({ loc, lastmod, priority }) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${priority}</priority>
  </url>`).join("\n")}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600, s-maxage=3600", // Cache for 1 hour
    },
  });
}
