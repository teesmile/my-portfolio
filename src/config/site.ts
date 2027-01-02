

export type StackLayer = {
  layer: string;
  items: string[];
  /** "tool" rows carry logos; "practice" rows are text chips. */
  kind?: "tool" | "practice";
};

export type Project = {
  id: number;
  slug: string;
  title: string;
  description: string;
  role: string;
  year: string;
  tech: string[];
  link: string;
  /** Set when `link` is a store listing rather than a website, e.g.
   *  "Microsoft Store". The case study's buttons then name the store
   *  instead of the host. */
  store?: string;
  /** The repository itself, never the profile. Omit it when a project has no
   *  public repo — the card hides the "Source" link rather than linking to
   *  something that is not the source. */
  repo?: string;
  /** Shown in place of the year, e.g. "Live" for a project that is public.
   *  A "Live" project also gets a link to the live site at the top of its
   *  case study. */
  status?: string;
  /** A real capture of the running project. Absent until one exists — the
   *  index renders a typographic frame rather than a mock interface. */
  preview?: string;
  highlights: string[];
  /** Search and share copy for the case study. Kept apart from `description`,
   *  which is the page's own opening paragraph: a search snippet has about
   *  155 characters, the page does not. `title` runs through the layout's
   *  "%s — Anthony Ugwuja" template. */
  seo: { title: string; description: string };
  /** When the case study's content last changed, in West Africa Time. The
   *  sitemap's lastmod. Bump it with a change a reader would notice, not with
   *  a refactor or a new link. */
  updated: string;
  /** "What was hard": each entry a short paragraph, taken from the repo and
   *  its history, never from memory. */
  hard?: string[];
  /** Filled once a project has a server. Phase 3's flagship is the first. */
  architecture?: {
    dataModel: string;
    api: string;
    auth: string;
    hosting: string;
  };
};

/* Ordered by the Projects rule in the working rules: strongest and newest first,
   simpler ones further down. Nothing is ever deleted from this list; a
   weaker project moves down here and comes off the resume instead. */
