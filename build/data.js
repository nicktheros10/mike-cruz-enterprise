// Central content data for Mike Cruz Enterprise site
// PLACEHOLDER_DOMAIN is swapped at launch (see README placeholders list)
const SITE = {
  domain: "https://www.example.com", // PLACEHOLDER: real domain goes here at launch
  basePath: "/mike-cruz-enterprise", // GitHub Pages subpath (repo name). Change to "" on custom domain.
  name: "Mike Cruz Enterprise",
  shortName: "Mike Cruz Enterprise",
  phone: "704-807-8360",
  phoneHref: "tel:+17048078360",
  email: "cruzenterprisehc@gmail.com",
  emailHref: "mailto:cruzenterprisehc@gmail.com",
  city: "Mint Hill",
  state: "NC",
  stateFull: "North Carolina",
  hoursDisplay: "Mon–Sat: 8:00 AM – 5:00 PM, Sun: Closed",
  hoursSchema: {
    dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
    opens: "08:00",
    closes: "17:00"
  },
  tagline: "Quality work. Fair prices. Done right.",
  gbpUrl: "#", // PLACEHOLDER: Google Business Profile review link
  mapEmbed: "#", // PLACEHOLDER: Google Maps embed src
  formEndpoint: "#demo-mode", // PLACEHOLDER: Formspree/Web3Forms endpoint
  assetVersion: "3", // bump this on every rebuild to bust browser caches on css/js
};

