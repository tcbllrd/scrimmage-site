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

  // Words wrapped in ==double equals== turn yellow, like the posters.
  // Use with | safe in templates (the text is escaped here first).
  eleventyConfig.addFilter("highlight", (value) => {
    const escaped = String(value || "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    return escaped.replace(/==(.+?)==/g, '<span class="hl">$1</span>');
  });

  // Champions: work out each team's top honour, and sort the list so
  // season champions come first, then special titles, title card, undercard.
  const tierOf = (c) =>
    c.season_champion ? "gold" : c.special ? "special" : c.title_card ? "silver" : "bronze";
  const tierRank = { gold: 0, special: 1, silver: 2, bronze: 3 };
  eleventyConfig.addFilter("beltTier", tierOf);
  eleventyConfig.addFilter("byTier", (list = []) =>
    list
      .map((c, i) => ({ c, i }))
      .sort((a, b) => tierRank[tierOf(a.c)] - tierRank[tierOf(b.c)] || a.i - b.i)
      .map((x) => x.c)
  );
  eleventyConfig.addFilter("titlesOf", (c = {}) => [
    c.season_champion && "Season champions",
    c.special,
    c.title_card && "Title card",
    c.undercard && "Undercard",
  ].filter(Boolean));
  eleventyConfig.addFilter("seasonChamps", (list = []) => list.filter((c) => c.season_champion));

  // Strips the == markers for places that can't show colour (page titles, alt text).
  eleventyConfig.addFilter("plain", (value) => String(value || "").replace(/==/g, ""));

  return {
    dir: { input: "src", output: "_site" },
    templateFormats: ["njk"],
    htmlTemplateEngine: "njk",
  };
}