const projects: Project[] = [
  {
    /* The lead project. Every fact and figure is from the repo
       (teesmile/whos-on-my-ballot at e92c9c0: data/generated/report.md, the
       built sitemap, tests and scripts) and its decision log, checked on
       11 Nov 2026; the page and ballot counts rechecked against the live
       sitemap on 14 Nov 2026, launch day. No party or candidate is named
       here or anywhere on this site. Nothing is
       claimed that the notes keep open: no real-device timing, no results,
       no "no ads". No repo link while the source is private: it goes back
       in when teesmile/whos-on-my-ballot is public again. */
    id: 5,
    slug: "whos-on-my-ballot",
    preview: "/work/whos-on-my-ballot.webp",
    title: "Who's on my ballot?",
    status: "Live",
    seo: {
      title: "Who's on my ballot? Nigeria 2027, every candidate in every race",
      description:
        "Most voters think only about the presidential race, but governors, senators, House and State Assembly members matter as much. Every candidate in every race at your polling unit, live at whosonmyballot.ng: 27,000+ pages from INEC's candidate lists.",
    },
    updated: "2027-01-02",
    description:
      "A free voter guide for Nigeria's 2027 elections. Most voters think only about the presidential race, but the governors, senators, House of Representatives members and State Assembly members on the same ballot matter as much. A voter says where they will vote and sees every candidate in every race at that polling unit, side by side, from INEC's published candidate lists.",
    role: "Design, data pipeline and build",
    year: "2026",
    tech: ["Next.js", "TypeScript", "Python", "pdfplumber", "esbuild", "Playwright", "Vercel"],
    link: "https://whosonmyballot.ng",
    highlights: [
      "More than 27,000 static pages, generated from INEC's published candidate lists by a Python pipeline",
      "Three ways to find a ballot: the code printed on a voter's card, a search by polling-unit name or landmark, or browsing state, LGA, ward and polling unit, which works with JavaScript off",
      "The lookup runs in the browser across 177,299 polling units from INEC's polling-unit locator: one file per state, fetched after the state is picked, and nothing typed is sent or stored",
      "HTML without the framework: Next.js renders every page at build time, then the build removes its runtime and adds one module of about 2 KB gzipped, and fails if any framework script is left",
      "In Lighthouse's simulated slow-3G, low-end-phone profile, the main content appears in 2.0-2.4 s on all 11 key pages",
      "The same fields and the same layout for every candidate, checked by a test whatever the party, and no rankings, polls, predictions or endorsements",
      "WCAG 2.2 AA with 44px tap targets throughout, checked with axe and an automated screen-reader walk, with and without JavaScript",
      "No cookies, no trackers or analytics, and no accounts",
    ],
    hard: [
      "INEC publishes its candidate lists as PDFs with a large watermark across every page and names that wrap across lines, which breaks plain text extraction. The pipeline reads each table by the position of each word, joins wrapped lines without changing INEC's text, and checks itself twice on all 104 PDFs: its row count must equal an independent count of serial numbers, and the serial numbers must run 1 to N.",
      "INEC's own counts disagree. Its polling-unit locator lists 177,299 polling units; its published total is 176,846. The site reports the difference instead of forcing the numbers to match, and the build fails if a fresh crawl does not reproduce the reviewed baseline, which catches a truncated crawl or a change at INEC.",
      "Some wards cannot be placed in a single State Assembly constituency, because INEC's sources contradict each other or say nothing. Rather than guess, those wards show every race they could belong to: 912 wards, 13.9% of polling units.",
      "A page per polling unit would be about 177,000 near-identical pages. Ballots are keyed by the combination of races instead, so every lookup lands on one of 364 ballot pages for 16 January and 953 for 6 February.",
    ],
    architecture: {
      dataModel:
        "No database. A Python pipeline turns INEC's candidate PDFs, its polling-unit locator and its constituency workbook into JSON committed to the repo, so every data change is a reviewable diff. Every record carries its source, a SHA-256 hash, the page and row, and when it was retrieved.",
      api: "None. Every page is static HTML. The site's one script fetches a single per-state file of polling units after the visitor picks a state, and matches what they type in memory.",
      auth: "None: no accounts, no cookies and no analytics.",
      hosting:
        "A static export on Vercel with strict security headers, including a content security policy. CI runs the pipeline's tests on INEC's PDFs, unit, browser and accessibility tests, a page-size budget and Lighthouse. A daily job checks INEC's sources and opens an issue when anything changes.",
    },
  },
  {
    /* Second on the Work page and on the front page since 2 Jan 2027, where the
       todo app was before. Every fact is from its private repo
       (teesmile/blindside at 35e772b: src/silk, server/, migrations/ and the
       tests) and from the live site, checked that day: 71 things in seven
       kinds make 347 pairs. No repo link while the source is private, and
       nothing is said about visitors, picks or money. The captures are of the
       live site on a machine with a graphics chip, where the cloth is drawn;
       scripts/capture.mjs runs without one and would get the still picture. */
    id: 7,
    slug: "juryside",
    preview: "/work/juryside.webp",
    title: "Juryside",
    status: "Live",
    seo: {
      title: "Juryside, pick between two things before you see the name",
      description:
        "Real phones, cars and universities side by side by the same facts, under a cloth until you pick. A full-stack build on Cloudflare Workers and WebGL.",
    },
    updated: "2027-01-02",
    description:
      "A site where people choose between two things before they know what they are. Phones, cars, universities, dogs or countries stand side by side with the same real figures, each under a cloth. You take one, the cloth comes off, and then you say whether you would still take it now that it has a name. People can also put up two of their own: pictures, videos, sounds or lines of text.",
    role: "Design and full-stack build",
    year: "2027",
    tech: ["React", "React Router", "TypeScript", "Vite", "WebGL", "GLSL", "Cloudflare Workers", "D1", "R2"],
    link: "https://juryside.com",
    highlights: [
      "71 real phones, cars, streaming services, jobs, universities, dogs and countries make 347 pairs, and every page names the sources of its figures",
      "The one you take stays and the next one comes up against it, so after seven picks at most you have your phone, its name and a link to it",
      "One pair a day, the same for everybody, and a link picture of its own for every pair in the lists",
      "Anybody can put up two of their own, ten a month for free: on the site for good, or only for people with the link and deleted after seven days",
      "Signing in takes an email address and six numbers, no password, and what somebody picked before that comes along",
      "For people who ask their device for less movement, the cloth fades where it would fall",
    ],
    hard: [
      "A blind test is only blind if the answer isn't in the page. The server sends the figures first, and the names and photos only come back with a pick. Photos are stored under a hash instead of a name, and a test fails if a brand, a breed or a country turns up in anything a browser gets before that.",
      "The cloth is simulated, not filmed: about 770 lines of TypeScript and GLSL without a 3D library. A net of points hangs from a rail and moves in fixed steps of 1/120 of a second, with the page's own headline printed on it, and it gives way when a mouse passes over it. Without a graphics chip it would hold up the whole page, so the site reads the renderer's name first and shows a still picture there.",
      "The first screen used to jump when the fonts arrived: 0.138 on Chrome's layout-shift scale on a slow phone. Until they are in, the text now stands in a system font set to the same width and height, and the headline has its final size before any script runs. The score is 0.",
      "People press twice, and two people press at once. Each pick is a row with the pair and the person as its key, and triggers in the database keep the totals, so a count can't drift from the picks behind it.",
    ],
    architecture: {
      dataModel:
        "Cloudflare D1, which is SQLite: people, pairs, picks, files and sessions. The site's own pairs live in code. The database brings itself up to date: when a new version starts, each new migration is applied once and as a whole.",
      api: "One Worker renders the pages with React Router and answers the site's own API. Uploads stream through it into R2 and are handed out in byte ranges, which iPhones need to play a video. Pictures are made smaller in the browser first, and that also drops the place and camera data.",
      auth: "Six numbers by email, kept as a hash and deleted once they are used. The session is an HttpOnly cookie. Picking needs no account.",
      hosting:
        "Cloudflare Workers, with D1, R2 and Email Sending. Every push to main is live about a minute later, and an hourly job deletes the files of pairs whose seven days are over.",
    },
  },
  {
    /* A Windows desktop app, live in the Microsoft Store since December
       2026. Every fact is from its private repo (teesmile/teeview at
       aec667e, v6.4: teeview.py, windows/ and the CI workflow), checked on
       5 Dec 2026, and from the Store listing. No repo link: the source
       stays private because the Store version is a commercial app. The
       preview is a frame of the running app in Split view, not a page
       capture, so scripts/capture.mjs leaves it alone. */
    id: 6,
    slug: "teeview",
    preview: "/work/teeview.webp",
    title: "TeeView",
    status: "Live",
    seo: {
      title: "TeeView, an image comparison app for Windows",
      description:
        "A Windows app in the Microsoft Store for rating AI images: flip A and B in place, or set them side by side under one linked zoom and map every changed pixel.",
    },
    updated: "2026-12-05",
    description:
      "A desktop app for comparing two images, built for the A/B rating work I do on AI image models: flip between A and B in place, set them side by side under one linked zoom, bring up a reference image or map every pixel that changed. It started on my Ubuntu machine, where it still runs, and now ships on Windows through the Microsoft Store.",
    role: "Design, build and Store release",
    year: "2026",
    tech: ["Python", "PySide6", "C", "C++/WinRT", "MSIX", "NSIS", "GitHub Actions"],
    link: "https://apps.microsoft.com/detail/9P2GB3SK8KTH",
    store: "Microsoft Store",
    highlights: [
      "Flip between A and B in the same spot with the space bar, or on a timer from every 0.1 s to every 3 s; every other action has a key too, and H lists them all",
      "Split puts A and B side by side under one zoom: zoom into a detail in A and B follows, while a ghost pointer marks the same spot on the other side",
      "A difference map paints every pixel that differs by more than a threshold in red and boxes each region that changed, with the share of changed pixels in its label",
      "Opens a rating task the way it arrives: two images, two plus a reference, a task folder or an empty window with slots to drop images on",
      "Shows images the way a browser would: EXIF rotation is applied, and wide-gamut colour such as Display P3 is converted to sRGB",
    ],
    hard: [
      "Partner Center won't accept a subscription add-on until its app is published, and a reviewer can't test an app locked behind a subscription that doesn't exist yet. So TeeView went through certification fully open, and at every launch it checks whether the subscription is on sale yet; the day it is, the same build starts asking for it, with no new release.",
      "The Store's licensing API is WinRT, made for C# and C++ apps, and TeeView is Python. A small C++/WinRT library makes the calls and hands each answer back as JSON through a ctypes callback, and a Qt signal carries it from the Store's thread to the window's.",
      "I work on Ubuntu, so most of the Windows build runs on Linux: it downloads a Windows build of Python and the Qt wheels, each pinned by SHA-256, then cross-compiles the launcher and builds the classic installer. Only the last steps need Windows, so on every push to main a Windows Server 2025 runner builds the Store library, packs the MSIX, installs a test-signed copy and screenshots it opening two images.",
      "Started the usual way, a Python app shows up on Windows as python.exe, with Python's icon on the taskbar. TeeView.exe is a small C program that runs Python inside its own process, so the taskbar and Task Manager both show TeeView, with its own icon.",
      "The difference map runs on Qt's own blend modes, with no NumPy: a Difference pass gives |A - B| for every channel, and a few more passes take off the threshold and turn whatever is left into a white mask. Boxes come from a copy of that mask no bigger than 192 pixels on a side, where changed spots within two cells of each other join one region.",
    ],
    architecture: {
      dataModel:
        "No database and no account. Images are read from disk and never uploaded, and the few preferences it keeps, like scroll direction, sit in Qt's QSettings on the user's machine.",
      api: "None of its own. The Store version reaches the Microsoft Store's licensing API through a C++/WinRT library, loaded from Python with ctypes.",
      auth: "None of its own. Microsoft accounts and payments stay with the Microsoft Store.",
      hosting:
        "The Microsoft Store distributes the MSIX package and signs it after certification. GitHub Actions builds and tests every push to main, on Ubuntu and on Windows Server 2025.",
    },
  },
  {
    id: 1,
    slug: "todo-app",
    preview: "/work/todo-app.webp",
    title: "Todo App",
    seo: {
      title: "Offline-first todo app with Supabase sync",
      description:
        "A local-first Next.js task list that works offline, installs like an app and syncs across devices through Supabase. Case study with architecture.",
    },
    updated: "2026-11-09",
    /* What v1 shipped and verified (todo-app-tsc docs/plan.md, Phases 0–12):
       sync in Phase 10, install and offline in Phase 11. */
    description:
      "A local-first task list that installs like an app and works fully offline, with optional Google sign-in that syncs tasks and labels across devices. New tasks land at the top, or switch to grouping by due date, with Vital tasks, labels, search, and delete with Undo.",
    role: "Full-stack implementation",
    year: "2026",
    tech: ["Next.js", "React", "TypeScript", "Dexie", "IndexedDB", "Supabase", "Tailwind CSS"],
    link: "https://todo.anthonyugwuja.dev",
    repo: "https://github.com/teesmile/todo-app-tsc",
    highlights: [
      "Works offline: tasks live in IndexedDB on the device, and edits made in two tabs at once don't silently replace each other",
      "Optional Google sign-in syncs tasks and labels across devices; without it, nothing leaves the device",
      "Installs like an app and opens offline: a service worker precaches the whole static export and never caches Supabase data",
      "Newest first, or grouped by when it's due: Overdue, Today, Tomorrow, Upcoming, No date and Done, re-grouped at midnight",
      "Vital tasks and colour labels, with search and filters that survive a reload",
      "Add, edit in place, complete, and delete with Undo; Ctrl+Z works too",
      "Keyboard and screen-reader friendly: n adds, / searches, a skip link, and no axe violations, contrast included",
    ],
    /* The first project with a server. Every line checked against the repo:
       supabase/migrations, supabase/config.toml and src/features/tasks/sync. */
    architecture: {
      dataModel:
        "Dexie over IndexedDB on the device is what the interface reads and writes. Signed in, tasks and labels mirror to two Supabase Postgres tables under row-level security, so each account only ever reads and writes its own rows.",
      api: "No API routes. A client-side sync engine pushes and pulls in batches against Supabase. A database trigger settles conflicts: last write wins, a device clock running fast can win by at most five minutes, and a deletion is final.",
      auth: "Optional Google sign-in through Supabase Auth. Without an account the app works fully offline on one device.",
      hosting: "Vercel serves the static export as plain files, and a service worker precaches it so it installs and opens offline. Supabase for Postgres and sign-in.",
    },
  },
  {
    id: 4,
    slug: "roasted",
    preview: "/work/roasted.webp",
    title: "Roasted",
    seo: {
      title: "Roasted, a Farcaster mini app",
      description:
        "A Farcaster mini app that reads a profile and recent casts, writes a roast, turns the avatar into a meme and shares it as a cast. Built on server actions.",
    },
    updated: "2026-11-09",
    /* Checked against teesmile/roasted-app at d84e741 and the live app on
       2026-11-09: a real roast and its avatar meme ran end to end; the
       upload guard is in src/lib/uploadGuard.ts. */
    description:
      "A Farcaster mini app that reads a user's profile and recent casts, writes a short roast of them, turns their avatar into a meme, and shares the result as a cast.",
    role: "Design and build",
    year: "2025",
    tech: ["Next.js", "React", "TypeScript", "Farcaster Mini App SDK", "Neynar API", "Gemini", "Replicate", "Vercel Blob", "Tailwind CSS"],
    link: "https://castroast.vercel.app",
    repo: "https://github.com/teesmile/roasted-app",
    highlights: [
      "Runs inside Farcaster clients, where the mini app SDK fills in the signed-in user's handle",
      "Three services at two speeds: the roast text shows as soon as Gemini answers, and the avatar meme from Replicate swaps in when it is ready",
      "Sharing draws a 1080×1080 card on a canvas in the browser and uploads it, because a cast can only embed a public URL; outside Farcaster it downloads instead",
      "Uploads only with a signed, single-use token issued with each roast: one 1080×1080 PNG up to 3 MB, five per minute per address, named by the server",
    ],
    architecture: {
      dataModel: "No database: each roast is computed on request from the profile and its 30 most recent casts. Share cards are stored in Vercel Blob.",
      api: "Next.js server actions: a Neynar lookup, the Gemini roast, a Replicate image edit, and a guarded Blob upload. API keys stay on the server.",
      auth: "None of its own. Inside Farcaster the client supplies the viewer's identity; the upload token ties each share to the roast it came from.",
      hosting: "Vercel, with a domain-signed manifest at /.well-known/farcaster.json that Farcaster checks before listing the app.",
    },
  },
  {
    id: 2,
    slug: "ecommerce-product-page",
    preview: "/work/ecommerce-product-page.webp",
    title: "E-Commerce Product Page",
    seo: {
      title: "E-commerce product page in Next.js",
      description:
        "A product page built from a design file: gallery thumbnails, a cart that counts correctly, and one responsive layout instead of a separate mobile build.",
    },
    updated: "2026-11-10",
    hard: [
      "My first project in Next.js and TypeScript, coming from React and plain JavaScript. Typing the cart store and the props around it is where most of the time went, and it paid off: the types caught mistakes early and made the cart logic safe to refactor.",
      "A cart that counts correctly. The store keeps a running item count for the header badge and a running total, so adding a product that is already in the cart sets its quantity instead of adding it twice, and moves the count and total by the difference. Removing a line takes back exactly what it added.",
      "One index drives the main image, the thumbnails and the lightbox, so the photo that opens full size is the one you were looking at, and stepping through it in either place keeps the other in step.",
    ],
    description:
      "A product page built from a design file. Gallery thumbnails, a cart that counts correctly, and one layout that works on a phone without a separate mobile build.",
    role: "Frontend implementation",
    year: "2025",
    /* From the repo's package.json: a Next.js app, not Vite. */
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand"],
    link: "https://shop.anthonyugwuja.dev",
    repo: "https://github.com/teesmile/e-commerce-product-page",
    highlights: [
      "Gallery and thumbnail states wired to one source of truth",
      "Cart that refuses empty and invalid quantities",
      "Desktop and mobile from the same markup, not two templates",
    ]
  },
  {
    id: 3,
    slug: "space-tourism",
    preview: "/work/space-tourism.webp",
    title: "Space Tourism Website",
    seo: {
      title: "Space tourism site: layout and transitions",
      description:
        "A four-section site I used to practise layout systems and page transitions. Same shell, four content types, no page that looks bolted on.",
    },
    updated: "2026-11-10",
    hard: [
      "Four sections, four background photographs, each in a mobile, a tablet and a desktop crop. Rather than repeat twelve background rules across the pages, one component maps each route to its three crops, and each section's layout only says which route it is.",
      "The mobile menu had to animate closed as well as open. A component that has been removed can't play an exit animation, so the menu sits inside Framer Motion's AnimatePresence, which keeps it mounted until the closing animation has finished.",
      "Destination, Crew and Technology each switch their content with tabs driven by one selected index, so the tab, the picture and the text can't fall out of step.",
    ],
    description:
      "A four-section site I used to practise layout systems and page transitions. Same shell, four content types, no page that looks bolted on.",
    role: "Frontend implementation",
    year: "2025",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    link: "https://space.anthonyugwuja.dev",
    repo: "https://github.com/teesmile/space-tourism",
    highlights: [
      "Four content types sharing one navigation shell",
      "A spacing and type system reused across every page",
      "Transitions between pages instead of hard cuts",
    ]
  }
];

