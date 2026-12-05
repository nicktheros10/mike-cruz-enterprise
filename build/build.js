const fs = require("fs");
const path = require("path");
const { SITE, AREAS, SERVICES } = require("./data");
const { page, breadcrumbSchema } = require("./render");

const OUT = path.join(__dirname, "..", "out");

function write(relPath, html) {
  const full = path.join(OUT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, html, "utf8");
}

// ---------- HOME ----------
function homePage() {
  const rel = "";
  const content = `
    <section class="hero">
      <div class="hero-inner">
        <h1>Mint Hill's Dependable Handyman for Repairs &amp; Remodeling</h1>
        <p class="hero-tagline">${SITE.tagline}</p>
        <p class="hero-sub">Serving Mint Hill, Charlotte, Matthews, Waxhaw, and the surrounding area with honest pricing and quality craftsmanship on every job, big or small.</p>
        <div class="hero-ctas">
          <a class="btn btn-primary" href="${SITE.phoneHref}">Call Now: ${SITE.phone}</a>
          <a class="btn btn-secondary" href="contact.html">Get a Free Quote</a>
        </div>
      </div>
    </section>

    <section class="section services-overview">
      <h2>Handyman Services in Mint Hill, NC and Beyond</h2>
      <p class="section-lede">From a leaky faucet to a full remodel, Mike Cruz Enterprise handles the work homeowners across the Charlotte area actually need done.</p>
      <div class="card-grid">
        ${SERVICES.map(s => `<a class="service-card" href="services/${s.slug}.html">
          <h3>${s.name}</h3>
          <p>${s.teaser}</p>
          <span class="card-link">Learn more &rarr;</span>
        </a>`).join("\n        ")}
      </div>
    </section>

    <section class="section why-us">
      <h2>Why Homeowners Choose Mike Cruz Enterprise</h2>
      <div class="why-grid">
        <div class="why-item"><h3>Experienced &amp; Skilled</h3><p>Years of hands-on experience across the trades mean your project is handled by someone who's seen it before and knows how to do it right.</p></div>
        <div class="why-item"><h3>Fair, Honest Pricing</h3><p>Quality workmanship at prices that make sense &mdash; no inflated quotes, no surprise charges.</p></div>
        <div class="why-item"><h3>Fully Insured</h3><p>Work with confidence knowing Mike Cruz Enterprise is fully insured on every job.</p></div>
        <div class="why-item"><h3>Responsive &amp; Reliable</h3><p>Calls get returned. Appointments get kept. That's why customers come back and send their friends.</p></div>
      </div>
    </section>

    <section class="section service-area-preview">
      <h2>Proudly Serving Mint Hill and the Surrounding Area</h2>
      <p>Based in Mint Hill, NC, we serve homeowners throughout Charlotte, Matthews, Waxhaw, Indian Trail, Stallings, Monroe, Weddington, and Harrisburg.</p>
      <ul class="area-pill-list">
        ${AREAS.map(a => `<li><a href="areas/${a.slug}.html">${a.name}, NC</a></li>`).join("\n        ")}
      </ul>
    </section>

    <section class="section testimonials-preview">
      <h2>What Customers Say</h2>
      <div class="testimonial-grid">
        <blockquote class="testimonial-card"><p>&ldquo;[PLACEHOLDER testimonial &mdash; add a real customer quote here once collected]&rdquo;</p><cite>&mdash; Placeholder Customer, Mint Hill</cite></blockquote>
        <blockquote class="testimonial-card"><p>&ldquo;[PLACEHOLDER testimonial &mdash; add a real customer quote here once collected]&rdquo;</p><cite>&mdash; Placeholder Customer, Matthews</cite></blockquote>
        <blockquote class="testimonial-card"><p>&ldquo;[PLACEHOLDER testimonial &mdash; add a real customer quote here once collected]&rdquo;</p><cite>&mdash; Placeholder Customer, Charlotte</cite></blockquote>
      </div>
      <p><a href="testimonials.html">See all testimonials &rarr;</a></p>
    </section>

    <section class="section contact-section" id="contact-preview">
      <h2>Get Your Free Quote Today</h2>
      <p>Tell us about your project and we'll get back to you quickly. Call, email, or use the quote form &mdash; whatever's easiest for you.</p>
      <div class="hero-ctas">
        <a class="btn btn-primary" href="${SITE.phoneHref}">Call ${SITE.phone}</a>
        <a class="btn btn-secondary" href="contact.html">Request a Free Quote</a>
      </div>
    </section>
  `;
  write("index.html", page({
    rel, title: "Handyman in Mint Hill, NC | Mike Cruz Enterprise",
    description: "Mint Hill NC handyman for bathroom & kitchen remodeling, LVP flooring, drywall repair & more. Fair prices, fully insured. Free quotes — call today.",
    canonicalPath: "/", content
  }));
}

