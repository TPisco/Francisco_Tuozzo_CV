import type { Dictionary } from "./types";

export const en: Dictionary = {
  localeName: "English",
  localeShort: "EN",

  nav: {
    label: "Main",
    work: "Work",
    info: "Info",
    play: "Play",
    links: "Links",
    newTab: "opens in a new tab",
    skip: "Skip to content",
  },

  hero: {
    role: "Software developer",
    headlineLead: "I build software people can",
    headlineAccent: "actually use.",
    intro: "Computer science student in Quebec.",
    introMuted: "Looking for a fall 2027 internship.",
    seeWork: "See my work",
    resume: "Résumé",
    resumeAria: "Download my résumé (PDF)",
  },

  about: {
    eyebrow: "About",
    headingLead: "A developer who likes",
    headingAccent: "finishing things.",
    paragraphLabels: ["Who I am", "Languages", "How I work"],
    paragraphs: [
      "I'm a computer science student in Quebec, finishing my technical degree. Most of what I know I learned by building things that had to actually work — a desktop tool a small business could run with no internet, a community website with a working admin section, a 3D RPG that generates its own world.",
      "I work in French, English, and Spanish. That's been useful both for tutoring classmates who were stuck and for explaining technical decisions to people who don't write code.",
      "I care about software that's maintainable and honest about its trade-offs. I'd rather ship something small that works and stays easy to extend than something clever nobody can touch six months later.",
    ],
    facts: [
      { label: "Based in", value: "Quebec, Canada" },
      { label: "Languages", value: "FR · EN · ES" },
      { label: "Focus", value: "Desktop & web apps" },
      { label: "Main stack", value: "C# · ASP.NET · Angular · SQL" },
    ],
  },

  skills: {
    eyebrow: "Skills",
    title: "The tools I reach for.",
    lead: "Grouped by where they sit in a build — the things I've actually shipped with, not a keyword list.",
    marqueeLabel: "Technologies I work with",
    groups: {
      frontend: {
        category: "Frontend",
        note: "Interfaces, single-page apps and 3D in the browser.",
        skills: ["Angular", "React", "TypeScript", "JavaScript", "three.js", "HTML", "CSS"],
      },
      backend: {
        category: "Backend",
        note: "Server-side logic and MVC web apps.",
        skills: ["C#", "ASP.NET Core MVC", "Python", "Node.js", "Java", "Kotlin", "VBA"],
      },
      databases: {
        category: "Data & AI",
        note: "Databases, numerical code and AI models.",
        skills: ["SQL", "SQL Server", "Entity Framework Core", "Relational design", "NumPy", "Hugging Face Transformers"],
      },
      desktop: {
        category: "Desktop & app dev",
        note: "Native-feeling apps and games.",
        skills: ["Tauri", "SQLite", "Godot / GDScript", "Windows desktop apps"],
      },
      tools: {
        category: "Tools & DevOps",
        note: "How I build, version, and ship.",
        skills: ["Git & GitHub", "Azure DevOps", "Jira", "Azure", "Visual Studio", "VS Code", "PowerShell"],
      },
      other: {
        category: "Other strengths",
        note: "Beyond the keyboard.",
        skills: ["Software analysis & design", "Tutoring", "Trilingual communication", "Problem solving"],
      },
    },
  },

  projects: {
    eyebrow: "Selected work",
    count: "{n} projects",
    index: "All projects",
    next: "Next project",
    position: "Project {n} of {total}",
    detail: {
      back: "Back to projects",
      overview: "Overview",
      description: "About the project",
      why: "Why it matters",
      technologies: "Technologies",
      features: "Key features",
      role: "What I built",
      screenshots: "Screenshots",
      screenshotPlaceholder: "Screenshot coming soon",
      video: "Project walkthrough",
      videoPlaceholder: "Video coming soon",
      playVideo: "Play the walkthrough video",
      imageAlt: "Preview of the project",
      viewCode: "View code on GitHub",
      contents: "Contents",
      links: "Links",
      openLive: "See it live",
    },
    items: {
      momentum: {
        tagline: "A social fitness app where every point follows public rules",
        why: "Fitness apps tend to reward whoever logs the most. Momentum scores effort with formulas anyone can read, computes them in the database so the app can't fake a score, and keeps students' data private by default.",
        detail: {
          overview:
            "Momentum is a social fitness app, built first for Université de Sherbrooke students: log a run, a swim or a gym session, earn points from published rules, and climb the leaderboards with your team in an automatic monthly season. It's a Flutter app for Android and the web, on a Supabase backend, in French first and English second.",
          description:
            "Every activity goes through the same scoring rules, written as PostgreSQL functions and explained in the app. Teams have 3 to 8 members, and a smaller team is averaged as if it had 3, so it isn't punished for its size. Momentum+ adds detailed personal records and a richer season recap, but never extra points, so nobody can buy first place.\n\nPrivacy was a requirement from day one. Every table has row-level security, profiles are private by default, and the Quebec Law 25 tools are built in: export all your data, delete your account. Momentum+ has its prices set, but payment isn't built yet; the app says paid subscriptions are coming soon. The live site runs an older build; the video shows the current one.",
          features: [
            "Log an activity with a photo and effort details; the points and any personal record appear at once",
            "Teams of 3 to 8 and an automatic monthly season, with leaderboards and a Hall of Fame",
            "Scoring rules published in the app and computed in PostgreSQL",
            "Challenges and events that members run themselves",
            "Row-level security on every table",
            "Quebec Law 25: data export, account deletion, private by default",
            "143 test files: Flutter, pgTAP database tests and Edge Functions",
          ],
          role: [
            "Built it solo: 240 commits across the Flutter app and the Supabase backend",
            "Wrote the product requirements, the scoring specification with worked examples, and the data model",
            "Built scoring, seasons and leaderboards in PostgreSQL, behind row-level security",
            "Built the privacy features and the tests that check them, down to account deletion",
          ],
        },
      },
      scentory: {
        tagline: "An offline back office for small businesses, sold as a desktop app",
        why: "Small shops run their back office across spreadsheets, paper and tools that don't talk to each other. Scentory Desk keeps it all in one file on the owner's computer: it works without internet, and the owner keeps their data.",
        detail: {
          overview:
            "Scentory Desk is a desktop app that runs a small business's back office on its own computer. A Shop pack covers products, stock, sales, purchases, expenses and reports; a Web services pack covers offers, leads, contracts and invoices. Version 1.1 is sold as a Windows download, in English, French and Spanish.",
          description:
            "It started as a dashboard for a perfume decant shop, which is why products have variants such as 5 ml and 10 ml. The data model stayed generic, so the same app fits a candle maker, a coffee roaster or a web studio: custom fields of 16 types on products, clients, sales and more, an archive that can restore anything, recurring expenses, and credit accounts tracked by hand.\n\nEverything lives in one SQLite file. Money is stored in whole cents, the dashboard compares any period with the one before, and any period exports to Excel. The Web services pack makes contract and invoice PDFs itself, even without Word, and can read Interac e-Transfer notices from the inbox to suggest the matching invoice; nothing is marked paid until the owner confirms. The app only goes online to send or read e-mail.",
          features: [
            "Shop pack: products with variants, stock, sales, purchases, expenses and reports",
            "Web services pack: offers, leads, contracts and invoices, with PDFs made by the app itself",
            "Interac e-Transfer notices matched to open invoices, confirmed by the owner before anything is marked paid",
            "A dashboard that compares any period with the one before, with Excel export",
            "Custom fields of 16 types, archive and restore, recurring expenses and credit accounts",
            "Works offline in one SQLite file, with backup and restore",
            "English, French and Spanish, and each client's own branding",
          ],
          role: [
            "Built it solo: 156 commits, from the first dashboard to version 1.1",
            "Designed the SQLite schema, the migrations and the offline data layer",
            "Built the React and TypeScript interface, and the Rust side in Tauri, including reading e-mail",
            "Wrote 89 test files on money, stock, recurrence, invoices and the Interac matching",
          ],
        },
      },
      landerprint: {
        tagline: "Lunar landing sites, checked against the spacecraft that has to work there",
        why: "A site that looks good on a map can still fail a real lander: its panel may never face the Sun, or its antenna may never reach Earth. LANDERPRINT puts site, date, heading and hardware in one view, and explains every pass, fail or unknown instead of hiding them in one score.",
        detail: {
          overview:
            "An interactive explorer built by a team for the NASA Space Apps Challenge 2026, on the Lunar Landing Site Navigator challenge. Pick one of seven points near the lunar south pole, a week in October 2027 and a solar-array setup, then rotate the lander and watch power, battery, Earth pointing and the rover ramp change. It won the Montreal local event out of 44 teams and is waiting for global judging.",
          description:
            "The terrain is NASA's 5 m elevation model of the south pole, extended with coarser lunar terrain out to 300 km for the horizons. Sun and Earth directions come from NAIF SPICE and are cross-checked against JPL Horizons: 2,352 site-hours, all within 0.01°. A Python pipeline turns the data into versioned files with hashes, and the browser checks those hashes before it uses anything.\n\nI built two of the engines. The communications engine checks whether Earth clears the terrain skyline at antenna height and falls within the beam the gimbal can reach. The terrain engine converts lunar coordinates to the map grid, samples NASA's slope data and screens the ground along the rover's ramp. Where terrain data is missing, the result stays unknown rather than turning into a pass.\n\nIt's an educational research prototype, not a flight planning tool, and it isn't endorsed by NASA. The seven points are exploratory, and the hardware is hypothetical.",
          features: [
            "Seven exploratory points near the lunar south pole and two week-long windows in October 2027, hour by hour",
            "Four solar-array setups with the same 2.0 m² of cells, from fixed panels to an ideal tracker",
            "Rotate the lander to see power, battery reserve, Earth pointing and the ramp check change together",
            "A 2D horizon view and an interactive 3D terrain scene with a timeline",
            "NASA terrain and SPICE geometry, cross-checked against JPL Horizons",
            "A reason for every pass, fail or unknown, with the data's limits stated",
          ],
          role: [
            "Built the communications engine: Earth above the skyline at antenna height and within the gimbal's reach",
            "Built the terrain engine: map projection, slope sampling and the ramp screen on NASA's 5 m terrain",
            "Wrote the tests for both engines, including missing terrain carried through as unknown",
            "Team project; the whole team is credited on the live site",
          ],
        },
      },
      fto: {
        tagline: "My web studio for local businesses, and the tool that finds its clients",
        why: "Plenty of local shops still have no website, or one that's hard to use on a phone. Instead of cold calling, I show each owner a free preview of their own new site, built from their public information, before I pitch anything.",
        detail: {
          overview:
            "FTO Distribution is my web studio in Quebec. Its site, in French and English, explains the free preview, the steps, what's included and the packages, with a fictional example business to try. Behind it, FTO Aperçus is a Node.js tool I built to find local businesses, score their current site and build each one a one-page preview.",
          description:
            "FTO Aperçus works as a pipeline. It imports a list of businesses or finds new ones, then Playwright opens each current site and scores it on 10 problems, such as a layout that breaks on a phone, no HTTPS, a load time over 4 seconds or no clear button to call or book. For the best leads, it builds a preview from the business's public information and takes screenshots and a before/after image.\n\nThe rules are part of the code. Previews are hidden from search engines and come down after 30 days unless the owner is talking to me. Every message is a draft I approve, and each one follows Canada's anti-spam law (CASL): who's writing, a mailing address and a way to opt out. The demo uses only the fictional example, never a real business.",
          features: [
            "A French and English site with the offer, the steps, the packages and a contact section",
            "A fictional example business, with a Call / Directions bar on phones",
            "Scores a current site on 10 problems with Playwright",
            "Builds each preview from public facts, with a before/after image",
            "Previews hidden from search engines and removed after 30 days",
            "Every message approved by hand and compliant with CASL",
            "A privacy page and a consent banner",
          ],
          role: [
            "Started the studio, then built its site and FTO Aperçus solo (17 commits)",
            "Designed the 10 site checks and the preview template",
            "Wrote the CASL rules and the 30-day expiry into the code",
          ],
        },
      },
      localchat: {
        tagline: "A private ChatGPT-style app that runs entirely on my PC",
        why: "Chats, code and files never leave the computer. I wanted to see how far local models on a 12 GB graphics card can go for everyday chat and real coding, with the same guardrails I'd expect from a cloud tool.",
        detail: {
          overview:
            "Local Chat is a chat app for local AI models, inspired by a dev_with_kev reel. A small Python server starts and stops llama.cpp, streams replies to a plain HTML and JavaScript page, and saves chats in SQLite. Beyond chat, it has a Code section with a real editor, a Work mode for tasks of several steps, and an Activity tab.",
          description:
            "Chat streams replies with their speed underneath, and can think first, search the web with sources, read dropped files and take voice typing through a local Whisper model. The model menu lists every model on the PC, grouped by how well it fits the hardware, with its measured speed.\n\nIn Code, you open a project folder and get its files, the Monaco editor and an AI panel. The AI never writes a file straight away: each change opens a review card in red and green, and only Accept saves it. Every save keeps a backup you can restore, and commands run only when you click Run. The folder is a wall: the server refuses any path that leads outside it, and tests try to break out. The server listens only on this computer and uses nothing beyond Python's standard library.",
          features: [
            "Streaming chat with Think and Web modes, file uploads and local voice typing",
            "Code: a project folder, the Monaco editor and an AI panel whose changes wait for review",
            "Red and green review cards, a backup of every save, and commands that run only on click",
            "Work: tasks of several steps inside one folder, with every command waiting for an OK",
            "Activity: what each AI program is doing with the graphics card and the memory",
            "Runs llama.cpp itself, and also works with Ollama and LM Studio",
            "A Python server with no dependencies: nothing to install with pip or npm",
          ],
          role: [
            "Built it solo: the Python server, the web page and the tests (15 commits)",
            "Designed the folder wall and wrote the tests that try to escape it",
            "Built the Activity tab on Windows' own counters, since NVIDIA's tool shows no per-program memory on Windows",
          ],
        },
      },
      phaseshift: {
        tagline: "Quantum interference puzzle, verified on IonQ's simulator",
        why: "Most quantum games treat measurement as a coin flip. In Phase Shift, randomness alone can't reach any target: the only way to win is to make amplitudes add up or cancel out, the effect that makes quantum computers useful.",
        detail: {
          overview:
            "A puzzle game where you steer a hidden quantum phase until a qubit's two paths reinforce or cancel out, then confirm your answer as a real Qiskit job on IonQ's simulator. Built in 48 hours with one teammate for the Qollab × IonQ Global Quantum Hackathon.",
          description:
            "Phase Shift turns interference into a puzzle. Each level is a small Qiskit circuit with a few gates you control: a phase dial, a second Hadamard that recombines the paths and, in later levels, a which-path eraser. You run the circuit, read a histogram with honest error bars, and adjust until you reach the target probability.\n\nAfter every run, a “Follow the arrows” view draws each path through your own circuit as an amplitude arrow and shows the classical prediction, the quantum result and the interference term between them. Practice runs use Qiskit's simulator inside the browser. Once a puzzle is solved, “Confirm on IonQ” sends the exact same circuit to IonQ's simulator as a single job. The project placed 2nd of 14 at the Université de Sherbrooke node.",
          features: [
            "Puzzles built on real Qiskit circuits",
            "Instant practice runs with Qiskit's simulator in the browser",
            "One-click confirmation of the solved circuit on IonQ's simulator",
            "“Follow the arrows”: an exact path sum computed from the player's own circuit",
            "Histogram with 95% error bars beside the exact theory value",
            "Keyboard-operable controls and a text equivalent for every chart",
            "207 automated tests for the physics, path sums and IonQ serialization",
          ],
          role: [
            "Project manager for the 48-hour build",
            "Vision lead: defined a game where interference, not luck, decides every puzzle",
            "Full-stack development lead: the browser interface and the Python and Qiskit engine behind it",
            "Built with one teammate",
          ],
        },
      },
      lunayla: {
        tagline: "Official website for a Montréal singer, in three languages",
        why: "A real client, and a site that's live. Lunayla needed one place to send fans, bookers and press, in French, English and Spanish, that stays easy to update as new songs and shows come out. I built it and reworked the design with her feedback.",
        detail: {
          overview:
            "A one-page website for Lunayla, a Québec singer based in Montréal who makes Latin R&B and modern salsa. It presents her music, her debut EP, her journey, a photo gallery and a booking contact, in French, English and Spanish. It's a static Astro site, hosted on Vercel.",
          description:
            "Everything a visitor reads lives in data files, not in the page code. The text is in one JSON file per language, with the same keys in each, and a missing key breaks the build on purpose. Her singles, videos, milestones and photos are short JSON lists, so adding a release or a show means adding one entry. Milestones dated in the future show first with an Upcoming tag, then move into her journey on the next deploy.\n\nThe site has no server and no visitor tracking. The contact form opens the visitor's email app with the message filled in, next to a button that copies the address. Spotify and YouTube players load only when clicked, photos are turned into AVIF and WebP at several sizes at build time, and the fonts are hosted with the site. Each language has its own address with hreflang links and Open Graph tags, and the root address sends visitors to their saved or browser language.",
          features: [
            "French, English and Spanish, each at its own address, with the visitor's language picked automatically",
            "A music section with her latest release, singles, videos and sessions",
            "Click-to-load Spotify and YouTube players: nothing from those services loads until the visitor asks",
            "Content kept in JSON files: a new single, show or photo is one more entry",
            "Upcoming events tagged automatically from their date",
            "A contact form with no server: it opens the visitor's email app, with a button to copy the address",
            "Alt text in all three languages, and motion turned off for visitors who ask for less",
          ],
          role: [
            "Designed and built the site, then deployed it on Vercel",
            "Gathered her bio, music, milestones and photos, noting where each fact comes from",
            "Wrote a report that lines up every translation side by side for review",
            "Reworked the design with the artist's feedback",
          ],
        },
      },
      orbital: {
        tagline: "Five analyses of real, open astronomy data",
        why: "Every number on the page comes from a real API response or a downloaded dataset. Nothing is mocked or hardcoded, and when a source is down the page says so instead of showing a placeholder.",
        detail: {
          overview:
            "A web app with five analyses of open astronomical data: the exoplanet census, near-Earth asteroid close approaches, what is in orbit right now, the ISS ground track and the gravitational-wave catalogue. A FastAPI backend serves the data to a React front end.",
          description:
            "Orbital is a data project first. Heavy catalogues go through a cached path: a scheduled job fetches, cleans and analyses the data, then writes a compact JSON artifact that FastAPI serves. Fast-moving data, such as this week's asteroid approaches and the ISS position, goes through a live path behind a short cache. The browser never calls an upstream API directly, so keys stay on the server.\n\nOne figure, the GW150914 gravitational-wave Q-transform, is too heavy to compute on demand, so it is built offline from roughly 130 MB strain files and committed. The test suite checks every artifact against a strict schema and verifies that the conclusion written on each page is actually supported by the data.",
          features: [
            "Five analyses: exoplanets, asteroid close approaches, satellites, the ISS ground track, gravitational waves",
            "Data from the NASA Exoplanet Archive, JPL SBDB/CNEOS, NASA NeoWs, CelesTrak and GWOSC",
            "Cached and live data paths behind one FastAPI backend",
            "Committed seed data, so a fresh deploy shows real numbers before the first refresh",
            "3D and chart views with three.js and D3",
            "Honest error states when a data source is unreachable",
          ],
          role: [
            "Researched and verified every data source before building",
            "Built the FastAPI backend, the scheduled jobs and the offline tier",
            "Built the React front end with three.js and D3 visualizations",
            "Wrote tests that check both the data and the claims each page makes",
          ],
        },
      },
      vert: {
        tagline: "Community organization website with a real admin panel",
        why: "It's the project where I learned how a real server-rendered web app fits together end to end — routing, data access, authentication, and an admin area that non-technical people can use.",
        detail: {
          overview:
            "A full-stack community website with public pages for visitors and a secure admin area to manage events, donations, members, and statistics.",
          description:
            "Vert l'avenir is a real-world web application built for a community organization that needed more than a brochure site. Visitors can browse public content, while staff use a dedicated admin section to keep the organization's information current without touching code.\n\nThe project follows a classic ASP.NET Core MVC architecture: Razor views for server-rendered pages, Entity Framework Core for data access against SQL Server, and a clear split between the public site and authenticated admin workflows. I paid attention to structure early — routing, models, controllers, and views organized so new features (events, donations, member management) could be added without rewriting the foundation. Bilingual content support was part of the design from the start.",
          features: [
            "Public-facing pages for visitors and community outreach",
            "Authenticated admin panel for non-technical staff",
            "Event management and donation tracking",
            "Member management with role-based access",
            "Statistics dashboard for organizational insights",
            "Server-rendered MVC architecture with EF Core and SQL Server",
            "Bilingual content structure",
          ],
          role: [
            "Modeled the database and EF Core data layer",
            "Built public Razor views and admin workflows",
            "Implemented authentication, user management, and authorization",
            "Developed events, donations, and statistics modules",
          ],
        },
      },
      larplife: {
        tagline: "A Roblox job simulator, from busking on the curb to the top floor",
        why: "It's a full game economy, built so the server decides everything that matters. Every shift task and interview is generated from a seed and scored on the server from the player's raw inputs, so a cheating client can only score badly. Every number lives in one config file, checked by hundreds of automated assertions.",
        detail: {
          overview:
            "Larp Life is a multiplayer Roblox game where the loot is employment. You start on a curb with a paper cup, busk for spare change, buy a phone, and use its job app to apply to 33 companies across a city of 11 districts. Interviews and shifts are short minigames; promotions, homes, cars and a Season Pass keep you climbing.",
          description:
            "Hiring works in two stages. You apply through Larpingdin, the in-game job app, then pass an interview minigame chosen to suit the company: seven kinds, from saying what the interviewer wants to hear to naming your salary without overreaching. Once hired, a shift deals you tasks from 16 minigames over 13 mechanics, and each one re-rolls its rules every run, so the same task twice is a different puzzle. Good shifts lead to promotions, seven ranks per job, and to juggling several jobs at once.\n\nThe server owns every balance change, roll and hire. It sends each minigame as a seed with a deadline, the client sends back only the raw presses, and the server replays them to score them, rejecting anything late or reused. The city, 97 world models and 67 items are built in Blender and assembled at run time, saves go to a DataStore with autosave and safe defaults for old saves, and nothing sold for Robux has a random outcome. It's around 40,000 lines of Luau, with every tunable number in one config file and 339 assertions run outside Roblox with Lune.\n\nIt's published on Roblox, and anyone can play it now.",
          features: [
            "A city of 11 districts on a street grid, with day and night, walkers, traffic and cars you can drive",
            "33 companies and 48 roles, each with seven ranks to climb",
            "7 interview minigames and 16 shift tasks whose rules re-roll every run",
            "Scores computed on the server from raw inputs, so a lying client can only score badly",
            "A home for every player: 7 house tiers, a furniture tycoon, pets and a changing room",
            "Season Pass, crews, city events, daily rewards and leaderboards",
            "Playable with a keyboard, a gamepad, or one-handed on a phone",
            "339 assertions run with Lune, including every minigame solved automatically",
          ],
          role: [
            "Wrote the design document: the economy, the hiring math, the 33 companies, monetization and the architecture",
            "Built the server and client in Luau with Rojo, with the server deciding every balance change",
            "Built the city, the houses and the items in Blender through a scripted pipeline",
            "Wrote the test suite that checks the game's numbers against the design document",
          ],
        },
      },
      knightrpg: {
        tagline: "3D action RPG with procedural worlds",
        why: "Games are where I push system design hardest — keeping combat, progression and generation working together without turning into spaghetti.",
        detail: {
          overview:
            "A 3D action RPG built in Godot where combat, progression, and procedural world generation work together in one playable experience.",
          description:
            "KnightRPG: Fractured Worlds is my most ambitious game project — a 3D action RPG where the world itself is part of the challenge. Instead of a fixed map, the game generates terrain and content procedurally so exploration stays fresh and the sense of discovery does not run out after the first hour.\n\nUnder the hood, multiple gameplay systems have to cooperate: real-time combat, character progression, inventory management, boss encounters, and the generation pipeline that feeds new areas into the world. Games are where I test my ability to design systems that stay readable as they grow — each feature connects to the others without turning the codebase into spaghetti.",
          features: [
            "Procedural world generation for ongoing exploration",
            "Real-time 3D combat with enemy encounters",
            "Character progression and inventory systems",
            "Boss battles with dedicated encounter logic",
            "Game systems orchestrated in GDScript on Godot",
          ],
          role: [
            "Designed and implemented procedural world generation",
            "Built combat, progression, and inventory systems",
            "Scripted boss encounters and core game logic in GDScript",
            "Integrated gameplay systems into a cohesive Godot project",
          ],
        },
      },
      cardgame: {
        tagline: "Real-time card game over a full-duplex connection",
        why: "It taught me how to keep shared game state consistent across clients when messages can arrive at any time from either side.",
        detail: {
          overview:
            "A two-player online card game where an Angular client and C# backend stay in sync through real-time, event-driven communication.",
          description:
            "This project explores what it takes to keep two players in sync during a live card game. Moves can come from either side at any moment, so the architecture has to handle concurrent updates without corrupting shared game state.\n\nThe front end is an Angular application that reacts to server events as they arrive. The back end is a C# MVC service that owns the authoritative game state and broadcasts changes to connected clients. The interesting engineering challenge was not just wiring up a connection — it was designing message flow so both players always see a consistent board, even when events race.",
          features: [
            "Two-player real-time card gameplay",
            "Event-driven, full-duplex client–server communication",
            "Authoritative game state on the C# MVC backend",
            "Responsive Angular UI that reacts to live updates",
            "Synchronized board state across both clients",
          ],
          role: [
            "Built the Angular front-end and game UI",
            "Implemented the C# MVC backend and game state logic",
            "Designed the real-time messaging flow between clients",
            "Ensured consistent shared state under concurrent updates",
          ],
        },
      },
    },
  },

  experience: {
    eyebrow: "Experience",
    items: {
      tutor: {
        role: "Computer science tutor",
        org: "Tuteur en informatique",
        period: "Recent",
        description:
          "Helped fellow students get unstuck on programming and software concepts, finding the explanation that finally made an idea click for each person.",
      },
      tennis: {
        role: "Captain / Ball Boy",
        org: "Omnium Banque Nationale Tennis Championship",
        period: "Leadership",
        description:
          "Led a team of ball boys at a professional tennis tournament — coordinating court rotations, schedules, and breaks to keep coverage balanced and the crew ready in a fast-paced environment.",
      },
      clerk: {
        role: "Office clerk",
        org: "AEM — Port of Montreal",
        period: "Logistics",
        description:
          "Kept daily operations organized and accurate in a fast logistics environment where small mistakes have real downstream cost.",
      },
      packer: {
        role: "Packer",
        org: "Costco",
        period: "Retail",
        description:
          "Worked shoulder-to-shoulder with a team to keep a high-volume operation moving while staying friendly with customers.",
      },
      sales: {
        role: "Salesperson",
        org: "Bureau en Gros (Staples)",
        period: "Retail",
        description:
          "Advised customers on products and helped them find the right fit — the same translation-between-people-and-tech I do when explaining code.",
      },
    },
  },

  education: {
    eyebrow: "Education",
    items: {
      bacc: {
        program: "Bachelor of Computer Science",
        school: "Université de Sherbrooke — Faculté des sciences",
        period: "In progress",
        description:
          "A 90-credit undergraduate degree on the co-op track, alternating study terms with paid work terms in industry. It builds on the technical diploma with deeper theory — algorithms, operating systems, distributed systems — and the software engineering process end to end.",
      },
      dec: {
        program: "Computer Science — Techniques de l'informatique",
        school: "Quebec, Canada",
        period: "In progress",
        description:
          "A hands-on technical program that covers software from the ground up. Most of what's in my projects section started as coursework here and kept going after the grade was in.",
      },
    },
  },

  events: {
    eyebrow: "Events & competitions",
    viewProject: "See the project",
    projectPage: "Public project page",
    items: {
      spaceApps2026: {
        name: "NASA Space Apps Challenge 2026",
        org: "Montreal local event",
        period: "Hackathon",
        result: "Winner out of 44 teams at the Montreal local event",
        highlights: [
          "Lunar Landing Site Navigator challenge",
          "Team project",
          "NASA terrain and SPICE data",
          "Global judging pending",
        ],
        badge: "Winner · Space Apps Montreal",
        badgeAria: "Won the NASA Space Apps Challenge 2026 Montreal local event, out of 44 teams. Go to the event.",
      },
      qollabIonq: {
        name: "Qollab × IonQ Global Quantum Hackathon",
        org: "Université de Sherbrooke node, online",
        period: "48-hour hackathon",
        result: "2nd of 14 projects at the Sherbrooke node",
        highlights: [
          "48-hour online build",
          "Team of two",
          "Python and Qiskit on Qollab",
          "Runs on IonQ's simulator",
        ],
        badge: "2nd · Qollab × IonQ",
        badgeAria: "2nd of 14 projects at the Sherbrooke node. Go to the event.",
      },
      cursorHackathon: {
        name: "Cursor Community Hackathon",
        org: "Botpress HQ, Montreal",
        period: "Hackathon",
        result: "4th of 10 teams",
        highlights: [
          "Three-hour build",
          "Team project",
          "Judged by a five-person jury",
        ],
      },
    },
  },

  contact: {
    eyebrow: "Contact",
    title: "Let's build something.",
    lead: "I'm looking for an internship or junior developer role. Email is the surest way to reach me — I read everything.",
    resume: "Download résumé",
    nameLabel: "Name",
    emailLabel: "Email",
    messageLabel: "Message",
    namePlaceholder: "Jane Recruiter",
    emailPlaceholder: "jane@company.com",
    messagePlaceholder: "A line about the role or project…",
    send: "Send message",
    subjectPrefix: "Portfolio — message from",
    someone: "someone",
  },

  footer: {
    role: "Software developer · Quebec, Canada",
    pages: "Pages",
    contact: "Contact",
    rights: "All rights reserved.",
    built: "Designed and built from scratch with Next.js, TypeScript & Tailwind CSS.",
  },

  switcher: {
    label: "Change language",
  },

  play: {
    eyebrow: "Play",
    headingLead: "Games I made",
    headingAccent: "for fun.",
    lead: "A break from the CV: short games I designed and coded, with 3D art made in Blender. Best with a keyboard; phones work too.",
    start: "Play",
    startAria: "Play {title}",
  },

  gameShell: {
    menu: "Menu",
    paused: "Paused",
    resume: "Resume",
    restart: "Restart level",
    howToPlay: "How to play",
    allGames: "All games",
    backToSite: "Back to the portfolio",
    loading: "Loading…",
    gotIt: "Let's go",
    keyboard: "Keyboard",
    touch: "Touch",
    rotate: "Turn your phone sideways for a bigger view.",
    playAnyway: "Play anyway",
  },

  contactDock: {
    button: "Contact me",
    title: "Let's talk.",
    lead: "Email is the quickest way to reach me.",
    copy: "Copy my email address",
    copied: "Address copied",
    write: "Write an email",
    form: "Or send a message",
  },

  notFound: {
    eyebrow: "Error 404",
    headingLead: "You seem to be",
    headingAccent: "lost.",
    lead: "This page doesn't exist, or it moved.",
    leadMuted: "Don't worry, I'll take you home.",
    home: "Take me home",
    play: "or play a game while you're here",
    caption: "Found on the sidewalk: one lost page.",
    imageAlt: "The 3D version of me crouching on an autumn sidewalk, lifting a cardboard box marked 404 with a puppy peeking out of it.",
  },

  games: {
    runFrancisco: {
      title: "Run, Francisco!",
      tagline: "A five-level chase through places from my CV.",
      description:
        "Outrun a swarm of bugs on campus, a ball machine at a tennis tournament, a forklift at the Port of Montreal, a snowplow in Old Quebec and, last of all, the deadline itself. The campus is a warm-up; after that, every level is hard.",
      meta: ["5 levels", "Keyboard or touch", "About 5 minutes"],
    },
  },
};
