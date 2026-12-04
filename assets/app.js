    // Source data for both the interactive site and scripts/generate-social.py.
    const DATA = {
      "schema_version": "1.0",
      "source": {
        "title": "Pantone (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Pantone",
        "section": "Color of the Year"
      },
      "generated_at": "2025-12-20",
      "colours_of_the_year": {
        "2000": { "name": "Cerulean", "pantone": "Pantone 15-4020", "hex": "#9BB7D4" },
        "2001": { "name": "Fuchsia Rose", "pantone": "Pantone 17-2031", "hex": "#C74375" },
        "2002": { "name": "True Red", "pantone": "Pantone 19-1664", "hex": "#BF1932" },
        "2003": { "name": "Aqua Sky", "pantone": "Pantone 14-4811", "hex": "#7BC4C4" },
        "2004": { "name": "Tigerlily", "pantone": "Pantone 17-1456", "hex": "#E2583E" },
        "2005": { "name": "Blue Turquoise", "pantone": "Pantone 15-5217", "hex": "#53B0AE" },
        "2006": { "name": "Sand Dollar", "pantone": "Pantone 13-1106", "hex": "#DECDBE" },
        "2007": { "name": "Chili Pepper", "pantone": "Pantone 19-1557", "hex": "#9B1B30" },
        "2008": { "name": "Blue Iris", "pantone": "Pantone 18-3943", "hex": "#5A5B9F" },
        "2009": { "name": "Mimosa", "pantone": "Pantone 14-0848", "hex": "#F0C05A" },
        "2010": { "name": "Turquoise", "pantone": "Pantone 15-5519", "hex": "#45B5AA" },
        "2011": { "name": "Honeysuckle", "pantone": "Pantone 18-2120", "hex": "#D94F70" },
        "2012": { "name": "Tangerine Tango", "pantone": "Pantone 17-1463", "hex": "#DD4124" },
        "2013": { "name": "Emerald", "pantone": "Pantone 17-5641", "hex": "#009473" },
        "2014": { "name": "Radiant Orchid", "pantone": "Pantone 18-3224", "hex": "#B163A3" },
        "2015": { "name": "Marsala", "pantone": "Pantone 18-1438", "hex": "#955251" },

        "2016": {
          "name": ["Rose Quartz", "Serenity"],
          "pantone": ["Pantone 13-1520", "Pantone 15-3919"],
          "hex": ["#F7CAC9", "#92A8D1"]
        },

        "2017": { "name": "Greenery", "pantone": "Pantone 15-0343", "hex": "#88B04B" },
        "2018": { "name": "Ultra Violet", "pantone": "Pantone 18-3838", "hex": "#5F4B8B" },
        "2019": { "name": "Living Coral", "pantone": "Pantone 16-1546", "hex": "#FF6F61" },
        "2020": { "name": "Classic Blue", "pantone": "Pantone 19-4052", "hex": "#0F4C81" },

        "2021": {
          "name": ["Ultimate Gray", "Illuminating"],
          "pantone": ["Pantone 17-5104", "Pantone 13-0647"],
          "hex": ["#939597", "#F5DF4D"]
        },

        "2022": { "name": "Very Peri", "pantone": "Pantone 17-3938", "hex": "#6667AB" },
        "2023": { "name": "Viva Magenta", "pantone": "Pantone 18-1750", "hex": "#BB2649" },
        "2024": { "name": "Peach Fuzz", "pantone": "Pantone 13-1023", "hex": "#FFBE98" },
        "2025": { "name": "Mocha Mousse", "pantone": "Pantone 17-1230", "hex": "#A47864" },
        "2026": { "name": "Cloud Dancer", "pantone": "Pantone 11-4201", "hex": "#F0EFEA" },
        "2027": { "name": "Aqua Splash", "pantone": "Pantone 14-4812", "hex": "#85CED1" }
      }
    };

    // --- Helpers ---
    const APP_BASE = new URL("../", document.currentScript.src);
    const SITE_URL = "https://davorg.dev/pantone/";
    const DEFAULT_TITLE = "Pantone Colours of the Year";
    const DEFAULT_DESCRIPTION = "Explore Pantone's Colours of the Year, one swatch at a time.";

    function hexToRgb(hex) {
      const h = String(hex).trim().replace(/^#/, "");
      if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
      const r = parseInt(h.slice(0, 2), 16);
      const g = parseInt(h.slice(2, 4), 16);
      const b = parseInt(h.slice(4, 6), 16);
      return { r, g, b };
    }

    // WCAG-ish relative luminance (sRGB)
    function relativeLuminance({ r, g, b }) {
      const srgb = [r, g, b].map(v => v / 255).map(v =>
        v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
      );
      return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
    }

    function textColourForBg(hex) {
      const rgb = hexToRgb(hex);
      if (!rgb) return "#111111";
      const lum = relativeLuminance(rgb);
      // Threshold tuned for legibility on small labels
      return lum > 0.55 ? "#111111" : "#ffffff";
    }

    function normaliseColours(dataByYear) {
      // Expands any multi-colour years into separate entries
      const entries = [];
      for (const [year, v] of Object.entries(dataByYear)) {
        const names = Array.isArray(v.name) ? v.name : [v.name];
        const pantones = Array.isArray(v.pantone) ? v.pantone : [v.pantone];
        const hexes = Array.isArray(v.hex) ? v.hex : [v.hex];

        const n = Math.max(names.length, pantones.length, hexes.length);

        for (let i = 0; i < n; i++) {
          entries.push({
            year,
            name: names[i] ?? names[0] ?? "",
            pantone: pantones[i] ?? pantones[0] ?? "",
            hex: hexes[i] ?? hexes[0] ?? "#ffffff",
            // unique id for buttons (multi-colour years)
            id: `${year}-${i}`,
            path: i === 0 ? `${year}/` : `${year}/${names[i].toLowerCase().replace(/[^a-z0-9]+/g, "-")}/`
          });
        }
      }

      // Sort by year ascending, but keep multi entries grouped
      entries.sort((a, b) => Number(a.year) - Number(b.year) || a.id.localeCompare(b.id));
      return entries;
    }

    function selectButton(btn) {
      clearPressed();
      btn.setAttribute("aria-pressed", "true");
      const entry = entries.find(e => e.id === btn.dataset.id);
      if (entry) showDetails(entry);
    }

    function updateMetadata(entry) {
      const title = entry ? `${entry.name} — Pantone colour of the year ${entry.year}` : DEFAULT_TITLE;
      const description = entry ? `${entry.name} (${entry.hex}) — Pantone colour of the year ${entry.year}. Explore the full colour collection.` : DEFAULT_DESCRIPTION;
      const url = new URL(entry ? entry.path : "", SITE_URL).href;
      const image = new URL(`assets/og/${entry ? entry.id : "default"}.png`, SITE_URL).href;
      const alt = entry ? `${entry.name} on a ${entry.hex} background, with the caption Pantone colour of the year ${entry.year}.` : "A fan of colourful year cards beside the words Every year has a colour.";

      document.title = title;
      document.querySelector('link[rel="canonical"]').href = url;
      const metadata = {
        description,
        "og:title": title, "og:description": description, "og:url": url,
        "og:image": image, "og:image:alt": alt,
        "twitter:title": title, "twitter:description": description,
        "twitter:image": image, "twitter:image:alt": alt
      };
      for (const [key, value] of Object.entries(metadata)) {
        document.querySelector(`meta[property="${key}"], meta[name="${key}"]`).content = value;
      }
    }

    function selectFromLocation() {
      // Upgrade original #year links to URLs that social crawlers can fetch.
      const legacyYear = window.location.hash.match(/^#(\d{4})$/);
      let entry;
      if (legacyYear) {
        entry = entries.find(e => e.year === legacyYear[1]);
        if (entry) window.history.replaceState(null, "", new URL(entry.path, APP_BASE));
      } else {
        const path = window.location.pathname.slice(APP_BASE.pathname.length).replace(/index\.html$/, "");
        entry = entries.find(e => e.path === path);
      }

      if (entry) {
        selectButton(grid.querySelector(`[data-id="${entry.id}"]`));
      } else {
        clearPressed();
        details.classList.add("hidden");
        document.documentElement.style.setProperty("--page-bg", "#ffffff");
        updateMetadata(null);
      }
    }

    // --- Build UI ---
    const grid = document.getElementById("grid");
    const details = document.getElementById("details");
    const detailsTitle = document.getElementById("details-title");
    const detailsMeta = document.getElementById("details-meta");

    const entries = normaliseColours(DATA.colours_of_the_year);

    function clearPressed() {
      grid.querySelectorAll(".swatch[aria-pressed='true']").forEach(btn => {
        btn.setAttribute("aria-pressed", "false");
      });
    }

    function showDetails(entry) {
      document.documentElement.style.setProperty("--page-bg", entry.hex);
      updateMetadata(entry);

      detailsTitle.textContent = `${entry.year} — ${entry.name}`;

      detailsMeta.innerHTML = `
        <div class="row"><span class="label">Pantone</span> <span>${escapeHtml(entry.pantone)}</span></div>
        <div class="row"><span class="label">Hex</span> <code>${escapeHtml(entry.hex.toUpperCase())}</code></div>
        <div class="row"><span class="label">Source</span> <span>${escapeHtml(DATA.source.title)}</span></div>
      `;

      details.classList.remove("hidden");
    }

    function escapeHtml(s) {
      return String(s).replace(/[&<>"']/g, (c) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      }[c]));
    }

    for (const entry of entries) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch";
      btn.style.background = entry.hex;
      btn.setAttribute("aria-label", `${entry.year} ${entry.name} (${entry.hex})`);
      btn.setAttribute("aria-pressed", "false");
      btn.dataset.id = entry.id;
      btn.dataset.year = entry.year;

      const year = document.createElement("span");
      year.className = "year";
      year.textContent = entry.year;
      year.style.color = textColourForBg(entry.hex);

      btn.appendChild(year);

      btn.addEventListener("click", () => {
        const url = new URL(entry.path, APP_BASE);
        if (window.location.href !== url.href) window.history.pushState(null, "", url);
        selectButton(btn);
      });

      grid.appendChild(btn);
    }

    selectFromLocation();
    window.addEventListener("popstate", selectFromLocation);
    window.addEventListener("hashchange", selectFromLocation);