// ---------- ABOUT ----------
function aboutPage() {
  const rel = "";
  const content = `
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> &rsaquo; <span>About Mike</span></nav>
    <section class="section page-hero">
      <h1>About Mike Cruz</h1>
      <p class="section-lede">The person who shows up, does the work, and stands behind it.</p>
    </section>
    <section class="section about-content">
      <h2>A Handyman You Can Actually Rely On</h2>
      <p>Mike Cruz has spent years working across the trades &mdash; bathrooms, kitchens, flooring, drywall, and the hundred small repairs that keep a home running smoothly. [PLACEHOLDER: add exact years of experience] of hands-on work means he's seen just about every version of a home repair problem, and he brings that experience to every job, whether it's a loose doorknob or a full remodel.</p>
      <p>What customers notice first isn't just the quality of the work &mdash; it's that Mike answers the phone, shows up when he says he will, and tells you the truth about what a project actually needs. No inflated estimates, no disappearing after the deposit, no guesswork. Just straightforward, dependable work at a fair price.</p>
      <h2>Professional, Insured, and Easy to Work With</h2>
      <p>Mike Cruz Enterprise is fully insured, so homeowners throughout Mint Hill, Charlotte, Matthews, and Waxhaw can hire with confidence. Beyond the paperwork, Mike treats every home like it's his own &mdash; protecting floors and furniture during work, cleaning up thoroughly, and communicating clearly if anything changes along the way.</p>
      <p>Customers come back for repeat projects and refer Mike to friends and neighbors because the experience is consistent every time: fair pricing, quality workmanship, and a job that's actually done right the first time.</p>
      <h2>Why "Done Right" Matters</h2>
      <p>A lot of home repair problems come from shortcuts &mdash; a patch that doesn't match, a floor installed without proper prep, a fixture swapped without checking what's behind it. Mike's approach is the opposite: take the time to do it correctly so you're not calling someone back out in six months for the same problem.</p>
      <div class="cta-box">
        <h3>Have a Project in Mind?</h3>
        <p>Call, email, or send a quote request and let's talk about what you need done.</p>
        <div class="hero-ctas">
          <a class="btn btn-primary" href="${SITE.phoneHref}">Call ${SITE.phone}</a>
          <a class="btn btn-secondary" href="contact.html">Get a Free Quote</a>
        </div>
      </div>
    </section>
  `;
  write("about.html", page({
    rel, title: "About Mike Cruz | Mint Hill NC Handyman | Mike Cruz Enterprise",
    description: "Meet Mike Cruz — an experienced, professional, fully insured handyman serving Mint Hill, Charlotte, and Matthews NC with honest, reliable work.",
    canonicalPath: "/about.html",
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "About Mike", path: "/about.html" }],
    content
  }));
}

// ---------- GALLERY ----------
function galleryPage() {
  const rel = "";
  const items = Array.from({ length: 9 }, (_, i) => i + 1);
  const content = `
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> &rsaquo; <span>Gallery</span></nav>
    <section class="section page-hero">
      <h1>Project Gallery</h1>
      <p class="section-lede">Before-and-after photos and finished project shots from around Mint Hill, Charlotte, and Matthews. [PLACEHOLDER: real photos coming soon]</p>
    </section>
    <section class="section gallery-grid-section">
      <div class="gallery-grid">
        ${items.map(i => `<figure class="gallery-item">
          <div class="gallery-placeholder" role="img" aria-label="Placeholder image for completed handyman project ${i}">Photo coming soon</div>
          <figcaption>[PLACEHOLDER caption: describe project ${i} &mdash; e.g. "Bathroom remodel, Mint Hill, NC &mdash; before and after"]</figcaption>
        </figure>`).join("\n        ")}
      </div>
      <p class="gallery-note">Have a project you'd like us to feature once it's complete? <a href="contact.html">Get in touch</a> and let's talk.</p>
    </section>
  `;
  write("gallery.html", page({
    rel, title: "Project Gallery | Mike Cruz Enterprise | Mint Hill NC Handyman",
    description: "Browse before-and-after photos of bathroom, kitchen, flooring, and drywall projects completed by Mike Cruz Enterprise in the Charlotte area.",
    canonicalPath: "/gallery.html",
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "Gallery", path: "/gallery.html" }],
    content
  }));
}

