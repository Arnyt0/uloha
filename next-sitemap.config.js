/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://uloha-sepia.vercel.app",
  generateRobotsTxt: true,
  exclude: ["/api/*"],
  changefreq: "weekly",
  priority: 0.7,
};
