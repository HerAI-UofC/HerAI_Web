const fs = require("node:fs");
const path = require("node:path");
const publicPages = require("../src/publicPages.json");
const { homepage } = require("../package.json");

const build = path.resolve(__dirname, "../build");
const template = fs.readFileSync(path.join(build, "index.html"), "utf8");
const otherRoutes = [
  "/workshops", "/login", "/profile", "/getStarted", "/studyPlan",
  "/Questions", "/EventsRevamp", "/SpotlightSeries", "/spotlight/edith-law",
];

for (const route of [...Object.keys(publicPages), ...otherRoutes]) {
  const dir = path.join(build, route);
  fs.mkdirSync(dir, { recursive: true });
  const title = publicPages[route] || "HerAI";
  const html = template.replace(/<title>[^<]*<\/title>/i, `<title>${title}</title>`);
  fs.writeFileSync(path.join(dir, "index.html"), html);
}

const urls = Object.keys(publicPages).map((route) => {
  const url = new URL(route === "/" ? "/" : route + "/", homepage);
  return `  <url><loc>${url.href}</loc></url>`;
});
fs.writeFileSync(path.join(build, "sitemap.xml"), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,
  "</urlset>",
  "",
].join("\n"));