// ---------- TESTIMONIALS ----------
function testimonialsPage() {
  const rel = "";
  const items = Array.from({ length: 6 }, (_, i) => i + 1);
  const content = `
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> &rsaquo; <span>Testimonials</span></nav>
    <section class="section page-hero">
      <h1>Customer Testimonials</h1>
      <p class="section-lede">[PLACEHOLDER: real customer reviews will be added here as they come in]</p>
    </section>
    <section class="section testimonials-full-grid">
      <div class="testimonial-grid">
        ${items.map(i => `<blockquote class="testimonial-card">
          <p>&ldquo;[PLACEHOLDER testimonial ${i} &mdash; add a real customer quote]&rdquo;</p>
          <cite>&mdash; Placeholder Customer ${i}</cite>
        </blockquote>`).join("\n        ")}
      </div>
      <div class="cta-box">
        <h3>Leave Mike a Review</h3>
        <p>If Mike Cruz Enterprise has helped with a project at your home, we'd love for you to share your experience.</p>
        <a class="btn btn-secondary" href="${SITE.gbpUrl}">Leave us a Google review &rarr; <span class="placeholder-tag">[PLACEHOLDER link]</span></a>
      </div>
    </section>
  `;
  write("testimonials.html", page({
    rel, title: "Customer Testimonials | Mike Cruz Enterprise | Mint Hill NC",
    description: "See what customers in Mint Hill, Charlotte, and Matthews NC say about working with Mike Cruz Enterprise for handyman and remodeling projects.",
    canonicalPath: "/testimonials.html",
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "Testimonials", path: "/testimonials.html" }],
    content
  }));
}

// ---------- FAQ ----------
const FAQS = [
  { q: "What services does Mike Cruz Enterprise offer?", a: "We handle bathroom and kitchen remodeling and repair, flooring installation including LVP (luxury vinyl plank), drywall installation and repair, general handyman and small repair jobs, larger remodeling and renovation projects, and other home repair and improvement work. If you don't see your project listed, just ask — we probably handle it." },
  { q: "What areas do you serve?", a: "We're based in Mint Hill, NC and serve Charlotte, Matthews, Waxhaw, Indian Trail, Stallings, Monroe, Weddington, Harrisburg, and the surrounding communities." },
  { q: "How do I get a quote?", a: "Call us at " + SITE.phone + ", email " + SITE.email + ", or fill out the quote request form on our Contact page. Tell us a bit about the project and we'll follow up quickly." },
  { q: "Is the quote free?", a: "Yes. Quotes are free with no obligation. We'll look at what you need done and give you an honest, fair price before any work begins." },
  { q: "How quickly can you start my project?", a: "It depends on the scope and our current schedule, but we respond quickly to inquiries and can often schedule smaller jobs within a few days. For larger remodels, we'll give you a realistic timeline once we understand the full scope." },
  { q: "Do you handle small jobs, or only big projects?", a: "Both. We take on everything from a single small repair to a full remodel. Small punch-list items are just as welcome as large renovation projects." },
  { q: "Do you take on large remodels and renovations?", a: "Yes. We handle larger remodeling and renovation projects including multi-room renovations, basement finishing, and combined kitchen-and-bathroom updates, planned and sequenced properly from start to finish." },
  { q: "What flooring materials do you work with, including LVP?", a: "We install and repair luxury vinyl plank (LVP), laminate, and tile flooring, and we can also repair existing hardwood and subfloor issues. LVP is especially popular for its durability and water resistance in kitchens and bathrooms." },
  { q: "How does pricing work?", a: "We provide a clear, itemized quote before work begins based on the scope of your project. We aim for fair, affordable pricing and we'll explain what's included so there are no surprises." },
  { q: "What payment methods do you accept?", a: "[PLACEHOLDER: list accepted payment methods — e.g. cash, check, card, Venmo/Zelle — once finalized]." },
  { q: "Are you insured?", a: "Yes, Mike Cruz Enterprise is fully insured." },
  { q: "How do I schedule a project?", a: "Reach out by phone, email, or the quote form on our Contact page. We'll set up a time to look at the project, provide a quote, and schedule the work around your availability." },
  { q: "What are your business hours?", a: "We're open Monday through Saturday, 8:00 AM to 5:00 PM. We're closed on Sundays." },
  { q: "Do you provide your own materials, or do I need to buy them?", a: "We can supply materials as part of the project quote, or work with materials you've already purchased — whichever works better for your budget and timeline. Just let us know your preference when requesting a quote." },
  { q: "What if my project doesn't fit neatly into one of your listed services?", a: "That's fine — just describe what you need. We handle a wide range of home repair and improvement work beyond our main service list, and if it's not something we do, we'll tell you honestly." }
];
function faqPage() {
  const rel = "";
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a }
    }))
  };
  const content = `
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> &rsaquo; <span>FAQ</span></nav>
    <section class="section page-hero">
      <h1>Frequently Asked Questions</h1>
      <p class="section-lede">Answers to the questions we hear most from homeowners in Mint Hill, Charlotte, and Matthews.</p>
    </section>
    <section class="section faq-list">
      ${FAQS.map(f => `<div class="faq-item">
        <h2>${f.q}</h2>
        <p>${f.a}</p>
      </div>`).join("\n      ")}
      <div class="cta-box">
        <h3>Still Have a Question?</h3>
        <p>Reach out directly and we'll get you an answer.</p>
        <div class="hero-ctas">
          <a class="btn btn-primary" href="${SITE.phoneHref}">Call ${SITE.phone}</a>
          <a class="btn btn-secondary" href="contact.html">Ask Us / Get a Quote</a>
        </div>
      </div>
    </section>
  `;
  write("faq.html", page({
    rel, title: "FAQ | Mike Cruz Enterprise | Mint Hill NC Handyman",
    description: "Answers about pricing, scheduling, service area, LVP flooring, and quotes for handyman and remodeling services in Mint Hill & Charlotte NC.",
    canonicalPath: "/faq.html",
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq.html" }],
    extraSchema: [schema],
    content
  }));
}

