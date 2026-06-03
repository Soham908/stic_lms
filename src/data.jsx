/* ============================================================
   SeaScholar LMS — mock data layer
   All content is hardcoded, realistic cruise-sales training.
   ============================================================ */

export const AGENT = {
  name: "Priya Sharma",
  firstName: "Priya",
  role: "Travel Consultant",
  agency: "Azure Voyages",
  email: "priya.sharma@azurevoyages.com",
  phone: "+91 98100 55182",
  initials: "PS",
  streak: 7,
  xp: 2480,
  level: 6,
  nextLevelXp: 3000,
  rank: "Cruise Specialist · Tier 2",
  joined: "March 2025",
  location: "Gurgaon, India",
};

/* ---- Curated imagery (real photos, with graceful gradient fallback) ----
   Keys map to themes; swap a single URL here to update everywhere. */
const IMG_BASE = "https://images.unsplash.com/";
const IMG_Q = "?auto=format&fit=crop&w=1280&q=80";
export const IMG = {
  shipOcean:   IMG_BASE + "photo-1548574505-5e239809ee19" + IMG_Q,
  shipAerial:  IMG_BASE + "photo-1559599746-8823b38544c6" + IMG_Q,
  shipPool:    IMG_BASE + "photo-1599640842225-85d111c60e6b" + IMG_Q,
  shipNight:   IMG_BASE + "photo-1605281317010-fe5ffe798166" + IMG_Q,
  alaska:      IMG_BASE + "photo-1531366936337-7c912a4589a7" + IMG_Q,
  fjord:       IMG_BASE + "photo-1601581875309-fafbf2d3ed3a" + IMG_Q,
  santorini:   IMG_BASE + "photo-1570077188670-e3a8d69ac5ff" + IMG_Q,
  greek:       IMG_BASE + "photo-1613395877344-13d4a8e0d49e" + IMG_Q,
  caribbean:   IMG_BASE + "photo-1507525428034-b723cf961d3e" + IMG_Q,
  tropical:    IMG_BASE + "photo-1506929562872-bb421503ef21" + IMG_Q,
  river:       IMG_BASE + "photo-1467269204594-9661b134dd2b" + IMG_Q,
  rhine:       IMG_BASE + "photo-1467269204594-9661b134dd2b" + IMG_Q,
  antarctica:  IMG_BASE + "photo-1551986782-d0169b3f8fa7" + IMG_Q,
  bali:        IMG_BASE + "photo-1537953773345-d172ccf13cf1" + IMG_Q,
  baliRice:    IMG_BASE + "photo-1518548419970-58e3b4079ab2" + IMG_Q,
  family:      IMG_BASE + "photo-1602002418082-a4443e081dd1" + IMG_Q,
  luxury:      IMG_BASE + "photo-1571896349842-33c89424de2d" + IMG_Q,
  cabin:       IMG_BASE + "photo-1582719508461-905c673771fd" + IMG_Q,
  venice:      IMG_BASE + "photo-1514890547357-a9ee288728e0" + IMG_Q,
  dubai:       IMG_BASE + "photo-1512453979798-5ea266f8880c" + IMG_Q,
  excursion:   IMG_BASE + "photo-1530789253388-582c481c54b0" + IMG_Q,
  couple:      IMG_BASE + "photo-1518621736915-f3b1c41bfd00" + IMG_Q,
  beachKids:   IMG_BASE + "photo-1533105079780-92b9be482077" + IMG_Q,
  solo:        IMG_BASE + "photo-1488646953014-85cb44e25828" + IMG_Q,
  classroom:   IMG_BASE + "photo-1454165804606-c3d57bc86b40" + IMG_Q,
  objection:   IMG_BASE + "photo-1521791136064-7986c2920216" + IMG_Q,
  dining:      IMG_BASE + "photo-1414235077428-338989a2e8c0" + IMG_Q,
};

/* ---- Reading slide content (used by the centerpiece course) ---- */
const READING_SELLING = [
  {
    kicker: "Lesson 2 · Reading",
    heading: "Why cruises sell themselves — once you frame them right",
    body: [
      "A cruise is the rare travel product that bundles transport, accommodation, dining, and entertainment into a single, pre-priced package. For a client, that means fewer decisions and a predictable budget. For you, it means a higher-value booking with more attachment opportunities than almost any other leisure product.",
      "The agents who consistently outperform don't lead with the ship. They lead with the transformation: the multi-generational family who reconnects over dinner every night, the couple who wakes up in a new country without unpacking twice. Sell the week, not the vessel.",
    ],
    callout: {
      label: "Key principle",
      text: "Anchor on value-per-day. A 7-night Mediterranean cruise at $1,400 is ~$200/day covering lodging, four meals, and entertainment — reframing price as daily value neutralises most sticker shock.",
    },
  },
  {
    kicker: "Lesson 2 · Reading",
    heading: "The three buying signals that matter",
    body: [
      "Most clients telegraph readiness long before they say 'book it'. Learn to hear three signals and you'll shorten every sales cycle.",
    ],
    list: [
      { t: "Specificity of dates", d: "When a client moves from 'sometime next year' to 'the week of our anniversary', they've already decided to go — your job is now matching, not convincing." },
      { t: "Cabin curiosity", d: "Questions about balconies, suites, or deck location signal they're picturing themselves onboard. Lean in with experiential detail, not deck plans." },
      { t: "Who's coming", d: "The moment they name travelling companions, you can sell the social experience — connecting rooms, dining times, shared excursions." },
    ],
  },
  {
    kicker: "Lesson 2 · Reading",
    heading: "Positioning the first conversation",
    body: [
      "Your opening discovery call sets the ceiling for the entire booking. Resist the urge to quote. Instead, qualify on four dimensions — pace, climate, companions, and ceiling — and you'll recommend with authority rather than guess.",
      "Clients rarely object to a recommendation that clearly reflects what they just told you. The objection appears when you've skipped discovery and led with a number.",
    ],
    callout: {
      label: "Try this script",
      text: "\"Before I pull options — when you picture this trip, are you after a relaxed week mostly at sea, or a port-packed itinerary with something new every morning?\"",
    },
  },
];

