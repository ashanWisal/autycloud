// import fs from "fs";
const Sitemap = () => {};
export const getServerSideProps = async ({ res }) => {
  const baseUrl = process.env.FRONTEND_BASE_URL;
  const staticPagesPath = [
    "#intregation",
    "#pricing",
    "#features",
    "#services",
    "#testomonial",
    "#faqs",
    "term-condition",
    "privacy-policy",
    "blog",
    "https://app.autoupscale.com/signup",
    "https://app.autoupscale.com/login",
  ].map((staticPagePath) => `${baseUrl}/${staticPagePath}`);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${staticPagesPath.map(
        (url) => `
            <url>
              <loc>${url}</loc>
              <lastmod>${new Date().toISOString()}</lastmod>
              <changefreq>weekly</changefreq>
              <priority>1.0</priority>
            </url>
          `,
      )}
    </urlset>`;
  res.setHeader("Content-Type", "text/xml");
  res.write(sitemap);
  res.end();
  return {
    props: {},
  };
};
export default Sitemap;