// Towns served — each needs genuinely unique local copy
const AREAS = [
  {
    slug: "mint-hill-nc",
    name: "Mint Hill",
    h1: "Handyman in Mint Hill, NC",
    title: "Handyman in Mint Hill, NC | Mike Cruz Enterprise",
    metaDescription: "Trusted handyman in Mint Hill, NC. Bathroom & kitchen remodeling, LVP flooring, drywall repair & more. Fair prices, insured, fast response. Call today.",
    intro: "Mike Cruz Enterprise is based right here in Mint Hill, which means your project gets a neighbor's attention, not a stranger's. From the brick-front neighborhoods off Lawyers Road to the newer construction near Bain Elementary and the Mint Hill Village shops, we know this town's homes — their crawl spaces, their builder-grade bathrooms, and the little quirks that come with a mix of older ranch homes and newer builds.",
    local: [
      "Mint Hill has grown fast over the last decade, and a lot of that growth means homes built in the 1990s and 2000s are now due for updates — think dated laminate counters, worn carpet that's ready for LVP, and builder-grade drywall that's starting to show cracks near doorways.",
      "We regularly work in neighborhoods like Clear Run, Bain Crossing, Mint Hill Crossing, and the established streets near Idlewild Road and Fairview Road, handling everything from a leaky bathroom faucet to a full kitchen remodel.",
      "Because we're local, there's no long drive-time markup and no scheduling delay waiting on a crew to come across the county. If you're near the Mint Hill Historic District or out toward Bain School Road, we can typically get out to look at your project within a day or two."
    ],
    services: ["Bathroom remodeling and repair", "Kitchen remodeling and repair", "LVP flooring installation", "Drywall repair and finishing", "General handyman repairs"],
    keyword: "Mint Hill handyman"
  },
  {
    slug: "matthews-nc",
    name: "Matthews",
    h1: "Handyman in Matthews, NC",
    title: "Matthews NC Handyman | Bathroom, Kitchen & Flooring | Mike Cruz Enterprise",
    metaDescription: "Matthews NC handyman for bathroom remodels, kitchen updates, LVP flooring & drywall repair. Fair, affordable pricing and dependable service. Free quotes.",
    intro: "Matthews blends historic charm around downtown with newer subdivisions pushing out toward Stallings and Mint Hill, and we work across all of it. Whether you're in a bungalow near the Matthews Historic District or a two-story near Sardis Road, we show up on time and treat your home like it matters — because it does.",
    local: [
      "A lot of the older homes around downtown Matthews and the Crestdale neighborhood have plaster or aging drywall that needs careful patching rather than a quick skim coat, and we take the extra time to match texture so repairs disappear instead of standing out.",
      "Newer communities like Plantation Hills, Brightwalk-style builds near Matthews-Mint Hill Road, and the townhome developments off Independence Pointe often call us for kitchen and bathroom refreshes — swapping dated fixtures, replacing worn flooring with LVP, and fixing small issues before they become expensive ones.",
      "Matthews homeowners also ask us about garage and bonus room drywall after storm damage or plumbing leaks, and we handle those repairs start to finish, including matching paint-ready texture."
    ],
    services: ["Kitchen remodeling and repair", "Drywall repair and finishing", "LVP flooring installation", "Bathroom remodeling and repair", "Larger remodeling projects"],
    keyword: "Matthews handyman"
  },
  {
    slug: "charlotte-nc",
    name: "Charlotte",
    h1: "Handyman in Charlotte, NC",
    title: "Charlotte NC Handyman | Kitchen & Bathroom Remodeling | Mike Cruz Enterprise",
    metaDescription: "Charlotte NC handyman serving east and southeast Charlotte. Kitchen remodeling, bathroom repair, LVP flooring, drywall. Affordable, reliable, free quotes.",
    intro: "We focus on east and southeast Charlotte — neighborhoods like Mallard Creek, Matthews-area borders, Pavilion, Rama Road, and the Idlewild corridor — where the drive from our Mint Hill base is quick and we can turn jobs around fast. If you're closer to uptown or the west side, give us a call first to confirm we can reach you.",
    local: [
      "East Charlotte has a huge mix of housing stock: 1960s-70s ranch homes near Albemarle Road, 1990s subdivisions off Pence Road, and newer infill construction near the Blue Line Extension. Each era brings its own repair headaches, from old plaster walls to settling-related drywall cracks in newer builds.",
      "Kitchen remodel Charlotte NC requests often start small — a leaky sink or a cabinet that won't close right — and grow into a full update once homeowners see what's possible on a reasonable budget. We're happy to start with the small fix and scope the bigger project from there.",
      "LVP flooring installation Charlotte NC is one of our most requested jobs, especially in homes transitioning away from worn carpet in high-traffic living areas and hallways near Independence Boulevard and Albemarle Road."
    ],
    services: ["Kitchen remodeling and repair", "LVP flooring installation", "Bathroom remodeling and repair", "Drywall installation and repair", "General handyman services"],
    keyword: "Charlotte handyman"
  },
  {
    slug: "waxhaw-nc",
    name: "Waxhaw",
    h1: "Handyman in Waxhaw, NC",
    title: "Waxhaw NC Handyman | Bathroom Remodel & Home Repair | Mike Cruz Enterprise",
    metaDescription: "Waxhaw NC handyman for bathroom remodels, flooring, drywall & general repairs. Serving Waxhaw and Union County with fair pricing and dependable work.",
    intro: "Waxhaw's historic downtown sits alongside some of the fastest-growing new-build communities in the Charlotte area, and we work both sides — from century-old homes near Main Street to brand-new houses out past Marvin Road and Providence Road South.",
    local: [
      "Newer Waxhaw subdivisions near Cureton, Millbridge, and the Providence corridor often need warranty-adjacent fixes: nail pops in drywall, cabinet adjustments, and small punch-list items builders left unfinished. We take care of those quickly and fairly.",
      "In the older sections near downtown Waxhaw, homes sometimes have outdated bathrooms that haven't been touched in decades — bathroom remodel Mint Hill and Waxhaw homeowners alike ask us to modernize these spaces while keeping costs reasonable.",
      "Union County's clay soil can be tough on homes, and we see our share of settling-related drywall cracks and doors that stick. If that's happening at your place, it's usually a straightforward fix, not a sign of a structural problem."
    ],
    services: ["Bathroom remodeling and repair", "Drywall repair and finishing", "General handyman and small repairs", "Flooring including LVP installation", "Larger remodeling projects"],
    keyword: "Waxhaw handyman"
  },
  {
    slug: "indian-trail-nc",
    name: "Indian Trail",
    h1: "Handyman in Indian Trail, NC",
    title: "Indian Trail NC Handyman | Flooring, Drywall & Repairs | Mike Cruz Enterprise",
    metaDescription: "Indian Trail NC handyman for LVP flooring, drywall repair, bathroom updates & general home repairs. Local, affordable, and easy to schedule.",
    intro: "Indian Trail has exploded with new rooftops over the past fifteen years, and most of what we see here is well-built homes that just need updating or the occasional repair — not major structural work. We know the area well from jobs near Younts Road, Unionville-Indian Trail Road, and the neighborhoods around Indian Trail-Fairview Road.",
    local: [
      "Many Indian Trail homes built in the 2000s and 2010s came with carpet in rooms that homeowners now want switched to LVP flooring — it holds up better with kids, pets, and daily life, and we can usually complete a few rooms in a day or two.",
      "Townhome and starter-home communities near the Indian Trail town center sometimes have thinner drywall that dents or cracks more easily; we handle patch repairs regularly and can match texture so you'd never know there was damage.",
      "We also get called for small handyman punch lists — a wobbly railing, a door that won't latch, a bathroom fan that's gone quiet — the kind of jobs that are easy to put off but nice to finally cross off the list."
    ],
    services: ["LVP flooring installation", "Drywall repair and finishing", "General handyman and small repairs", "Bathroom remodeling and repair", "Kitchen remodeling and repair"],
    keyword: "Indian Trail handyman"
  },
  {
    slug: "stallings-nc",
    name: "Stallings",
    h1: "Handyman in Stallings, NC",
    title: "Stallings NC Handyman | Bathroom & Kitchen Repairs | Mike Cruz Enterprise",
    metaDescription: "Stallings NC handyman for bathroom and kitchen repairs, flooring, and drywall. Fast response, fair prices, and quality work from a local pro.",
    intro: "Stallings sits right between Matthews and Indian Trail, and we end up in this small town often — usually for mid-size projects in the established neighborhoods off Stallings Road and Wesley Chapel Stouts Road, where houses from the 1990s and early 2000s are reaching the age where things start needing attention.",
    local: ["A common call in Stallings is a kitchen that's functionally fine but visually stuck in the past — laminate counters, dated cabinet hardware, and a floor that's seen better days. We can refresh these spaces without a full gut renovation if budget is a concern.",
    "We also handle a steady stream of bathroom repairs here: running toilets, failing tile grout, and vanities that have outlived their usefulness. Small fixes like these often prevent bigger water-damage headaches down the road.",
    "Stallings homeowners tend to want straight answers and fair pricing without a lot of upselling, which fits exactly how we operate — we tell you what actually needs doing and give you an honest number."],
    services: ["Kitchen remodeling and repair", "Bathroom remodeling and repair", "General handyman and small repairs", "Drywall installation and repair", "Flooring including LVP installation"],
    keyword: "Stallings handyman"
  },
  {
    slug: "monroe-nc",
    name: "Monroe",
    h1: "Handyman in Monroe, NC",
    title: "Monroe NC Handyman | Remodeling & Repair Services | Mike Cruz Enterprise",
    metaDescription: "Monroe NC handyman offering bathroom and kitchen remodeling, flooring, drywall, and general repairs. Fair pricing and dependable scheduling.",
    intro: "Monroe is a bit further out from our Mint Hill base, but we still regularly take on projects here, especially larger remodeling jobs where it's worth the drive — full bathroom renovations, kitchen updates, and whole-room flooring replacements near Historic Downtown Monroe and the neighborhoods off Highway 74.",
    local: [
      "Monroe has a strong stock of older, well-built homes near downtown that often have plaster walls or original drywall that's held up for decades but now needs patching around new fixtures, outlets, or after minor water damage.",
      "Newer growth on the edges of Monroe toward Indian Trail has brought in builder-grade finishes that homeowners want to upgrade — this is where LVP flooring and updated bathroom vanities come up most.",
      "Because Monroe projects are often larger in scope, we recommend reaching out with a clear description of the project so we can plan the trip efficiently and give you an accurate timeline."
    ],
    services: ["Larger remodeling and renovation projects", "Bathroom remodeling and repair", "Kitchen remodeling and repair", "Flooring including LVP installation", "Drywall repair and finishing"],
    keyword: "Monroe NC handyman"
  },
  {
    slug: "weddington-nc",
    name: "Weddington",
    h1: "Handyman in Weddington, NC",
    title: "Weddington NC Handyman | Quality Home Repairs | Mike Cruz Enterprise",
    metaDescription: "Weddington NC handyman for high-quality bathroom, kitchen, and flooring projects. Detail-oriented work at fair prices. Call for a free quote.",
    intro: "Weddington is known for larger, well-maintained homes, and the work we do here tends to be more detail-oriented — custom trim fixes, higher-end bathroom updates, and flooring installations where the finish quality really shows. We treat every Weddington job with the same care we'd want in our own home.",
    local: [
      "Homes near Providence Road and the Weddington school cluster are often larger-footprint builds from the 1990s-2010s, and owners here tend to want remodeling done right the first time rather than the cheapest possible fix — that's exactly our approach.",
      "We see a fair number of bathroom remodel requests in Weddington where homeowners want to modernize a dated master bath without a full structural renovation — new vanity, updated tile work, better lighting, and fresh fixtures.",
      "Because many Weddington properties sit on larger lots with longer driveways, we always confirm access details ahead of time so the crew and materials arrive smoothly on day one."
    ],
    services: ["Bathroom remodeling and repair", "Larger remodeling and renovation projects", "Flooring including LVP installation", "Kitchen remodeling and repair", "Drywall installation, repair, and finishing"],
    keyword: "Weddington NC handyman"
  },
  {
    slug: "harrisburg-nc",
    name: "Harrisburg",
    h1: "Handyman in Harrisburg, NC",
    title: "Harrisburg NC Handyman | Repairs & Remodeling | Mike Cruz Enterprise",
    metaDescription: "Harrisburg NC handyman for drywall, flooring, bathroom and kitchen repairs. Reliable scheduling and fair pricing from an experienced local pro.",
    intro: "Harrisburg sits northeast of Charlotte, and while it's a longer trip from Mint Hill, we take on select projects here — usually when a Harrisburg homeowner reaches out with a well-defined job like a bathroom remodel, a flooring replacement, or a batch of drywall repairs.",
    local: [
      "A lot of Harrisburg's growth has happened in the last two decades, so most homes are in good structural shape but start needing cosmetic and functional updates — worn flooring, dated bathroom fixtures, and the occasional drywall crack from normal settling.",
      "We've handled drywall repair jobs in newer Harrisburg neighborhoods where minor settling cracks appeared near door frames and ceiling corners — a quick, clean fix that's more common than homeowners expect.",
      "If you're in Harrisburg and have a project in mind, reach out with details up front; because it's a bit further from our home base, having a clear scope helps us schedule the trip efficiently and keep your price fair."
    ],
    services: ["Drywall installation, repair, and finishing", "Flooring including LVP installation", "Bathroom remodeling and repair", "Kitchen remodeling and repair", "General handyman and small repair jobs"],
    keyword: "Harrisburg NC handyman"
  }
];