export const portfolioConfig = {
  name: "Anthony Ugwuja",
  brandName: "Teesmile",
  /* The site's own title line, used on the share cards. */
  title: "Full-stack developer and AI evaluator, Pharmacist",
  /* Search and social copy. One title and one description for the home page,
     used by the root layout for <title>, Open Graph and Twitter alike, so the
     three cannot drift apart the way they did when each was typed out. */
  seo: {
    title: "Anthony Ugwuja - remote full-stack developer, AI evaluator",
    description:
      "Full-stack developer (React, Next.js, TypeScript, Python) and AI evaluator. I build web apps end to end and test AI models for accuracy. Open to remote roles.",
  },
  /* WhatsApp, as the international digits wa.me expects: no "+", spaces or
     leading zero. /contact links it beside the email, opening a chat with
     `whatsappMessage` already typed. */
  whatsapp: "2349032570130",
  /* The X account the share cards are attributed to (twitter:site and
     twitter:creator). The profile link itself is in `socials`. */
  xHandle: "@Tonysmile_1",
  whatsappMessage: "Hi Anthony, I found you through your portfolio.",
  email: "anthonyugwujac@gmail.com",
  /* Stated once on the site, on /contact, as a fact rather than a keyword:
     where, and what that means for a team's working day. */
  location: "Based in Nigeria",
  availability: "Open to remote roles.",
  /* The first entry on /work, ahead of every project (the Projects rule).
     Not a Project: the real tasks are under NDA, so there is no live link
     and no screenshot. The sample is an original task built the same way,
     and its showcase at /work/renal-dosing-task is what the entry links to. */
  evaluation: {
    title: "AI evaluation",
    period: "Nov 2025-Present",
    role: "Freelance, remote",
    body: "I evaluate and stress-test AI models. I author expert-level tasks built to stump frontier models in chemistry, biology and clinical pharmacy, including terminal-based benchmarks where an agent must reconcile messy synthetic patient records and carry out pharmacokinetic calculations. I also annotate image, video and audio data, verify facts, and rate and compare model responses against detailed guidelines. Every task I author ships with evidence that its grading is sound. Client and task details stay under NDA; the sample below is an original task built the same way.",
    sample: {
      title: "Renal dose check",
      summary:
        "An original terminal task. An agent checks fifteen synthetic patients' medication orders against renal dosing rules in a chart with mixed units, and 32 tests grade the result. Eight traps each change one answer; two valid look-alikes break blanket rules.",
      /* One line, for the home page's Selected work card. */
      teaser: "Building tasks that stump frontier models in clinical pharmacy.",
      href: "/work/renal-dosing-task",
      repo: "https://github.com/teesmile/renal-dosing-task",
    },
  },
  takingWork: true,
  resumePdf: "/Anthony-Ugwuja-Resume.pdf",
  /* The hero: the headline in Syne, one small supporting line under it.
     The headline leads with the work; the pharmacy background
     is the line under it, what sets the work apart rather than the title. */
  headline: "I ship across the stack and catch what AI gets wrong.",
  heroLine: "Full-stack developer and AI evaluator, with a pharmacy background.",
  /* The words the headline's one-time correction lands on ("right" struck,
     "wrong" typed). Must end the headline, before its full stop. */
  headlineFlag: "what AI gets wrong",
  /* When each standalone page's content last changed (West Africa Time),
     for the sitemap. Index pages take the newest date of what they list. */
  pagesUpdated: { about: "2026-11-09", resume: "2026-11-09", contact: "2026-11-10", renal: "2026-11-09" },
  // The dated spine on /about. Two tracks running in parallel, not one career
  // replacing another — which is the actual story.
  timeline: [
    { period: "2017-2023", label: "B.Pharm, University of Nigeria, Nsukka", track: "pharmacy" },
    { period: "2020", label: "First code, written during pharmacy school", track: "code" },
    { period: "May 2022-Sep 2022", label: "Full stack developer trainee, Zuri Team and I4G", track: "code" },
    { period: "Feb 2024", label: "Provisional pharmacist licence", track: "pharmacy" },
    { period: "Oct 2024-Oct 2025", label: "Diploma in Frontend Engineering, AltSchool Africa", track: "code" },
    { period: "May 2025-May 2026", label: "Pharmacy intern, Federal Medical Centre, Keffi", track: "pharmacy" },
    { period: "Nov 2025-Present", label: "AI evaluation and data annotation, freelance", track: "code" },
    { period: "Jul 2026-Present", label: "Cloud Computing, AltSchool Africa", track: "code" },
    { period: "Aug 2026-Present", label: "Corps pharmacist, NYSC, Nasarawa State University clinic", track: "pharmacy" },
    { period: "Oct 2026", label: "Full pharmacist licence", track: "pharmacy" },
  ] as { period: string | null; label: string; track: "pharmacy" | "code" }[],
  // Talks on /about, in the timeline's grid. The deck is the talk as given:
  // its own site, plus the PDF it exports.
  talks: [
    {
      period: "Aug 2025",
      title: "Basics of Antimicrobial Stewardship in Hospitals",
      venue: "Pharmacy interns' presentation, Federal Medical Centre, Keffi",
      slides: "https://talks.anthonyugwuja.dev",
      pdf: "https://talks.anthonyugwuja.dev/presentation.pdf",
      track: "pharmacy",
    },
  ] as { period: string; title: string; venue: string; slides: string; pdf: string; track: "pharmacy" | "code" }[],
  // The deck on /. Every example is written for this purpose, never taken from
  // paid evaluation work, and every bug is real enough to verify by reading.
  defects: [
    {
      language: "tsx" as const,
      context: "React - a price-sorted product list",
      lines: [
        "function ProductList({ items }: { items: Product[] }) {",
        "  const sorted = useMemo(",
        "    () => items.sort((a, b) => a.price - b.price),",
        "    [items],",
        "  );",
        "",
        "  return <ul>{sorted.map(renderRow)}</ul>;",
        "}",
      ],
      markedLine: 3,
      verdict:
        "sort() orders in place, so this reorders the caller's array as a side effect of rendering. Every other component holding that prop silently changes order too.",
      fix: ["() => [...items].sort((a, b) => a.price - b.price),"],
    },
    {
      language: "tsx" as const,
      context: "Auth - reading a session token",
      lines: [
        "import { jwtDecode } from 'jwt-decode';",
        "",
        "export function getUser(token: string) {",
        "  const claims = jwtDecode<Claims>(token);",
        "  return claims.role === 'admin' ? adminView(claims) : userView(claims);",
        "}",
      ],
      markedLine: 4,
      verdict:
        "jwtDecode only base64-decodes the payload - it never checks the signature. Anyone can hand-write a token claiming role admin and this will believe it.",
      fix: ["  const { payload } = await jwtVerify(token, publicKey);"],
    },
    {
      language: "python" as const,
      context: "Django - an order list page",
      lines: [
        "def order_list(request):",
        "    orders = Order.objects.all()",
        "    rows = []",
        "    for order in orders:",
        "        rows.append((order.id, order.customer.name))",
        "    return render(request, 'orders.html', {'rows': rows})",
      ],
      markedLine: 5,
      verdict:
        "order.customer is a separate query per row. One hundred orders means one hundred and one queries, and the page gets slower in production exactly as the data grows.",
      fix: ["    orders = Order.objects.select_related('customer')"],
    },
    {
      language: "python" as const,
      context: "Python - collecting results",
      lines: [
        "def add_result(value, results=[]):",
        "    results.append(value)",
        "    return results",
        "",
        "add_result('a')  # ['a']",
        "add_result('b')  # ['a', 'b'] - the list survived",
      ],
      markedLine: 1,
      verdict:
        "The default list is built once, when the function is defined, and every call that omits the argument shares that same list. The second caller sees the first caller's data.",
      fix: ["def add_result(value, results=None):", "    results = [] if results is None else results"],
    },
    {
      language: "python" as const,
      context: "SQL - a product search",
      lines: [
        "def search(request):",
        "    term = request.GET['q']",
        "    with connection.cursor() as cursor:",
        "        cursor.execute(",
        "            \"SELECT id, name FROM product WHERE name LIKE '%\" + term + \"%'\"",
        "        )",
        "        return cursor.fetchall()",
      ],
      markedLine: 5,
      verdict:
        "The search box is concatenated straight into SQL. A quote in the query string ends the literal and the rest executes, which is how a product search becomes a database dump.",
      fix: [
        "        cursor.execute(",
        "            'SELECT id, name FROM product WHERE name LIKE %s',",
        "            [f'%{term}%'],",
        "        )",
      ],
    },
    {
      language: "tsx" as const,
      context: "MongoDB - a login lookup",
      lines: [
        "const user = await users.findOne({",
        "  email: req.body.email,",
        "  password: req.body.password,",
        "});",
      ],
      markedLine: 3,
      verdict:
        "A JSON body can send { \"$ne\": null } where a string was expected, and the query matches the first user with any password at all. The operator is the injection - no quotes needed.",
      fix: [
        "const user = await users.findOne({ email: String(req.body.email) });",
        "const ok = user && (await verifyHash(user.hash, String(req.body.password)));",
      ],
    },
    {
      language: "tsx" as const,
      context: "Async - a search-as-you-type field",
      lines: [
        "useEffect(() => {",
        "  fetch(`/api/search?q=${query}`)",
        "    .then((res) => res.json())",
        "    .then(setResults);",
        "}, [query]);",
      ],
      markedLine: 4,
      verdict:
        "Responses resolve in whatever order the network returns them. Type quickly and a slow answer for an old query lands after the fast one, so the list shows results for something you already stopped typing.",
      fix: [
        "  let current = true;",
        "  fetch(`/api/search?q=${query}`)",
        "    .then((res) => res.json())",
        "    .then((data) => { if (current) setResults(data); });",
        "  return () => { current = false; };",
      ],
    },
    {
      language: "tsx" as const,
      context: "Money - totalling a cart",
      lines: [
        "const total = items.reduce((sum, item) => sum + item.price, 0);",
        "",
        "// 0.1 + 0.2 === 0.30000000000000004",
        "return `$${total.toFixed(2)}`;",
      ],
      markedLine: 1,
      verdict:
        "Prices in binary floating point drift as they add up. On a long cart the error surfaces as a penny that appears between the subtotal shown and the amount charged, and the two systems disagree forever after.",
      fix: [
        "const totalCents = items.reduce((sum, item) => sum + item.priceInCents, 0);",
        "return formatMoney(totalCents);",
      ],
    },
    {
      language: "tsx" as const,
      context: "React - a live price subscription",
      lines: [
        "useEffect(() => {",
        "  socket.on('price', setPrice);",
        "}, [symbol]);",
      ],
      markedLine: 2,
      verdict:
        "Every change of symbol adds another listener and removes none. After a few switches one message updates state several times, and the component keeps listening long after it unmounts.",
      fix: ["  return () => socket.off('price', setPrice);"],
    },
  ],
  // /lab exists as a route but stays out of the nav until it holds one
  // experiment. An empty page linked from the nav is worse than no link.
  // Grouped by layer, and only tools that appear in a listed project or role,
  // or that run this site's own build (GitHub Actions and Playwright, the
  // checks every pull request passes). Basics a reviewer takes as given
  // (HTML, CSS, JavaScript under TypeScript, Git, GitHub, pnpm, Linux) and
  // Django, which only the 2022 traineeship used, stay off: the CVs and the
  // timeline carry them as history.
  stack: [
    {
      layer: "Frontend and backend",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Python"],
    },
    {
      layer: "Data and delivery",
      items: ["Supabase", "PostgreSQL", "IndexedDB", "Vercel", "GitHub Actions", "Playwright"],
    },
    /* The services Roasted is built on. Four, so on /about the row merges
       into the one above as "Data, delivery and services". */
    { layer: "Services", items: ["Farcaster", "Neynar", "Gemini", "Replicate"] },
    /* Practices rather than tools: no logos exist for them, so the row draws
       them as text chips instead of borrowing an icon that means something
       else. */
    {
      layer: "AI evaluation",
      kind: "practice",
      items: [
        "LLM evaluation",
        "Adversarial task authoring",
        "Image, video and audio annotation",
        "Fact verification",
        "Response rating",
      ],
    },
  ] as StackLayer[],
  // Page prose lives here so it can be edited in one file.
  copy: {
    /* The deck of bugs, its own section under the hero. */
    deckHeading: "Bugs from code a model wrote",
    deckIntro:
      "I read its clinical and scientific answers the same way, looking for the mistake that survives a quick read.",
    aboutHeading: "I read other people's code for a living. Mine included.",
    aboutParagraphs: [
      "I trained as a pharmacist at the University of Nigeria, Nsukka. I wrote my first code in 2020, partway through the degree, and kept going after it: HTML and CSS first, then JavaScript, then React.",
      "Now I build interfaces in React and TypeScript. In the same week I get paid to read code a model wrote and say exactly what is wrong with it - the bug, why it bites, and the version that works.",
      "The second job changed how I do the first. Read enough confident, broken answers and you stop trusting code that merely looks right. Including your own.",
      "I am working across the whole stack now. Juryside on the Work page has its own database, file storage and sign-in by email, and the todo app there syncs across devices.",
    ],
    aboutStackHeading: "What I work with",
    workHeading: "Things I\u2019ve built, and what each one taught me.",
    writingHeading: "Decisions, and what they cost.",
    contactHeading: "Open to remote AI evaluation and full-stack work.",
    /* What I can help with, on /contact. Plain claims about the work, no
       promised outcomes: the SEO line says what gets built, not where a site
       will rank. */
    helpWith: [
      "Full-stack web apps: React, Next.js and TypeScript on the front, Node.js and PostgreSQL behind it.",
      "AI evaluation: grading model output and writing tasks that catch confident but wrong answers, including clinical ones.",
      "Sites that load fast and get found: technical SEO, domain moves, structured data and performance, built in from day one or fixed on an existing site.",
      "Healthcare apps where the clinical details matter: built by a developer who's also a licensed pharmacist.",
    ],
    labHeading: "Interaction experiments, one at a time.",
    labIntro:
      "Where I try the things a client project would not pay for, and where I settle arguments with a measurement instead of an opinion.",
  },
  navLinks: [
    { name: "Work", href: "/work" },
    { name: "Writing", href: "/writing" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ] as const,
  socials: [
    { 
      name: "GitHub",
      url: "https://github.com/teesmile",
      iconKey: "github"
    },
    { 
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/tonysmile",
      iconKey: "linkedin"
    },
    { 
      name: "X",
      url: "https://x.com/Tonysmile_1",
      iconKey: "twitter"

    }
  ],
  /* Profiles that are the same person but have no place in the footer:
     listed in the Person's sameAs (src/lib/structured-data.ts) only. */
  profiles: ["https://www.researchgate.net/profile/Anthony-Ugwuja"],
  projects,
};