/* ---- Quiz for the centerpiece course ---- */
const QUIZ_SELLING = {
  passThreshold: 70,
  questions: [
    {
      q: "A client says a 7-night cruise feels expensive at $1,400 per person. What's the strongest reframe?",
      options: [
        "Offer them a shorter 3-night sailing instead",
        "Break it into a per-day value covering lodging, meals, and entertainment",
        "Tell them prices only go up, so they should book now",
        "Suggest an inside cabin to lower the headline price",
      ],
      correct: 1,
      explain: "Reframing price as value-per-day (~$200/day all-in) neutralises sticker shock without discounting or downgrading the experience.",
    },
    {
      q: "Which of these is the clearest 'ready to buy' signal during a discovery call?",
      options: [
        "The client asks what the weather is usually like",
        "The client mentions they've cruised before",
        "The client shifts from a vague timeframe to a specific week",
        "The client asks whether you offer payment plans",
      ],
      correct: 2,
      explain: "Moving from 'sometime' to a specific date means the decision to travel is made — your role becomes matching the right sailing, not convincing.",
    },
    {
      q: "A balcony stateroom is typically the best recommendation for which client?",
      options: [
        "A budget-first solo traveller spending little time in the cabin",
        "A couple on a scenic itinerary who value private outdoor space",
        "A group of students prioritising the lowest possible fare",
        "A client who gets seasick and wants to be near the ship's centre",
      ],
      correct: 1,
      explain: "Balconies command a premium that's easiest to justify on scenic sailings (fjords, Alaska, Mediterranean) where the view is part of the product.",
    },
    {
      q: "Commission on cruises is most often calculated on which amount?",
      options: [
        "The total booking including taxes and port fees",
        "The cruise fare only, excluding taxes, fees, and gratuities",
        "A flat fee per cabin regardless of fare",
        "Only the onboard spend after sailing",
      ],
      correct: 1,
      explain: "Standard commission is paid on the commissionable cruise fare — taxes, port fees, and gratuities are typically non-commissionable.",
    },
    {
      q: "A client objects: 'I don't want to be stuck on a ship with nothing to do.' Best response?",
      options: [
        "Reassure them most people just relax by the pool",
        "Acknowledge it, then map sea-day amenities and port days to their interests",
        "Suggest they try a land-based resort instead",
        "Explain that ships are very large so it won't feel crowded",
      ],
      correct: 1,
      explain: "Acknowledge-then-reframe: connect specific onboard programming and port experiences to what the client already told you they enjoy.",
    },
    {
      q: "Which itinerary best suits first-time cruisers who are nervous about the format?",
      options: [
        "A 14-night transatlantic crossing with many sea days",
        "A 3–4 night sailing with short distances between familiar ports",
        "A world cruise to maximise value-per-day",
        "An expedition sailing to a remote region",
      ],
      correct: 1,
      explain: "A short, port-rich sampler lowers commitment and proves the format. It's the classic 'land them, then upsell next time' play.",
    },
    {
      q: "What's the most effective moment to introduce travel protection (insurance)?",
      options: [
        "Only if the client brings it up first",
        "After final payment, as an afterthought",
        "Alongside the recommendation, framed as protecting their investment",
        "Never — it complicates the sale",
      ],
      correct: 2,
      explain: "Position protection as part of the recommendation, tied to the value of the trip. It increases attach rate and protects the client and your booking.",
    },
    {
      q: "A multi-generational family of eight is booking together. What's the smartest first move?",
      options: [
        "Book eight separate cabins to keep it simple",
        "Recommend connecting staterooms and a shared early dining time",
        "Put everyone in one large suite to save money",
        "Tell them cruises aren't ideal for big groups",
      ],
      correct: 1,
      explain: "Connecting cabins plus a coordinated dining time sells the social experience — the exact reason families choose cruising.",
    },
  ],
};