// ---------- CONTACT ----------
function contactPage() {
  const rel = "";
  const content = `
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> &rsaquo; <span>Contact</span></nav>
    <section class="section page-hero">
      <h1>Get Your Free Quote</h1>
      <p class="section-lede">Tell us about your project and we'll get back to you quickly. No pressure, no obligation.</p>
    </section>
    <section class="section contact-grid">
      <div class="contact-form-col">
        <form id="quoteForm" class="quote-form" action="${SITE.formEndpoint}" method="POST" novalidate>
          <div class="form-row">
            <label for="name">Full Name</label>
            <input type="text" id="name" name="name" autocomplete="name" required />
          </div>
          <div class="form-row">
            <label for="phone">Phone Number</label>
            <input type="tel" id="phone" name="phone" autocomplete="tel" required />
          </div>
          <div class="form-row">
            <label for="address">Address</label>
            <input type="text" id="address" name="address" autocomplete="street-address" required />
          </div>
          <div class="form-row">
            <label for="details">Project Details</label>
            <textarea id="details" name="details" rows="5" required placeholder="Tell us what you need done, timing, and any other helpful details."></textarea>
          </div>
          <div class="form-row honeypot" aria-hidden="true">
            <label for="company">Company</label>
            <input type="text" id="company" name="company" tabindex="-1" autocomplete="off" />
          </div>
          <button type="submit" class="btn btn-primary form-submit">Request My Free Quote</button>
          <p id="formStatus" class="form-status" role="status"></p>
          <p class="form-note">This demo form does not send real messages. <strong>Demo mode:</strong> submissions show a confirmation only. At launch, connect this form to Formspree, Web3Forms, or Netlify Forms so submissions reach ${SITE.email}.</p>
        </form>
      </div>
      <div class="contact-info-col">
        <h2>Contact Info</h2>
        <p><strong>Phone:</strong> <a href="${SITE.phoneHref}">${SITE.phone}</a></p>
        <p><strong>Email:</strong> <a href="${SITE.emailHref}">${SITE.email}</a></p>
        <p><strong>Hours:</strong><br/>${SITE.hoursDisplay}</p>
        <p><strong>Service Area:</strong><br/>Mint Hill, Charlotte, Matthews, Waxhaw, Indian Trail, Stallings, Monroe, Weddington, and Harrisburg, NC</p>
        <div class="map-embed-placeholder" role="img" aria-label="Placeholder for embedded Google Map of service area">
          Google Map Embed Placeholder &mdash; [PLACEHOLDER: add Google Maps embed once Google Business Profile is live]
        </div>
        <a class="btn btn-secondary" href="${SITE.gbpUrl}">Leave us a Google review &rarr; <span class="placeholder-tag">[PLACEHOLDER link]</span></a>
      </div>
    </section>
  `;
  write("contact.html", page({
    rel, title: "Contact Us / Free Quote | Mike Cruz Enterprise | Mint Hill NC",
    description: "Request a free handyman quote in Mint Hill, Charlotte, or Matthews NC. Call 704-807-8360, email us, or fill out our quick quote form.",
    canonicalPath: "/contact.html",
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "Contact", path: "/contact.html" }],
    content
  }));
}

