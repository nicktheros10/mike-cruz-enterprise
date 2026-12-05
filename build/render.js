const { SITE, AREAS, SERVICES } = require("./data");

// Cache-busting suffix for css/js so a rebuild always invalidates browser caches
// instead of depending on the viewer to hard-refresh. Bump ASSET_VERSION in data.js.
const ASSET_VERSION = SITE.assetVersion;

// rel: relative path prefix from current page to site root, e.g. "" for root pages, "../" for one level deep
function esc(s) { return String(s); }

function headBlock({ title, description, canonicalPath, rel, ogImage = "assets/og-image.jpg" }) {
  const canonical = `${SITE.domain}${canonicalPath}`;
  return `
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <meta name="robots" content="noindex, nofollow" /><!-- DEMO ONLY: remove this line at launch so the site can be indexed -->
  <link rel="canonical" href="${canonical}" /><!-- PLACEHOLDER DOMAIN: swap https://www.example.com for the real domain at launch -->
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:site_name" content="${SITE.name}" />
  <meta property="og:image" content="${SITE.domain}/${ogImage}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="theme-color" content="#0f1b2d" />
  <link rel="icon" href="${rel}assets/favicon.svg" type="image/svg+xml" />
  <link rel="stylesheet" href="${rel}css/style.css?v=${ASSET_VERSION}" />`;
}

function navBlock(rel) {
  return `
  <header class="site-header">
    <div class="header-inner">
      <a class="brand" href="${rel}index.html">
        <span class="brand-name">${SITE.name}</span>
        <span class="brand-tag">Mint Hill, NC</span>
      </a>
      <button class="nav-toggle" id="navToggle" aria-expanded="false" aria-controls="primaryNav" aria-label="Open menu">
        <span></span><span></span><span></span>
      </button>
      <nav class="primary-nav" id="primaryNav">
        <ul>
          <li><a href="${rel}index.html">Home</a></li>
          <li class="has-sub">
            <a href="${rel}services/index.html">Services</a>
            <ul class="sub-nav">
              ${SERVICES.map(s => `<li><a href="${rel}services/${s.slug}.html">${s.name}</a></li>`).join("\n              ")}
            </ul>
          </li>
          <li class="has-sub">
            <a href="${rel}areas/mint-hill-nc.html">Service Area</a>
            <ul class="sub-nav">
              ${AREAS.map(a => `<li><a href="${rel}areas/${a.slug}.html">${a.name}, NC</a></li>`).join("\n              ")}
            </ul>
          </li>
          <li><a href="${rel}about.html">About Mike</a></li>
          <li><a href="${rel}gallery.html">Gallery</a></li>
          <li><a href="${rel}testimonials.html">Testimonials</a></li>
          <li><a href="${rel}faq.html">FAQ</a></li>
          <li><a href="${rel}contact.html" class="nav-cta">Get a Free Quote</a></li>
        </ul>
      </nav>
      <a class="header-call" href="${SITE.phoneHref}">
        <span class="visually-hidden">Call us at </span>${SITE.phone}
      </a>
    </div>
  </header>`;
}

function footerBlock(rel) {
  return `
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-col">
        <h2 class="footer-brand">${SITE.name}</h2>
        <p>Handyman &amp; home repair serving Mint Hill, Charlotte, Matthews, Waxhaw, and the surrounding area.</p>
        <p class="footer-address">Mint Hill, NC &mdash; fully insured</p>
      </div>
      <div class="footer-col">
        <h3>Contact</h3>
        <p><a href="${SITE.phoneHref}">${SITE.phone}</a></p>
        <p><a href="${SITE.emailHref}">${SITE.email}</a></p>
        <p>${SITE.hoursDisplay}</p>
      </div>
      <div class="footer-col">
        <h3>Explore</h3>
        <ul class="footer-links">
          <li><a href="${rel}services/index.html">Services</a></li>
          <li><a href="${rel}about.html">About Mike</a></li>
          <li><a href="${rel}gallery.html">Gallery</a></li>
          <li><a href="${rel}faq.html">FAQ</a></li>
          <li><a href="${rel}contact.html">Contact / Free Quote</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3>Service Area</h3>
        <ul class="footer-links">
          ${AREAS.slice(0,5).map(a => `<li><a href="${rel}areas/${a.slug}.html">${a.name}, NC</a></li>`).join("\n          ")}
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; <span id="year"></span> ${SITE.name}. All rights reserved.</p>
      <p><a href="${rel}404.html">404 test</a></p>
    </div>
  </footer>
  <div class="sticky-mobile-bar">
    <a class="sticky-btn sticky-call" href="${SITE.phoneHref}">Call ${SITE.phone}</a>
    <a class="sticky-btn sticky-quote" href="${rel}contact.html">Get a Quote</a>
  </div>
  <script src="${rel}js/main.js?v=${ASSET_VERSION}"></script>`;
}

function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.domain}${it.path}`
    }))
  };
}

function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "name": SITE.name,
    "telephone": SITE.phone,
    "email": SITE.email,
    "url": SITE.domain + "/",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": SITE.city,
      "addressRegion": "NC",
      "addressCountry": "US"
    },
    "areaServed": AREAS.map(a => ({ "@type": "City", "name": `${a.name}, NC` })),
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": SITE.hoursSchema.dayOfWeek,
      "opens": SITE.hoursSchema.opens,
      "closes": SITE.hoursSchema.closes
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Handyman and Home Repair Services",
      "itemListElement": SERVICES.map(s => ({
        "@type": "Offer",
        "itemOffered": { "@type": "Service", "name": s.name }
      }))
    },
    "makesOffer": [],
    "aggregateRating": "PLACEHOLDER_ONLY_ADD_ONCE_REAL_REVIEWS_EXIST"
  };
}

function page({ rel, title, description, canonicalPath, bodyClass = "", breadcrumbs, extraSchema = [], content }) {
  const schemas = [localBusinessSchema()];
  if (breadcrumbs) schemas.push(breadcrumbSchema(breadcrumbs));
  schemas.push(...extraSchema);
  return `<!DOCTYPE html>
<html lang="en">
<head>${headBlock({ title, description, canonicalPath, rel })}
${schemas.map(s => `  <script type="application/ld+json">\n${JSON.stringify(s, null, 2).replace(/"PLACEHOLDER_ONLY_ADD_ONCE_REAL_REVIEWS_EXIST"/g, 'null /* PLACEHOLDER: add AggregateRating object here once real reviews exist */')}\n  </script>`).join("\n")}
</head>
<body class="${bodyClass}">
  <a class="skip-link" href="#main">Skip to main content</a>
  ${navBlock(rel)}
  <main id="main">
${content}
  </main>
  ${footerBlock(rel)}
</body>
</html>
`;
}

module.exports = { page, breadcrumbSchema, esc };