/* ---- Courses ---- */
export const COURSES = [
  {
    id: "selling-cruises",
    title: "Introduction to Selling Cruises",
    subtitle: "The foundations every cruise consultant needs",
    description:
      "Master the core sales mindset for cruise travel — from framing value to reading buying signals and guiding the first conversation with confidence.",
    level: "Beginner",
    duration: "1h 10m",
    moduleCount: 4,
    hue: 196,
    img: "shipOcean",
    topic: "Sales",
    progress: 25,
    enrolled: true,
    featured: true,
    rating: 4.9,
    learners: 1248,
    outcomes: [
      "Frame cruise pricing as compelling value-per-day",
      "Identify the three buying signals in any discovery call",
      "Match a sailing to a client's pace, climate, and companions",
      "Open the first conversation without leading on price",
    ],
    modules: [
      {
        id: "m1",
        type: "video",
        title: "The cruise opportunity for agents",
        duration: "8 min",
        status: "completed",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        summary:
          "Why cruise bookings carry higher value and attachment than almost any other leisure product — and how to position yourself as the specialist clients return to.",
      },
      {
        id: "m2",
        type: "reading",
        title: "Framing value & reading buying signals",
        duration: "12 min",
        status: "available",
        slides: READING_SELLING,
      },
      {
        id: "m3",
        type: "video",
        title: "Leading the discovery conversation",
        duration: "10 min",
        status: "available",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        summary:
          "A walkthrough of the four-dimension qualification model — pace, climate, companions, and ceiling — with live call examples.",
      },
      {
        id: "m4",
        type: "quiz",
        title: "Knowledge check: Selling foundations",
        duration: "8 min",
        status: "available",
        quiz: QUIZ_SELLING,
      },
    ],
  },
  {
    id: "cabin-categories",
    title: "Understanding Cruise Cabin Categories",
    subtitle: "From inside staterooms to owner's suites",
    description:
      "Know every cabin tier cold — what each offers, who it suits, and how to upsell the right category without overselling.",
    level: "Beginner",
    duration: "55 min",
    moduleCount: 4,
    hue: 178,
    img: "cabin",
    topic: "Product",
    progress: 0,
    enrolled: true,
    rating: 4.8,
    learners: 982,
    outcomes: [
      "Distinguish inside, oceanview, balcony, and suite tiers",
      "Match cabin categories to client type and itinerary",
      "Explain deck location trade-offs with confidence",
      "Upsell balconies on scenic sailings naturally",
    ],
    modules: [
      { id: "m1", type: "video", title: "The cabin category ladder", duration: "9 min", status: "available", videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4", summary: "A tour of every stateroom tier and what genuinely changes as clients move up." },
      { id: "m2", type: "reading", title: "Deck location & motion comfort", duration: "10 min", status: "available", slides: READING_SELLING },
      { id: "m3", type: "reading", title: "Matching cabins to client types", duration: "12 min", status: "available", slides: READING_SELLING },
      { id: "m4", type: "quiz", title: "Knowledge check: Cabin categories", duration: "8 min", status: "available", quiz: QUIZ_SELLING },
    ],
  },
  {
    id: "objections",
    title: "Handling Client Objections",
    subtitle: "Turn hesitation into confident bookings",
    description:
      "A practical playbook for the objections you hear every week — price, time at sea, seasickness, and 'let me think about it'.",
    level: "Intermediate",
    duration: "1h 05m",
    moduleCount: 5,
    hue: 210,
    img: "objection",
    topic: "Sales",
    progress: 60,
    enrolled: true,
    rating: 4.9,
    learners: 1431,
    outcomes: [
      "Apply the acknowledge–reframe–guide objection model",
      "Neutralise price objections without discounting",
      "Address seasickness and 'stuck at sea' worries",
      "Create urgency honestly around fare and cabin availability",
    ],
    modules: [
      { id: "m1", type: "video", title: "The psychology of objections", duration: "11 min", status: "completed", videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4", summary: "Why objections are buying signals in disguise." },
      { id: "m2", type: "reading", title: "The acknowledge–reframe–guide model", duration: "12 min", status: "completed", slides: READING_SELLING },
      { id: "m3", type: "reading", title: "Price & value objections", duration: "13 min", status: "completed", slides: READING_SELLING },
      { id: "m4", type: "video", title: "Live objection handling", duration: "14 min", status: "available", videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4", summary: "Recorded role-plays of the toughest objections." },
      { id: "m5", type: "quiz", title: "Knowledge check: Objections", duration: "10 min", status: "available", quiz: QUIZ_SELLING },
    ],
  },
  {
    id: "cruise-lines",
    title: "Matching Cruise Lines to Customer Types",
    subtitle: "The right line for every client",
    description:
      "Build an instinct for which cruise line fits which client — from family megaships to refined small-ship luxury.",
    level: "Intermediate",
    duration: "1h 20m",
    moduleCount: 5,
    hue: 188,
    img: "shipAerial",
    topic: "Product",
    progress: 0,
    enrolled: false,
    rating: 4.7,
    learners: 745,
    outcomes: [
      "Profile the major cruise line brand personalities",
      "Match lines to budget, age, and travel style",
      "Avoid the classic line-mismatch booking",
      "Position premium and luxury lines with confidence",
    ],
    modules: [
      { id: "m1", type: "video", title: "The cruise line landscape", duration: "12 min", status: "available", videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4", summary: "Mainstream, premium, luxury, and expedition — who plays where." },
      { id: "m2", type: "reading", title: "Brand personalities at a glance", duration: "14 min", status: "available", slides: READING_SELLING },
      { id: "m3", type: "reading", title: "Family vs. adults-only fit", duration: "12 min", status: "available", slides: READING_SELLING },
      { id: "m4", type: "video", title: "Premium & luxury positioning", duration: "13 min", status: "available", videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4", summary: "Selling the small-ship luxury experience." },
      { id: "m5", type: "quiz", title: "Knowledge check: Line matching", duration: "9 min", status: "available", quiz: QUIZ_SELLING },
    ],
  },
  {
    id: "shore-excursions",
    title: "Mastering Shore Excursions",
    subtitle: "The most overlooked revenue stream",
    description:
      "Shore excursions delight clients and lift your booking value. Learn to recommend the right experiences for every port.",
    level: "Intermediate",
    duration: "1h 00m",
    moduleCount: 4,
    hue: 168,
    img: "excursion",
    topic: "Product",
    progress: 0,
    enrolled: false,
    rating: 4.8,
    learners: 690,
    outcomes: [
      "Recommend excursions matched to client interests",
      "Balance ship-sponsored vs. independent tours",
      "Explain tendering, timing, and accessibility",
      "Increase attach rate without overselling",
    ],
    modules: [
      { id: "m1", type: "video", title: "Why excursions matter", duration: "9 min", status: "available", videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4", summary: "The revenue and satisfaction case for excursions." },
      { id: "m2", type: "reading", title: "Reading the port", duration: "13 min", status: "available", slides: READING_SELLING },
      { id: "m3", type: "reading", title: "Ship vs. independent tours", duration: "11 min", status: "available", slides: READING_SELLING },
      { id: "m4", type: "quiz", title: "Knowledge check: Excursions", duration: "8 min", status: "available", quiz: QUIZ_SELLING },
    ],
  },
];

/* ---- Achievements (understated gamification) ---- */
export const ACHIEVEMENTS = [
  { id: "first-course", icon: "Compass", label: "First Voyage", desc: "Completed your first course", earned: true },
  { id: "streak-7", icon: "Flame", label: "7-Day Streak", desc: "Learned 7 days running", earned: true },
  { id: "quiz-ace", icon: "Target", label: "Perfect Score", desc: "Aced a knowledge check", earned: true },
  { id: "specialist", icon: "ShipWheel", label: "Cruise Specialist", desc: "Earned 3 certificates", earned: false },
];

/* ---- Admin: agents table ---- */
export const ADMIN_AGENTS = [
  { name: "Priya Sharma", email: "priya.sharma@azurevoyages.com", assigned: 5, progress: 72, score: 91, active: "2 hours ago", status: "On track" },
  { name: "Marcus Bennett", email: "marcus.b@azurevoyages.com", assigned: 5, progress: 100, score: 88, active: "Yesterday", status: "Completed" },
  { name: "Elena Rossi", email: "elena.rossi@azurevoyages.com", assigned: 4, progress: 45, score: 79, active: "3 days ago", status: "On track" },
  { name: "David Okafor", email: "david.o@azurevoyages.com", assigned: 5, progress: 20, score: 0, active: "1 week ago", status: "Behind" },
  { name: "Sophie Tran", email: "sophie.tran@azurevoyages.com", assigned: 3, progress: 88, score: 94, active: "5 hours ago", status: "On track" },
  { name: "James Whitfield", email: "james.w@azurevoyages.com", assigned: 5, progress: 64, score: 82, active: "Today", status: "On track" },
  { name: "Aisha Khan", email: "aisha.khan@azurevoyages.com", assigned: 4, progress: 100, score: 96, active: "2 days ago", status: "Completed" },
  { name: "Liam Murphy", email: "liam.murphy@azurevoyages.com", assigned: 3, progress: 33, score: 71, active: "4 days ago", status: "Behind" },
];

/* ---- Admin: analytics ---- */
export const ADMIN_STATS = {
  activeAgents: 42,
  activeDelta: "+6 this month",
  completionRate: 78,
  completionDelta: "+12% vs. last quarter",
  avgScore: 86,
  avgDelta: "+3 pts",
};

export const ENROLLMENT_TREND = [
  { m: "Jan", v: 18 }, { m: "Feb", v: 24 }, { m: "Mar", v: 31 },
  { m: "Apr", v: 29 }, { m: "May", v: 38 }, { m: "Jun", v: 47 },
];

export const COURSE_COMPLETION = [
  { name: "Selling Cruises", pct: 92 },
  { name: "Cabin Categories", pct: 81 },
  { name: "Handling Objections", pct: 74 },
  { name: "Line Matching", pct: 63 },
  { name: "Shore Excursions", pct: 58 },
];

/* ---- Creative Studio: starting templates ---- */
export const STUDIO_TEMPLATES = [
  { id: "med", title: "Mediterranean Yacht Voyage", line: "Windstar Cruises", price: "from $2,990", hue: 196, tag: "7 nights", img: "santorini" },
  { id: "alaska", title: "Alaska & Glacier Bay", line: "Holland America Line", price: "from $1,849", hue: 200, tag: "7 nights", img: "alaska" },
  { id: "rhine", title: "Romantic Rhine River", line: "A-ROSA River Cruises", price: "from $1,290", hue: 172, tag: "5 nights", img: "rhine" },
];

/* ---- Dashboard notifications carousel ---- */
export const NOTIFICATIONS = [
  { id: "n1", kind: "New course", tone: "teal", icon: "Sparkles", title: "New: Mastering Shore Excursions now available", body: "Shore excursions are the most overlooked revenue stream for cruise agents. Learn to recommend the right experiences for every port and client.", cta: "Start the course", img: "excursion" },
  { id: "n2", kind: "Commission update", tone: "gold", icon: "TrendingUp", title: "Royal Caribbean increased commission to 14%", body: "Royal Caribbean International has raised agent commissions to 14% for all new bookings this month. Update your pitch accordingly.", cta: "View packages", img: "caribbean" },
  { id: "n3", kind: "Deadline", tone: "warn", icon: "CalendarClock", title: "Complete your Cruise Cabin certification by June 30", body: "Your Cabin Categories certification expires soon. Complete the course and quiz before the deadline to keep your Tier 2 status.", cta: "Resume course", img: "cabin" },
  { id: "n4", kind: "Webinar", tone: "navy", icon: "Video", title: "MSC Cruises webinar — register now", body: "MSC's regional team is hosting a live product update and Q&A. New ships, new itineraries, new incentives — 45 minutes well spent.", cta: "View packages", img: "dubai" },
];

/* ---- Certified Cruise Specialist learning path ---- */
export const LEARNING_PATH = {
  title: "Certified Cruise Specialist",
  subtitle: "A guided three-course journey to your credential",
  steps: ["selling-cruises", "cabin-categories", "objections"],
};

/* ---- Cruise Packages — built on STIC's real represented lines ---- */
export const TRIP_TYPES = ["Family", "Luxury", "Adventure", "River", "Middle East"];
export const CRUISE_PACKAGES = [
  {
    id: "hal-alaska", line: "Holland America Line", ship: "ms Koningsdam", destination: "Alaska & Glacier Bay",
    region: "Alaska", duration: "7 nights", nights: 7, type: "Adventure", preferred: true, img: "alaska", hue: 200,
    priceFrom: 1849, priceTo: 4200, commission: 16, rating: 4.8,
    cabins: ["Interior", "Ocean-view", "Verandah", "Neptune Suite"],
    blurb: "Round-trip Seattle through the Inside Passage with a full day cruising Glacier Bay National Park.",
    ideal: "Active 45+ couples and multi-gen families chasing scenery and soft adventure.",
    points: [
      "Glacier Bay park rangers board the ship — a genuine wow your clients can't get on a land tour.",
      "Premium line: refined dining and enrichment, but approachable for first-time cruisers.",
      "Verandah cabins are an easy upsell here — the scenery IS the product.",
    ],
    ports: ["Seattle", "Juneau", "Glacier Bay", "Skagway", "Ketchikan", "Victoria"],
  },
  {
    id: "windstar-med", line: "Windstar Cruises", ship: "Wind Surf", destination: "Mediterranean Yacht Voyage",
    region: "Mediterranean", duration: "7 nights", nights: 7, type: "Luxury", preferred: true, img: "santorini", hue: 196,
    priceFrom: 2990, priceTo: 6800, commission: 18, rating: 4.9,
    cabins: ["Ocean-view Stateroom", "Balcony Suite", "Bridge Suite", "Owner's Suite"],
    blurb: "Small-ship sailing from Rome to Athens, calling at hidden harbours the megaships can't reach.",
    ideal: "Affluent couples who say they 'don't like cruises' — this changes their mind.",
    points: [
      "Only 342 guests — position it as a private yacht, not a cruise.",
      "Docks in small ports (Bonifacio, Hydra) bigger ships sail past.",
      "All-suite comfort with watersports platform off the stern — strong luxury hook.",
    ],
    ports: ["Rome", "Portofino", "Saint-Tropez", "Bonifacio", "Hydra", "Athens"],
  },
  {
    id: "arosa-rhine", line: "A-ROSA River Cruises", ship: "A-ROSA Sena", destination: "Romantic Rhine",
    region: "Europe Rivers", duration: "5 nights", nights: 5, type: "River", preferred: true, img: "rhine", hue: 172,
    priceFrom: 1290, priceTo: 2750, commission: 15, rating: 4.7,
    cabins: ["French Balcony", "Juliet Balcony", "Suite"],
    blurb: "Cologne to Strasbourg along the storied Rhine, past castles, vineyards and the Lorelei rock.",
    ideal: "First-time river cruisers and culture-led travellers who want unpacking once.",
    points: [
      "Premium all-inclusive: drinks and gratuities baked in — no awkward onboard upsell talk.",
      "Dock in the heart of each town — clients walk straight off into the old quarter.",
      "Calm water — the perfect answer to a seasickness objection.",
    ],
    ports: ["Cologne", "Koblenz", "Rüdesheim", "Speyer", "Strasbourg"],
  },
  {
    id: "variety-greece", line: "Variety Cruises", ship: "Galileo", destination: "Classical Greece & Cyclades",
    region: "Mediterranean", duration: "7 nights", nights: 7, type: "Adventure", preferred: false, img: "greek", hue: 192,
    priceFrom: 1690, priceTo: 3400, commission: 14, rating: 4.6,
    cabins: ["Lower Deck", "Main Deck", "Upper Deck Suite"],
    blurb: "A 49-guest mega-yacht weaving through the Cyclades — swim stops in coves no ferry reaches.",
    ideal: "Independent travellers and small friend-groups who hate crowds.",
    points: [
      "Swim platform and daily anchor stops in secluded bays — unique selling point.",
      "Currently 50% off select 2026 departures — lead with the partner offer.",
      "Intimate, unstructured feel suits experienced travellers, not first-timers.",
    ],
    ports: ["Athens", "Mykonos", "Paros", "Santorini", "Delos", "Hydra"],
  },
  {
    id: "disney-caribbean", line: "Disney Cruise Line", ship: "Disney Wish", destination: "Bahamas & Castaway Cay",
    region: "Caribbean", duration: "4 nights", nights: 4, type: "Family", preferred: false, img: "caribbean", hue: 188,
    priceFrom: 1490, priceTo: 5200, commission: 12, rating: 4.9,
    cabins: ["Inside", "Ocean-view", "Verandah", "Concierge Suite"],
    blurb: "Short, high-impact sailing from Port Canaveral with a day at Disney's private island.",
    ideal: "First-time family cruisers with kids 4–12 — the easiest family 'yes' on the board.",
    points: [
      "Castaway Cay private island is the closer — show the photo and the kids decide.",
      "Rotational dining and kids' clubs sell the 'parents get a break' story.",
      "Short itinerary = low commitment for nervous first-timers, high satisfaction.",
    ],
    ports: ["Port Canaveral", "Nassau", "Castaway Cay"],
  },
  {
    id: "ponant-antarctica", line: "Ponant", ship: "Le Commandant Charcot", destination: "Antarctica Expedition",
    region: "Polar", duration: "11 nights", nights: 11, type: "Luxury", preferred: true, img: "antarctica", hue: 205,
    priceFrom: 11900, priceTo: 38000, commission: 20, rating: 5.0,
    cabins: ["Prestige Stateroom", "Deluxe Suite", "Owner's Suite"],
    blurb: "French luxury expedition to the white continent — zodiac landings among penguins and ice.",
    ideal: "Bucket-list HNW clients celebrating a milestone, no budget ceiling.",
    points: [
      "Highest commission on the board — and the highest-value booking you'll write all year.",
      "Position the credential: this is a once-in-a-lifetime, not a holiday.",
      "Expedition team of naturalists — sell the access, not the itinerary.",
    ],
    ports: ["Ushuaia", "Drake Passage", "Antarctic Peninsula", "South Shetlands"],
  },
  {
    id: "celestyal-isles", line: "Celestyal Cruises", ship: "Celestyal Journey", destination: "Idyllic Aegean",
    region: "Mediterranean", duration: "7 nights", nights: 7, type: "Family", preferred: false, img: "venice", hue: 184,
    priceFrom: 1190, priceTo: 2600, commission: 13, rating: 4.5,
    cabins: ["Inside", "Ocean-view", "Balcony", "Suite"],
    blurb: "All-inclusive Greek isles loop from Athens with overnights in Mykonos and Santorini.",
    ideal: "Value-led families and first-timers who want the islands without the planning.",
    points: [
      "All-inclusive pricing makes the budget conversation simple and honest.",
      "Overnight in Santorini means the sunset without the day-tripper crush.",
      "Shore excursions bundled — an easy attach-rate win.",
    ],
    ports: ["Athens", "Mykonos", "Kuşadası", "Santorini", "Crete", "Milos"],
  },
  {
    id: "hal-caribbean", line: "Holland America Line", ship: "ms Nieuw Statendam", destination: "Eastern Caribbean",
    region: "Caribbean", duration: "7 nights", nights: 7, type: "Luxury", preferred: true, img: "tropical", hue: 186,
    priceFrom: 1290, priceTo: 3900, commission: 16, rating: 4.7,
    cabins: ["Interior", "Ocean-view", "Verandah", "Pinnacle Suite"],
    blurb: "Round-trip Fort Lauderdale to Grand Turk, Puerto Rico and the lush eastern isles.",
    ideal: "40+ couples wanting warmth, music and refined evenings over waterslides.",
    points: [
      "Music Walk (B.B. King's, Rolling Stone Lounge) is the differentiator vs. mass-market lines.",
      "Reliable winter sun — the easy answer to 'somewhere warm in December'.",
      "Pinnacle Grill and Tamarind elevate the dining pitch.",
    ],
    ports: ["Fort Lauderdale", "Grand Turk", "San Juan", "St. Thomas", "Half Moon Cay"],
  },
  {
    id: "rccl-caribbean", line: "Royal Caribbean International", ship: "Wonder of the Seas", destination: "Caribbean Explorer",
    region: "Caribbean", duration: "7 nights", nights: 7, type: "Family", preferred: true, img: "caribbean", hue: 190,
    priceFrom: 899, priceTo: 3200, commission: 14, rating: 4.8,
    cabins: ["Interior", "Ocean-view", "Balcony", "Junior Suite", "Grand Suite"],
    blurb: "Round-trip Miami through the Western Caribbean — the world's largest ship with something for absolutely everyone.",
    ideal: "First-time cruisers, families, and groups wanting maximum variety at an accessible entry price.",
    points: [
      "World's largest ship: FlowRider surfing, ice skating, Central Park — unmatched first-impression wow.",
      "14% commission now live — one of the best returns on a mainstream family booking.",
      "Perfect 'gateway' cruise for first-timers: the sheer scale of activities silences the 'nothing to do' objection.",
    ],
    ports: ["Miami", "Cozumel", "Falmouth", "Labadee", "Nassau"],
  },
  {
    id: "celebrity-med", line: "Celebrity Cruises", ship: "Celebrity Ascent", destination: "Mediterranean Luxury",
    region: "Mediterranean", duration: "10 nights", nights: 10, type: "Luxury", preferred: true, img: "venice", hue: 196,
    priceFrom: 2400, priceTo: 6500, commission: 14, rating: 4.9,
    cabins: ["Interior", "Ocean-view", "Veranda", "Aqua Class", "Suite Class"],
    blurb: "Barcelona to Rome through the iconic French and Italian Riviera — upscale, design-forward, genuinely premium.",
    ideal: "Discerning couples and 40+ travellers who want a step up from mainstream without going full luxury expedition.",
    points: [
      "The Edge-class 'infinite veranda' is a standout differentiator — every cabin feels like a suite.",
      "14% commission with a high average spend: Aqua Class and Suite Class upsells add significantly to total value.",
      "Award-winning restaurant Le Voyage by Daniel Boulud — a true culinary hook for food-focused clients.",
    ],
    ports: ["Barcelona", "Marseille", "Cannes", "Florence/Pisa", "Rome", "Naples", "Kotor", "Dubrovnik"],
  },
  {
    id: "msc-dubai", line: "MSC Cruises", ship: "MSC Virtuosa", destination: "Dubai & Emirates",
    region: "Middle East", duration: "7 nights", nights: 7, type: "Adventure", preferred: false, img: "dubai", hue: 204,
    priceFrom: 750, priceTo: 2400, commission: 10, rating: 4.5,
    cabins: ["Interior", "Ocean-view", "Balcony", "Suite"],
    blurb: "Dubai to Abu Dhabi via Oman — the most affordable gateway to the Gulf for your Indian market clients.",
    ideal: "Indian market clients wanting a first cruise with a culturally familiar region and low entry price.",
    points: [
      "At $750/person it's the most accessible cruise price point on the board — strong for price-first clients.",
      "Dubai and Oman are dream destinations for Indian travellers — the destination sells itself.",
      "MSC's MSC for Me app and Aurea spa package are easy upsells on this itinerary.",
    ],
    ports: ["Dubai", "Abu Dhabi", "Muscat", "Khasab", "Sir Bani Yas"],
  },
  {
    id: "ncl-alaska", line: "Norwegian Cruise Line", ship: "Norwegian Encore", destination: "Alaska Adventure",
    region: "Alaska", duration: "7 nights", nights: 7, type: "Adventure", preferred: false, img: "alaska", hue: 202,
    priceFrom: 1200, priceTo: 3800, commission: 11, rating: 4.6,
    cabins: ["Inside", "Ocean-view", "Balcony", "Mini Suite", "Haven Suite"],
    blurb: "Seattle round-trip through the Inside Passage — Norwegian's 'Freestyle' format gives clients maximum flexibility.",
    ideal: "Active couples and small groups who dislike the structured feel of traditional cruising.",
    points: [
      "Freestyle dining (no set times, no formal nights) is the strongest objection-handler for 'cruises are too regimented'.",
      "11% commission — a solid return on a popular Alaska itinerary with broad seasonal demand.",
      "The Haven (ship-within-a-ship luxury) is a powerful upsell: private sundeck, butler, exclusive restaurant.",
    ],
    ports: ["Seattle", "Ketchikan", "Juneau", "Skagway", "Icy Strait Point", "Victoria"],
  },
];

/* ---- Cabin tier reference (used in packages + library) ---- */
export const CABIN_TIERS = [
  { name: "Interior", icon: "DoorClosed", desc: "No window. Lowest fare, ideal for budget-first clients who'll barely be in the room.", best: "Solo & budget" },
  { name: "Ocean-view", icon: "Circle", desc: "A window or porthole, no outdoor space. The natural-light upgrade without balcony cost.", best: "Value-minded" },
  { name: "Balcony / Verandah", icon: "PanelTop", desc: "Private outdoor space. The single most impactful upsell on scenic sailings.", best: "Scenic routes" },
  { name: "Suite", icon: "Crown", desc: "More room, concierge perks, priority everything. Sell the experience, not the square footage.", best: "Luxury & milestones" },
];

/* ---- Resource Library ---- */
export const RESOURCE_CATEGORIES = ["All", "Cheat Sheets", "Cabin Guides", "Scripts", "Glossary", "Brochures"];
export const RESOURCES = [
  { id: "r1", category: "Cheat Sheets", title: "Holland America Line — Quick Reference", desc: "Fleet, dining, demographics and the three lines you'll pitch against. One-page sell sheet.", type: "PDF", meta: "PDF · 2 pages", icon: "FileText", img: "shipOcean", featured: true },
  { id: "r2", category: "Cheat Sheets", title: "Windstar vs. the Megaships", desc: "When to steer a 'cruises aren't for me' client toward small-ship sailing.", type: "PDF", meta: "PDF · 1 page", icon: "FileText", img: "santorini" },
  { id: "r3", category: "Cabin Guides", title: "Cabin Category Decision Guide", desc: "Match every client type to the right cabin tier, with upsell language for each.", type: "Guide", meta: "Guide · 5 min read", icon: "BedDouble", img: "cabin", featured: true },
  { id: "r4", category: "Cabin Guides", title: "Reading Deck Plans Like a Pro", desc: "Midship vs. forward, motion comfort, and the cabins to never book.", type: "Guide", meta: "Guide · 4 min read", icon: "Map", img: "shipAerial" },
  { id: "r5", category: "Scripts", title: "Objection-Handling Scripts", desc: "Word-for-word responses to price, time-at-sea, seasickness and 'let me think'.", type: "Script", meta: "Script pack · 8 objections", icon: "MessageSquareQuote", img: "objection", featured: true },
  { id: "r6", category: "Scripts", title: "The Discovery Call Framework", desc: "Pace, climate, companions, ceiling — the four questions that anchor every booking.", type: "Script", meta: "Script · 1 page", icon: "PhoneCall", img: "classroom" },
  { id: "r7", category: "Glossary", title: "Cruise Terms Glossary", desc: "Aft to muster station — speak the language clients expect from an expert.", type: "Glossary", meta: "Glossary · 60+ terms", icon: "BookA", img: "shipPool" },
  { id: "r8", category: "Brochures", title: "A-ROSA Rhine 2026 Brochure", desc: "Client-ready PDF with itineraries, deck plans and pricing for the Romantic Rhine.", type: "PDF", meta: "PDF · 12 pages", icon: "BookOpen", img: "rhine" },
  { id: "r9", category: "Brochures", title: "Ponant Expeditions Lookbook", desc: "The luxury expedition portfolio — Antarctica, Arctic and Kimberley.", type: "PDF", meta: "PDF · 20 pages", icon: "BookOpen", img: "antarctica" },
  { id: "r10", category: "Cheat Sheets", title: "Commission at a Glance", desc: "Every line on the board ranked by commission %, with the highest-value plays flagged.", type: "PDF", meta: "PDF · 1 page", icon: "Percent", img: "shipNight" },
  { id: "r11", category: "Glossary", title: "Shore Excursion Playbook", desc: "Ship-sponsored vs. independent, tendering, timing and accessibility cheats.", type: "Guide", meta: "Guide · 6 min read", icon: "Compass", img: "excursion" },
  { id: "r12", category: "Brochures", title: "Disney Cruise Family Pack", desc: "The kids' clubs, dining rotation and Castaway Cay one-pager that closes families.", type: "PDF", meta: "PDF · 6 pages", icon: "BookOpen", img: "caribbean" },
];

/* ---- Scenario Practice personas ---- */
export const SCENARIOS = [
  {
    id: "solo-bali", name: "Priya", title: "Solo & Spontaneous", age: 26, group: "Solo traveller",
    budget: "$1,500", difficulty: "Starter", type: "Adventure", img: "bali", hue: 168,
    interests: ["Adventure", "Beaches", "Nightlife", "Meeting people"],
    request: "\"I've got two weeks and $1,500. I want a Bali or Southeast Asia adventure — beaches, water sports, maybe some culture. I want to meet other travellers. I'm open to anything that's not boring or stuffy.\"",
    steps: [
      { id: "destination", label: "Destination", icon: "MapPin", options: [
        { id: "a", label: "Bali, Indonesia", note: "Best beaches, surf, nightlife — her top pick", good: true },
        { id: "b", label: "Thailand (Bangkok + islands)", note: "Great alternative — equally adventure-forward", good: true },
        { id: "c", label: "Vietnam (Hanoi + Ha Long Bay)", note: "Beautiful but too cultural-heavy for this brief" },
        { id: "d", label: "Maldives overwater resort", note: "Way over budget and too isolated", bad: true },
      ]},
      { id: "accommodation", label: "Accommodation tier", icon: "BedDouble", options: [
        { id: "a", label: "Mid-range boutique guesthouse", note: "Social atmosphere, great value — ideal", good: true },
        { id: "b", label: "Budget hostel with social events", note: "Slightly less comfort, but great for meeting people", good: true },
        { id: "c", label: "Luxury resort", note: "Blows the entire budget on the first stop", bad: true },
      ]},
      { id: "activities", label: "Activities", icon: "Waves", options: [
        { id: "a", label: "Surfing + diving lessons", note: "Adventure + skill-building + social", good: true },
        { id: "b", label: "Group cooking class + beach day", note: "Cultural, fun, and a great way to meet people", good: true },
        { id: "c", label: "Solo temple circuit", note: "Interesting but misses the social brief entirely" },
        { id: "d", label: "Party + nightlife package only", note: "Nothing to show for a two-week trip", bad: true },
      ]},
      { id: "addons", label: "Add-ons", icon: "Plus", options: [
        { id: "a", label: "Travel insurance + airport transfers", note: "Non-negotiable for adventure activities + peace of mind", good: true },
        { id: "b", label: "Day trip to Gili Islands", note: "Low cost, high impact — turns good into unforgettable", good: true },
        { id: "c", label: "Private guided luxury tours", note: "Over budget and far too structured for her style", bad: true },
      ]},
    ],
    feedback: {
      base: 84,
      verdict: "Strong, budget-aware plan",
      tips: [
        "Great pick pairing Bali with mid-range boutique stays — maximises experience within budget while keeping social energy high.",
        "Surfing and diving lessons are perfect: they're social, adventurous, and give her a story to tell.",
        "Travel insurance is non-negotiable for adventure activities — always include it in the recommendation, never make it optional.",
        "Next level: suggest a 3-day Gili Islands side trip — it costs almost nothing and turns a good trip into an unforgettable one.",
      ],
    },
  },
  {
    id: "family-cruise", name: "The Mehta Family", title: "First-Time Family", age: "38 (parents)", group: "2 adults + kids (8 & 12)",
    budget: "$5,000 total", difficulty: "Core", type: "Family", img: "family", hue: 188,
    interests: ["Kids' activities", "Easy logistics", "Pool & beach", "Value"],
    request: "\"We're nervous first-timers with two kids aged 8 and 12. We want something easy — no complicated planning — where the kids are entertained and we can actually relax. Not too long for a first cruise.\"",
    steps: [
      { id: "cruise-line", label: "Cruise line", icon: "Ship", options: [
        { id: "a", label: "Royal Caribbean — 4-night Caribbean", note: "Adventure Ocean clubs, waterslides, perfect for 8–12", good: true },
        { id: "b", label: "Disney Cruise Line — Bahamas", note: "Kids absolutely love it — slightly pricier but worth it", good: true },
        { id: "c", label: "MSC Cruises — 7-night Mediterranean", note: "Too long and far from home for nervous first-timers", bad: true },
      ]},
      { id: "cabin", label: "Cabin type", icon: "BedDouble", options: [
        { id: "a", label: "Connecting ocean-view cabins", note: "Space, natural light, family privacy — the smart pick", good: true },
        { id: "b", label: "Balcony cabin for 4", note: "A nice upgrade that still fits the budget", good: true },
        { id: "c", label: "Single interior cabin for 4", note: "Too cramped for a first trip — sets a bad impression", bad: true },
      ]},
      { id: "excursions", label: "Excursion style", icon: "Compass", options: [
        { id: "a", label: "Beach day at private island", note: "Effortless, kids go wild — the perfect family intro", good: true },
        { id: "b", label: "Light adventure (snorkelling + kayaking)", note: "Great for an 8 and 12-year-old — active but safe", good: true },
        { id: "c", label: "Full-day cultural tour", note: "Too structured and not what this family booked for" },
        { id: "d", label: "Adults-only golf excursion", note: "Completely misses the kids entirely", bad: true },
      ]},
      { id: "addons", label: "Add-ons", icon: "Plus", options: [
        { id: "a", label: "Kids club package + travel insurance", note: "Parents get downtime; the trip is protected", good: true },
        { id: "b", label: "Dining package + photo package", note: "Locks the food budget and captures memories — solid value", good: true },
        { id: "c", label: "Adults-only spa retreat package", note: "Nice but doesn't solve the family needs at all" },
      ]},
    ],
    feedback: {
      base: 88,
      verdict: "Excellent first-family match",
      tips: [
        "Royal Caribbean with a short Caribbean itinerary is the classic first-family-cruise recommendation — low commitment, high satisfaction.",
        "The kids club package is essential for ages 8 and 12: parents get real downtime, which is often the whole point of the booking.",
        "Pre-frame the private island beach day with a photo on the call — it's the detail that closes nervous parents every time.",
        "Always lock in travel insurance at the time of recommendation, not as an afterthought — it protects a $5,000 family investment.",
      ],
    },
  },
  {
    id: "luxury-anniversary", name: "Mr. & Mrs. Kapoor", title: "Luxury Anniversary", age: 62, group: "Retired couple",
    budget: "No ceiling — milestone trip", difficulty: "Advanced", type: "Luxury", img: "luxury", hue: 205,
    interests: ["Fine dining", "Privacy", "Bucket-list", "Relaxation"],
    request: "\"It's our 40th anniversary. We want something truly extraordinary — no expense spared. We've done five-star hotels and business class. We want a story to tell for the rest of our lives.\"",
    steps: [
      { id: "cruise-line", label: "Cruise line", icon: "Ship", options: [
        { id: "a", label: "Silversea — ultra-luxury, bucket-list itinerary", note: "Intimate, all-inclusive, access that money can't usually buy", good: true },
        { id: "b", label: "Regent Seven Seas — all-inclusive, larger ship", note: "Strong dining, spacious suites — equally compelling choice", good: true },
        { id: "c", label: "Celebrity Cruises — premium sailing", note: "Excellent, but a clear step below ultra-luxury for this brief" },
        { id: "d", label: "Royal Caribbean — Caribbean sailing", note: "Completely wrong fit for a milestone anniversary", bad: true },
      ]},
      { id: "suite", label: "Suite level", icon: "Crown", options: [
        { id: "a", label: "Owner's Suite", note: "Top of the ship — the milestone unambiguously deserves it", good: true },
        { id: "b", label: "Penthouse Suite", note: "Exceptional in its own right — a strong choice for a no-ceiling brief", good: true },
        { id: "c", label: "Junior Suite", note: "Comfortable but undersells 'no expense spared' completely", bad: true },
      ]},
      { id: "dining", label: "Dining experience", icon: "UtensilsCrossed", options: [
        { id: "a", label: "Chef's table + specialty restaurants every night", note: "Curated, personal, becomes the story of the trip", good: true },
        { id: "b", label: "Wine pairing dinners + specialty restaurants", note: "Sophisticated and memorable — a very close second", good: true },
        { id: "c", label: "Main dining room with one specialty night", note: "Fine, but doesn't match the 'extraordinary' brief at all" },
        { id: "d", label: "Buffet + casual dining only", note: "Completely misreads what this couple asked for", bad: true },
      ]},
      { id: "addons", label: "Add-ons", icon: "Plus", options: [
        { id: "a", label: "Spa package + private excursions + butler service", note: "Personal, protected, memorable — exactly right", good: true },
        { id: "b", label: "Private anniversary dinner + couples spa + excursions", note: "Equally strong — personalised and intimate", good: true },
        { id: "c", label: "Standard group excursions only", note: "Misses the 'extraordinary' brief entirely" },
      ]},
    ],
    feedback: {
      base: 90,
      verdict: "Bucket-list worthy",
      tips: [
        "Silversea with butler service and private excursions is exactly what ultra-premium anniversary clients want — you read the brief perfectly.",
        "The chef's table adds a memorable highlight that anchors the whole trip — it becomes the story they tell for years.",
        "Going straight to the Owner's Suite respects a no-ceiling budget; never under-sell a milestone, it's a trust-breaker.",
        "Frame the naturalist expedition team and private landings as access money can't usually buy — sell the exclusivity, not the itinerary.",
      ],
    },
  },
];

/* ---- Profile: badges + earned certificates ---- */
export const BADGES = [
  { id: "first-voyage", icon: "Compass", label: "First Voyage", desc: "Completed your first course", earned: true },
  { id: "streak-7", icon: "Flame", label: "7-Day Streak", desc: "Learned 7 days running", earned: true },
  { id: "quiz-ace", icon: "Target", label: "Perfect Score", desc: "Aced a knowledge check", earned: true },
  { id: "fast-start", icon: "Rocket", label: "Fast Start", desc: "Finished a course in a day", earned: true },
  { id: "specialist", icon: "ShipWheel", label: "Cruise Specialist", desc: "Earn 3 certificates", earned: false },
  { id: "closer", icon: "Handshake", label: "The Closer", desc: "Complete the objections path", earned: false },
];
export const EARNED_CERTIFICATES = [
  { courseId: "selling-cruises", title: "Introduction to Selling Cruises", date: "12 May 2026", img: "shipOcean" },
  { courseId: "objections", title: "Handling Client Objections", date: "28 May 2026", img: "objection" },
];