// ---------- 404 ----------
function notFoundPage() {
  const rel = "";
  const content = `
    <section class="section not-found">
      <h1>Page Not Found</h1>
      <p>Sorry, we couldn't find the page you were looking for. It may have moved, or the link may be outdated.</p>
      <div class="hero-ctas">
        <a class="btn btn-primary" href="index.html">Back to Home</a>
        <a class="btn btn-secondary" href="contact.html">Get a Free Quote</a>
      </div>
    </section>
  `;
  write("404.html", page({
    rel, title: "Page Not Found | Mike Cruz Enterprise",
    description: "The page you're looking for couldn't be found. Return to the Mike Cruz Enterprise homepage or request a free handyman quote.",
    canonicalPath: "/404.html",
    content
  }));
}

// ---------- SERVICES OVERVIEW + INDIVIDUAL ----------
function servicesIndexPage() {
  const rel = "../";
  const content = `
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="${rel}index.html">Home</a> &rsaquo; <span>Services</span></nav>
    <section class="section page-hero">
      <h1>Handyman &amp; Remodeling Services</h1>
      <p class="section-lede">Quality work, fair prices, done right — across every service we offer in Mint Hill, Charlotte, Matthews, and Waxhaw.</p>
    </section>
    <section class="section services-overview">
      <div class="card-grid">
        ${SERVICES.map(s => `<a class="service-card" href="${s.slug}.html">
          <h3>${s.name}</h3>
          <p>${s.teaser}</p>
          <span class="card-link">Learn more &rarr;</span>
        </a>`).join("\n        ")}
      </div>
      <div class="cta-box">
        <h3>Don't See Your Project?</h3>
        <p>We handle a wide range of home repair and improvement work beyond this list. <a href="home-improvement.html">Ask us</a> — chances are we can help.</p>
      </div>
    </section>
  `;
  write("services/index.html", page({
    rel, title: "Handyman & Remodeling Services | Mike Cruz Enterprise",
    description: "Explore bathroom, kitchen, flooring, drywall, and remodeling services from Mike Cruz Enterprise, serving Mint Hill, Charlotte & Matthews NC.",
    canonicalPath: "/services/index.html",
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "Services", path: "/services/index.html" }],
    content
  }));
}

function servicePage(s) {
  const rel = "../";
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": s.serviceType,
    "name": s.name,
    "provider": { "@type": "HomeAndConstructionBusiness", "name": SITE.name, "telephone": SITE.phone },
    "areaServed": AREAS.map(a => ({ "@type": "City", "name": `${a.name}, NC` })),
    "description": s.metaDescription
  };
  const related = SERVICES.filter(x => x.slug !== s.slug).slice(0, 3);
  const content = `
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="${rel}index.html">Home</a> &rsaquo; <a href="index.html">Services</a> &rsaquo; <span>${s.name}</span></nav>
    <section class="section page-hero">
      <h1>${s.h1}</h1>
      <p class="section-lede">${s.teaser}</p>
    </section>
    <section class="section service-detail">
      ${s.body.map(b => `<h2>${b.h2}</h2>\n      ${b.p.map(p => `<p>${p}</p>`).join("\n      ")}`).join("\n      ")}
    </section>
    <section class="section related-services">
      <h2>Related Services</h2>
      <div class="card-grid">
        ${related.map(r => `<a class="service-card" href="${r.slug}.html"><h3>${r.name}</h3><p>${r.teaser}</p><span class="card-link">Learn more &rarr;</span></a>`).join("\n        ")}
      </div>
    </section>
    <section class="section cta-box">
      <h2>Ready to Get Started?</h2>
      <p>Call or request a free quote for your ${s.name.toLowerCase()} project in Mint Hill, Charlotte, Matthews, or Waxhaw.</p>
      <div class="hero-ctas">
        <a class="btn btn-primary" href="${SITE.phoneHref}">Call ${SITE.phone}</a>
        <a class="btn btn-secondary" href="${rel}contact.html">Get a Free Quote</a>
      </div>
    </section>
  `;
  write(`services/${s.slug}.html`, page({
    rel, title: s.title, description: s.metaDescription,
    canonicalPath: `/services/${s.slug}.html`,
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "Services", path: "/services/index.html" }, { name: s.name, path: `/services/${s.slug}.html` }],
    extraSchema: [schema],
    content
  }));
}

