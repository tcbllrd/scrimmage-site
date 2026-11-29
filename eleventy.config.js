// Dates in the content files are plain "YYYY-MM-DD" strings (that's what Pages CMS saves).
// Treat them as UTC so the day never shifts with time zones.
function parseDay(value) {
  if (!value) return null;
  const [y, m, d] = String(value).slice(0, 10).split("-").map(Number);
  if (!y || !m || !d) return null;
  return new Date(Date.UTC(y, m - 1, d));
}

function todayUTC() {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
}

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/images": "images" });
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  // "Thursday 17 December"
  eleventyConfig.addFilter("longDate", (value) => {
    const date = parseDay(value);
    if (!date) return "";
    return date.toLocaleDateString("en-GB", {
      weekday: "long", day: "numeric", month: "long", timeZone: "UTC",
    });
  });

  // "17 Dec 2026"
  eleventyConfig.addFilter("shortDate", (value) => {
    const date = parseDay(value);
    if (!date) return "";
    return date.toLocaleDateString("en-GB", {
      day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
    });
  });

  // Upcoming shows only, soonest first. The page also re-checks in the browser,
  // so a show drops off on the day after it happens even if nobody has edited the site.
  eleventyConfig.addFilter("upcoming", (shows = []) => {
    const today = todayUTC();
    return [...shows]
      .filter((s) => {
        const d = parseDay(s.date);
        return d && d >= today;
      })
      .sort((a, b) => parseDay(a.date) - parseDay(b.date));
  });

  eleventyConfig.addFilter("yearOf", (value) => String(value || "").slice(0, 4));

  return {
    dir: { input: "src", output: "_site" },
    templateFormats: ["njk"],
    htmlTemplateEngine: "njk",
  };
}