// Services — each needs 500+ words of unique content
const SERVICES = [
  {
    slug: "bathroom-remodeling",
    name: "Bathroom Remodeling & Repair",
    title: "Bathroom Remodeling Mint Hill NC | Mike Cruz Enterprise",
    metaDescription: "Bathroom remodel in Mint Hill, Charlotte & Matthews NC. Vanities, tile, tubs, showers & repairs done right at a fair price. Get a free quote today.",
    h1: "Bathroom Remodeling and Repair",
    teaser: "From a leaky faucet to a full gut renovation, we handle bathrooms of every size and budget.",
    heroKeyword: "bathroom remodel Mint Hill",
    body: [
      { h2: "Bathroom Remodeling Done Right", p: [
        "Your bathroom gets used every single day, so when something's off — a vanity that's seen better days, tile that's cracking, or a shower that just doesn't work for your family anymore — it wears on you fast. Mike Cruz Enterprise handles bathroom remodeling and repair throughout Mint Hill, Charlotte, Matthews, and Waxhaw, from small fixes to complete renovations.",
        "We've worked on everything from powder rooms that just need a fresh vanity and lighting update to full master bathroom remodels with new tile showers, soaking tubs, and custom storage. Whatever scale you're working with, we start with a clear conversation about what you want the space to do for you, then build a plan around your budget."
      ]},
      { h2: "What a Bathroom Remodel Can Include", p: [
        "Every project is different, but common bathroom remodel work includes: vanity and countertop replacement, tub-to-shower conversions, tile work for showers and floors, toilet replacement, updated plumbing fixtures, exhaust fan upgrades, lighting improvements, and waterproofing repairs behind walls where leaks have caused damage.",
        "We also handle smaller bathroom repair jobs that don't need a full remodel — a running toilet, a leaking shower valve, grout that needs re-sealing, or a vanity that's starting to warp from moisture. Not every bathroom problem needs a demo crew, and we'll tell you honestly when a repair is the smarter move."
      ]},
      { h2: "Common Bathroom Problems We Fix", p: [
        "Homes in the Charlotte area run into a familiar set of bathroom issues: aging grout and caulk that lets water sneak behind tile, builder-grade fixtures that fail early, ventilation that's too weak to clear humidity (which leads to mold around the ceiling and tile joints), and subfloor damage from long-term slow leaks under toilets or tubs.",
        "If you've noticed soft spots in the floor, a persistent musty smell, or tile that's separating from the wall, those are signs worth addressing sooner rather than later — what starts as a simple grout fix can turn into subfloor replacement if water keeps getting in."
      ]},
      { h2: "Our Process", p: [
        "We start with a walkthrough and an honest assessment — what needs replacing, what can be repaired, and what your options look like at different price points. From there we give you a clear quote, schedule the work around your availability, and keep you updated throughout. We protect the rest of your home during demo and cleanup thoroughly when the job's done.",
        "For larger remodels, we sequence the work so your bathroom is out of commission for as little time as possible, and we communicate honestly if anything unexpected turns up once we open up a wall or floor."
      ]},
      { h2: "Get a Free Quote on Your Bathroom Project", p: [
        "Whether you need a single fixture replaced or a full bathroom remodel in Mint Hill, Charlotte, or Matthews, reach out for a free, no-pressure quote. Tell us what's bothering you about your current bathroom and what you'd like it to become, and we'll help you figure out the right scope and a fair price."
      ]}
    ],
    serviceType: "Bathroom Remodeling"
  },
  {
    slug: "kitchen-remodeling",
    name: "Kitchen Remodeling & Repair",
    title: "Kitchen Remodel Charlotte NC | Mike Cruz Enterprise",
    metaDescription: "Kitchen remodel Charlotte NC & Mint Hill area. Cabinets, counters, flooring, repairs. Fair, affordable pricing with dependable craftsmanship.",
    h1: "Kitchen Remodeling and Repair",
    teaser: "The kitchen is the heart of the home — we help make it work better and look better, at a price that makes sense.",
    heroKeyword: "kitchen remodel Charlotte NC",
    body: [
      { h2: "Kitchen Remodeling That Fits Your Life", p: [
        "A kitchen remodel is one of the biggest investments you can make in your home, and it's also one of the most used rooms in the house. Mike Cruz Enterprise approaches every kitchen remodel in Charlotte, Mint Hill, and the surrounding area with the same question: how will this space actually work for the people who use it every day?",
        "We handle everything from cabinet refacing and countertop replacement to full layout changes that open up a cramped kitchen. If you're not sure whether you need a full remodel or just a few targeted upgrades, we'll walk through your space with you and give an honest recommendation."
      ]},
      { h2: "What We Cover in a Kitchen Project", p: [
        "Typical kitchen remodeling and repair work includes cabinet installation and repair, countertop replacement (laminate, butcher block, and other materials), backsplash tile, sink and faucet replacement, flooring (including LVP, which holds up well to kitchen spills and foot traffic), lighting upgrades, and small electrical and plumbing adjustments that come with moving fixtures.",
        "We also fix the smaller things that make a kitchen frustrating day to day: cabinet doors that won't close, drawers off their tracks, a faucet that's started leaking, or outlets that have stopped working. These repairs are often quick, and fixing them now prevents bigger problems later."
      ]},
      { h2: "Common Kitchen Problems in Older and Newer Homes", p: [
        "In older homes throughout Charlotte and Matthews, we often find outdated cabinet boxes that are structurally fine but worn-looking, along with countertops and flooring that have simply reached the end of their lifespan. In newer homes, we more often see builder-grade finishes that start showing wear faster than expected — laminate counters that chip, cabinet hardware that loosens, and flooring that wasn't installed quite right the first time.",
        "Water damage under sinks is another common issue — a slow drip under a kitchen sink can quietly damage cabinet bottoms and subflooring for months before anyone notices. If your under-sink cabinet feels soft or discolored, it's worth having that checked."
      ]},
      { h2: "How We Work", p: [
        "We give you a clear, itemized quote before any work starts, so there are no surprises. For larger remodels, we sequence demo and installation to minimize how long your kitchen is out of use, and we keep the work area clean throughout. If we find something unexpected once cabinets or flooring come out — old water damage, outdated wiring — we'll tell you right away and talk through options before moving forward."
      ]},
      { h2: "Request a Free Kitchen Remodel Quote", p: [
        "Ready to update your kitchen or fix a problem that's been bothering you? Get in touch for a free quote. Tell us what's not working about your current kitchen, and we'll help you figure out the smartest way to fix it within your budget."
      ]}
    ],
    serviceType: "Kitchen Remodeling"
  },
  {
    slug: "flooring-lvp",
    name: "Flooring & LVP Installation",
    title: "LVP Flooring Installation Charlotte NC | Mike Cruz Enterprise",
    metaDescription: "LVP flooring installation in Charlotte, Mint Hill & Matthews NC. Durable, affordable luxury vinyl plank flooring installed cleanly and correctly.",
    h1: "Flooring Installation, Including LVP",
    teaser: "Durable, good-looking floors that hold up to real life — installed cleanly and correctly the first time.",
    heroKeyword: "LVP flooring installation Charlotte",
    body: [
      { h2: "Flooring That Holds Up", p: [
        "Flooring takes more daily abuse than almost anything else in your home — foot traffic, pets, spills, furniture, kids. Mike Cruz Enterprise installs flooring throughout Mint Hill, Charlotte, and Matthews with a focus on getting the prep work right, because that's what determines whether a floor lasts five years or twenty.",
        "Luxury vinyl plank (LVP) has become one of the most requested flooring options we install, and for good reason — it's water-resistant, scratch-resistant, looks like real wood, and holds up well in kitchens, bathrooms, and high-traffic living areas where hardwood or carpet would struggle."
      ]},
      { h2: "LVP Flooring Installation", p: [
        "LVP flooring installation starts with proper subfloor prep — checking for level, moisture issues, and any soft spots that need addressing before new flooring goes down. Skipping this step is the most common reason LVP floors fail early, with gaps opening up or planks shifting underfoot. We don't skip it.",
        "From there, we install click-lock or glue-down LVP depending on the room and subfloor type, trim it cleanly around cabinets and doorways, and finish with matching transitions and baseboards so the whole room looks intentional, not patched together."
      ]},
      { h2: "Other Flooring We Install and Repair", p: [
        "Beyond LVP, we handle laminate flooring, tile flooring in bathrooms and entryways, and general flooring repair — replacing damaged sections, fixing squeaky spots, and addressing subfloor problems that are causing flooring issues above. If you have hardwood that needs minor repair rather than full replacement, we can often patch and blend it rather than tearing out the whole room."
      ]},
      { h2: "Common Flooring Problems We See", p: [
        "Carpet that's worn thin in walkways, laminate that's swelling near kitchens or bathrooms from moisture exposure, tile grout that's cracking and letting water through, and subfloors with squeaks or soft spots from age or past water damage are the most common calls we get. Many of these issues point to a moisture source that needs to be addressed before new flooring goes in, and we'll flag that for you rather than installing over a problem."
      ]},
      { h2: "Get a Free Flooring Quote", p: [
        "Thinking about switching worn carpet or dated flooring to LVP, or need a flooring repair? Reach out for a free quote. Let us know the rooms involved and roughly how much square footage you're working with, and we'll get you a fair, honest price."
      ]}
    ],
    serviceType: "Flooring Installation"
  },
  {
    slug: "drywall",
    name: "Drywall Installation & Repair",
    title: "Drywall Repair Matthews NC | Mike Cruz Enterprise",
    metaDescription: "Drywall installation, repair & finishing in Matthews, Mint Hill & Charlotte NC. Clean patches, matched texture, and reliable scheduling.",
    h1: "Drywall Installation, Repair, and Finishing",
    teaser: "Clean patches, matched texture, and repairs that disappear instead of standing out.",
    heroKeyword: "drywall repair Matthews NC",
    body: [
      { h2: "Drywall Work That Blends In", p: [
        "Bad drywall repair is easy to spot — mismatched texture, visible seams, a patch that's slightly the wrong shade once painted. Good drywall repair should be invisible. Mike Cruz Enterprise handles drywall installation, repair, and finishing throughout Matthews, Mint Hill, and Charlotte with an eye toward matching existing texture so repairs blend seamlessly into the wall or ceiling around them.",
        "Whether you're dealing with a single doorknob-sized hole or finishing out an entire room after a renovation, we bring the same care to matching texture, feathering edges, and prepping the surface for paint."
      ]},
      { h2: "What We Handle", p: [
        "Our drywall work covers hole and crack repair, water-damage patching (after we confirm the leak causing it is addressed), new drywall installation in additions or renovated rooms, ceiling repair, texture matching (smooth, orange peel, popcorn removal and re-texture), and finish work including taping, mudding, sanding, and prep for paint.",
        "We also handle the drywall side of larger remodeling projects — if you're opening up a wall for a kitchen or bathroom remodel, we patch and finish the surrounding areas so the whole room looks cohesive once the project wraps up."
      ]},
      { h2: "Common Drywall Problems in This Area", p: [
        "Clay-heavy soil throughout the Charlotte area means houses settle a bit over the years, and that often shows up as cracks near door frames, window corners, and ceiling joints — usually cosmetic, not structural, but worth patching before they grow. We also see a lot of water-damage patching after roof leaks, plumbing leaks, or HVAC condensation issues, and nail pops in newer-construction homes where drywall was hung quickly during the building rush.",
        "If a crack keeps reopening in the same spot after being patched, that can be a sign of ongoing movement worth a closer look, and we'll tell you honestly if that's what we're seeing rather than just patching over it again."
      ]},
      { h2: "Our Approach", p: [
        "We assess the cause before we patch — there's no point fixing a ceiling stain if the roof leak behind it isn't resolved. Once we know what we're dealing with, we repair the drywall, match the surrounding texture as closely as possible, and leave the surface paint-ready. For larger jobs, we keep dust containment in mind so the rest of your home stays clean."
      ]},
      { h2: "Request a Drywall Repair Quote", p: [
        "Got a crack, hole, or water stain that needs attention? Reach out for a free quote, and let us know roughly how large the area is and what caused it if you know. We'll get you scheduled quickly."
      ]}
    ],
    serviceType: "Drywall Repair"
  },
  {
    slug: "handyman-repairs",
    name: "General Handyman & Small Repairs",
    title: "Affordable Handyman Near Me | Mint Hill NC | Mike Cruz Enterprise",
    metaDescription: "Affordable handyman near Mint Hill, Charlotte & Matthews NC for small repairs, punch lists, and honey-do projects. Fast scheduling, fair pricing.",
    h1: "General Handyman and Small Repair Jobs",
    teaser: "The small stuff adds up — let us knock out your repair list in one visit.",
    heroKeyword: "affordable handyman near me",
    body: [
      { h2: "No Job Too Small", p: [
        "Every home collects a running list of small repairs — a door that sticks, a faucet that drips, a fence board that's come loose, a ceiling fan that wobbles. These jobs rarely feel urgent on their own, but they pile up fast, and finding someone reliable to handle them all in one visit can be harder than the repairs themselves. That's exactly where Mike Cruz Enterprise comes in for homeowners across Mint Hill, Charlotte, Matthews, and Waxhaw.",
        "We treat a five-item punch list with the same professionalism as a bigger remodel — show up on time, do the work right, and charge a fair price for what was actually done."
      ]},
      { h2: "Typical Handyman Jobs We Handle", p: [
        "Common small repair requests include: door and lock adjustments, leaky faucet and toilet repair, caulking and weatherproofing, drywall patching, ceiling fan and light fixture installation, furniture assembly, shelving and TV mounting, minor electrical fixture swaps, gutter and trim repair, fence and deck board replacement, and general punch-list work after a move-in or inspection.",
        "If you're not sure whether something counts as a handyman job or needs a specialist, just describe it to us — we'll tell you honestly whether it's something we handle or something better suited to another trade."
      ]},
      { h2: "Why Small Jobs Get Put Off — and Why They Shouldn't", p: [
        "A lot of homeowners delay small repairs because finding someone to come out for a single minor fix feels like more trouble than it's worth. The problem is that small issues tend to get worse: a slightly loose deck board becomes a tripping hazard, a small leak under a sink becomes cabinet damage, a sticking door becomes a broken latch. Handling these early is almost always cheaper than waiting.",
        "We're happy to bundle several small jobs into one visit, which is usually the most efficient way to handle a growing to-do list — one trip, one clear invoice, several things crossed off."
      ]},
      { h2: "How Scheduling Works", p: [
        "Describe your list of repairs when you reach out, and we'll give you a fair estimate and a realistic timeframe. For straightforward punch-list work, we can often schedule within a few days, and most small-job visits are completed same-day."
      ]},
      { h2: "Get Your Repair List Handled", p: [
        "Whether it's one nagging repair or a full honey-do list, reach out for a free quote. We respond quickly and we're easy to work with — no pressure, no upselling, just honest work at a fair price."
      ]}
    ],
    serviceType: "General Handyman Services"
  },
  {
    slug: "remodeling-renovations",
    name: "Larger Remodeling & Renovation Projects",
    title: "Home Remodeling & Renovation | Mint Hill & Charlotte NC | Mike Cruz Enterprise",
    metaDescription: "Full home remodeling and renovation projects in Mint Hill, Charlotte & Matthews NC. Clear planning, fair pricing, and quality craftsmanship.",
    h1: "Larger Remodeling and Renovation Projects",
    teaser: "When the project goes beyond a weekend fix, we plan it right and see it through.",
    heroKeyword: "home remodeling Mint Hill NC",
    body: [
      { h2: "Remodeling Projects, Planned and Executed Well", p: [
        "Some projects are bigger than a single room — a basement finish, a multi-room flooring replacement, an addition, or a combination of bathroom, kitchen, and drywall work happening at once. Mike Cruz Enterprise takes on larger remodeling and renovation projects throughout Mint Hill, Charlotte, Matthews, and Waxhaw, bringing the same hands-on approach to a multi-week project as we would to a single afternoon repair.",
        "What sets a larger remodel apart is planning: sequencing trades correctly, ordering materials with enough lead time, and keeping you informed at every stage so there are no surprises about cost or timeline."
      ]},
      { h2: "Types of Larger Projects We Take On", p: [
        "This category covers work like whole-room renovations combining flooring, drywall, and fixtures; basement finishing; multi-room flooring replacement; combined kitchen and bathroom remodels; home additions and conversions; and general renovation work tied to preparing a home for sale or settling into a newly purchased one.",
        "If your project spans multiple trades or rooms, we coordinate the whole thing so you're dealing with one point of contact instead of juggling separate contractors for each piece."
      ]},
      { h2: "How We Approach Bigger Projects", p: [
        "We start with a detailed walkthrough and a written scope of work, broken down so you can see exactly what's included and what it costs. For projects that involve multiple phases, we sequence the work logically — structural and rough-in work first, finishes last — and communicate clearly about timeline, especially if anything changes once work is underway.",
        "Budget clarity matters most on larger jobs, so we flag potential cost variables up front (like unknown subfloor conditions or outdated wiring that might need attention) rather than letting them become a surprise mid-project."
      ]},
      { h2: "What Homeowners in This Area Ask For Most", p: [
        "Across Mint Hill, Charlotte, and Matthews, the most common larger projects we see are basement and bonus room finishing (often becoming home offices or guest suites), combined kitchen-and-flooring updates in homes purchased as fixer-uppers, and full bathroom-plus-adjacent-room renovations where water damage has spread further than a single space."
      ]},
      { h2: "Start Planning Your Renovation", p: [
        "If you're considering a bigger renovation, reach out with as much detail as you can about what you're envisioning and we'll schedule a walkthrough. We'll give you a clear, honest scope and price before any work begins."
      ]}
    ],
    serviceType: "Home Renovation"
  },
  {
    slug: "home-improvement",
    name: "Other Home Repair & Improvement",
    title: "Home Repair & Improvement Services | Mint Hill NC | Mike Cruz Enterprise",
    metaDescription: "General home repair and improvement services in Mint Hill, Charlotte & Matthews NC. Don't see your project listed? Ask — we probably handle it.",
    h1: "Other Home Repair and Improvement Work",
    teaser: "Don't see your project above? Ask us — chances are we can help.",
    heroKeyword: "home repair Mint Hill NC",
    body: [
      { h2: "If It's Not Listed, Just Ask", p: [
        "Home repair rarely sorts itself neatly into categories. Maybe your project touches a little bit of drywall, a little bit of flooring, and a fixture that needs replacing, all in the same afternoon. Mike Cruz Enterprise handles a wide range of home repair and improvement work across Mint Hill, Charlotte, Matthews, and Waxhaw beyond the specific services listed on our site — and if you're not sure whether we cover something, the easiest move is to just ask.",
        "We'd rather have a quick conversation about your project than have you assume it's out of scope and go without getting it fixed."
      ]},
      { h2: "Examples of Work That Falls Here", p: [
        "This catch-all category has included things like: exterior trim and siding repair, deck and porch repairs, interior painting touch-ups tied to other repair work, window and door weatherstripping, minor carpentry and custom shelving, garage organization builds, attic and crawlspace access repairs, and general pre-sale or move-in repair punch lists that combine several small trades.",
        "We've also helped homeowners figure out the right order of operations when they're tackling several projects at once — which repairs should happen first, and which can wait."
      ]},
      { h2: "Why We Keep This Category Open", p: [
        "A lot of handyman businesses post a rigid service list and turn away anything that doesn't fit neatly into it. We'd rather hear about your actual project and give you an honest answer — yes, we can handle that; no, that one needs a specialist, but here's generally what to look for in one. Either way, you're not left guessing.",
        "This flexibility is especially useful for homeowners juggling a mix of smaller issues that don't individually justify calling a specialized contractor, but together make for a solid, efficient day of work."
      ]},
      { h2: "Describe Your Project", p: [
        "Not sure where your project fits? Send us a quick description — what's going on, roughly where in the house, and any photos if you have them — and we'll let you know honestly whether it's something we handle and give you a fair quote."
      ]}
    ],
    serviceType: "Home Repair and Improvement"
  }
];

module.exports = { SITE, AREAS, SERVICES };