// ---------- AREA PAGES ----------
function areaPage(a) {
  const rel = "../";
  const relatedServices = SERVICES.filter(s => a.services.includes(s.name)).slice(0, 5);
  const content = `
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="${rel}index.html">Home</a> &rsaquo; <span>${a.name}, NC</span></nav>
    <section class="section page-hero">
      <h1>${a.h1}</h1>
      <p class="section-lede">${a.intro}</p>
    </section>
    <section class="section area-detail">
      <h2>Local Knowledge in ${a.name}</h2>
      ${a.local.map(p => `<p>${p}</p>`).join("\n      ")}
      <h2>Popular Services in ${a.name}</h2>
      <div class="card-grid">
        ${relatedServices.map(s => `<a class="service-card" href="../services/${s.slug}.html"><h3>${s.name}</h3><p>${s.teaser}</p><span class="card-link">Learn more &rarr;</span></a>`).join("\n        ")}
      </div>
    </section>
    <section class="section cta-box">
      <h2>Get a Free Quote in ${a.name}, NC</h2>
      <p>Call or request a free quote and let's talk about your project.</p>
      <div class="hero-ctas">
        <a class="btn btn-primary" href="${SITE.phoneHref}">Call ${SITE.phone}</a>
        <a class="btn btn-secondary" href="${rel}contact.html">Get a Free Quote</a>
      </div>
    </section>
  `;
  write(`areas/${a.slug}.html`, page({
    rel, title: a.title, description: a.metaDescription,
    canonicalPath: `/areas/${a.slug}.html`,
    breadcrumbs: [{ name: "Home", path: "/" }, { name: `${a.name}, NC`, path: `/areas/${a.slug}.html` }],
    content
  }));
}

// ---------- SITEMAP & ROBOTS ----------
function sitemapAndRobots() {
  const urls = [
    "/", "/about.html", "/gallery.html", "/testimonials.html", "/faq.html", "/contact.html",
    "/services/index.html",
    ...SERVICES.map(s => `/services/${s.slug}.html`),
    ...AREAS.map(a => `/areas/${a.slug}.html`)
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>\n    <loc>${SITE.domain}${u}</loc>\n  </url>`).join("\n")}
</urlset>
`;
  write("sitemap.xml", xml);
  // robots.txt disallows all while in demo (noindex via meta too); launch checklist flips this.
  const robots = `User-agent: *\nDisallow: /\n\n# DEMO SITE — this robots.txt blocks all crawling while in demo mode.\n# At launch: change "Disallow: /" to "Allow: /" and update the Sitemap URL to the real domain.\nSitemap: ${SITE.domain}/sitemap.xml\n`;
  write("robots.txt", robots);
}

function copyStaticAssets() {
  const srcCss = path.join(__dirname, "..", "src", "style.css");
  const srcJs = path.join(__dirname, "..", "src", "main.js");
  const srcFavicon = path.join(__dirname, "..", "src", "favicon.svg");
  write("css/style.css", fs.readFileSync(srcCss, "utf8"));
  write("js/main.js", fs.readFileSync(srcJs, "utf8"));
  write("assets/favicon.svg", fs.readFileSync(srcFavicon, "utf8"));
  // simple placeholder OG image (SVG re-used; fine for demo)
  write("assets/og-image.jpg.txt", "placeholder - replace with a real 1200x630 JPG at launch");
}

// Run
fs.rmSync(OUT, { recursive: true, force: true });
homePage();
aboutPage();
galleryPage();
testimonialsPage();
faqPage();
contactPage();
notFoundPage();
servicesIndexPage();
SERVICES.forEach(servicePage);
AREAS.forEach(areaPage);
sitemapAndRobots();
copyStaticAssets();
console.log("Build complete:", OUT);
