// Work experience, newest first: a card on the home page and a page at
// /work/<slug>. Everything here comes from Michael: leave a field out rather
// than guess.
//
//   slug, title, company, type, date, logo, href (the company site)
//   summary  the one-line statement on the home card
//   color    the card's background (the company's brand colour)
//   mockup   the devices on the card and the page's hero:
//            { type: "laptop", screen } or { type: "phones", screens: [l, r] }
//            Screens are pre-skewed to sit in the device frames (exported
//            from the Figma file), under public/work/<slug>/.
//   intro    the paragraph under the page title
//   stack    tools, listed in the page's meta strip
//   facts    [{ value, label }] outcome numbers (real ones only)
//   blocks   the page body (shapes in _components/casestudy/Blocks.jsx).
//            Images that aren't in public/ yet are left out of the built
//            site and shown as "screenshot needed" frames in development.
export const workExperience = [
  {
    slug: "avante-io",
    title: "Forward Deployed Engineer",
    company: "Avante IO",
    type: "Co-op",
    date: "Aug 2026 - Dec 2026",
    logo: "/logos/experience/avante.png",
    href: "https://www.avante.io/",
    summary:
      "Designing client workflow architectures and building full-stack React, TypeScript & Django prototypes and agentic automations, iterating with founders and clients.",
    color: "#000000",
    mockup: { type: "laptop", screen: "/work/avante-io/screen.webp" },
    intro:
      "Client-facing engineering: working out how a team actually operates, then building the workflow, automation or tool that fits.",
    stack: ["React", "TypeScript", "Django", "Playwright", "Attio", "Hunter"],
    blocks: [
      {
        type: "callout",
        tone: "soon",
        title: "Full breakdown coming soon",
        body: "I'm still in this co-op, so a proper case study will go up once it wraps up in December. For now, here's what I've been working on so far.",
      },
      {
        type: "projects",
        heading: "What I've worked on",
        items: [
          {
            id: "agentic-workflows",
            name: "Agentic client and outreach workflows",
            tagline: "Attio + Hunter + internal repositories",
            objective:
              "Improve and automate how potential clients are identified and reached, particularly legal firms that match the ideal customer profile and could benefit from workflow automation services.",
            mine: [
              "Connected Attio, Hunter and internal GitHub repository resources into one workflow.",
              "Improved how prospects are discovered and researched.",
              "Automated parts of the client acquisition and outreach process.",
            ],
            stack: ["Attio", "Hunter", "GitHub"],
          },
          {
            id: "model-tuning",
            name: "Tuning a model for US tariff benchmarking",
            status: "In progress",
            objective:
              "Help evaluate and improve an untuned model so it can approach Claude-level performance on US tariff benchmarking at a fraction of the cost.",
            note: "Still ongoing: the case study, with results, will follow once it's finished.",
          },
          {
            id: "metadoc",
            name: "Caboodle AI: MetaDoc parser",
            tagline: "AI-powered document parsing",
            objective:
              "MetaDoc is an AI-powered document parser. My work on it was maintenance and quality: fixing bugs, making improvements and automating how the product is tested.",
            team: "The product and its codebase were already in place when I joined; the parser itself is the team's work.",
            mine: [
              "Fixed bugs and made improvements in the existing codebase.",
              "Built a Playwright test that automates MetaDoc's testing process.",
            ],
            stack: ["Playwright"],
          },
        ],
      },
    ],
  },
  {
    slug: "parkusher",
    title: "Software Engineer",
    company: "ParkUsher",
    type: "Co-op",
    date: "Jan 2026 - Apr 2026",
    logo: "/logos/experience/parkusher.png",
    href: "https://www.parkusher.app/",
    summary:
      "Shipped React Native + TypeScript features and Node.js/Fastify APIs for 10k+ users, improving task completion by 18% and cutting load times by 30%.",
    color: "#2db490",
    mockup: {
      type: "phones",
      screens: [
        "/work/parkusher/screen-map.webp",
        "/work/parkusher/screen-splash.webp",
      ],
    },
    intro:
      "Mobile development and product improvements on the ParkUsher app: turning designs into working screens on Android and iOS, improving existing interfaces and shipping seasonal and partner features.",
    stack: ["React Native", "TypeScript", "Node.js", "Fastify", "Figma", "GitHub"],
    facts: [
      { value: "10k+", label: "people using the app" },
      { value: "+18%", label: "task completion" },
      { value: "-30%", label: "load times" },
    ],
    blocks: [
      {
        type: "text",
        heading: "What I worked on",
        body: [
          "Most of my time went into the mobile app, in React Native and TypeScript: building new screens and improving interfaces that were already live, with some light work on the Node.js/Fastify APIs behind them.",
        ],
      },
      {
        type: "featureGrid",
        heading: "Highlights",
        items: [
          {
            title: "The updated parking sheet",
            body: "The screens and logic for the updated parking sheet, which shows parking availability in every case: paid or not paid, allowed or not allowed, and the times. At the end of my term I walked the whole team through the designs and logic I'd implemented.",
            src: "/work/parkusher/screen-map.webp",
            alt: "The parking sheet in the ParkUsher app, showing that parking is allowed and when you may need to pay",
            frame: "phone",
          },
          {
            title: "Seasonal promotions",
            body: "Built seasonal additions to the app, including the Spring Sale promotional banners.",
            src: "/work/parkusher/spring-sale.png",
            alt: "Spring Sale promotional banner in the ParkUsher app",
            frame: "phone",
          },
          {
            title: "Leo integration",
            body: "Contributed to an integration with Leo, a carsharing brand.",
            src: "/work/parkusher/leo.png",
            alt: "Leo carsharing integration in the ParkUsher app",
            frame: "phone",
          },
          {
            title: "Labelling data for the parking-sign model",
            body: "Labelled parking-sign images for an AI model: marking parking restrictions, time limits, parking types and whether parking is permitted. That was a contribution to the data annotation; I didn't build or train the model.",
          },
        ],
      },
      {
        type: "callout",
        tone: "lesson",
        title: "The hard parts",
        body: [
          "It was my first time finding my way around a much larger codebase, working out which files I actually needed. I got the hang of it through exposure, and with help from AI agents.",
          "My employer's feedback was to not be afraid to reach out with questions when I'm stuck, instead of taking longer to figure it out on my own, and to offer follow-up ideas and implementations on my tickets. They didn't hold it against me: I was the only intern that term, so there was limited collaboration.",
        ],
      },
      {
        type: "callout",
        title: "A small lesson in pull requests",
        body: "I learned how # works in pull requests (it references issues and other PRs), and to stop writing things like \"fix #1\" and \"fix #2\" in mine.",
      },
      {
        type: "reflection",
        learned: [
          "Mobile development on Android and iOS.",
          "React and UI practices, and turning Figma designs into code.",
          "The morning stand-up format at a startup.",
          "Labelling training data for an AI model.",
          "Some exposure to backend APIs.",
          "Collaborating on GitHub through pull requests.",
        ],
        differently:
          "I'd be more proactive about offering my own suggestions to build on top of a ticket, instead of only being thorough with the ticket I was given. Otherwise, the designs and the AI labelling went smoothly.",
      },
    ],
  },
  {
    slug: "ipserlab",
    title: "Software Engineer",
    company: "IpserLab",
    type: "Internship",
    date: "May 2025 - Aug 2025",
    logo: "/logos/experience/ipserlab.jpg",
    href: "https://ipserlab.com",
    summary:
      "Built React + TypeScript features for early-stage MVPs and led Agile sprints as acting Product Manager, improving feature turnaround time by 15%.",
    color: "#52519e",
    mockup: { type: "laptop", screen: "/work/ipserlab/screen.webp" },
    intro:
      "My first internship, at a startup foundry. I mainly worked for one of its startups, TectraLabs, on its landing page, and got a first look at how products and teams are run.",
    stack: ["React", "TypeScript"],
    facts: [{ value: "15%", label: "faster feature turnaround" }],
    blocks: [
      {
        type: "media",
        src: "/work/ipserlab/landing.png",
        alt: "The TectraLabs landing page built at IpserLab",
        caption: "The landing page I built for TectraLabs.",
      },
      {
        type: "featureGrid",
        heading: "What I did",
        items: [
          {
            title: "Website development",
            body: "Built front-end features in React and TypeScript, mostly for the startup's landing page, and uploaded the React build to the server.",
          },
          {
            title: "Running sprints",
            body: "Stepped in as acting Product Manager, running sprint meetings when other team members were unavailable.",
          },
          {
            title: "Project coordination",
            body: "Took part in the discussions about how projects were run and coordinated.",
          },
          {
            title: "Leadership sessions",
            body: "Attended leadership and professional development sessions led by the organisation's president, covering product management and workplace leadership.",
          },
        ],
      },
      {
        type: "callout",
        tone: "lesson",
        title: "Standing in as acting PM",
        body: "Some team members were absent or didn't show up to meetings, so I stood in as acting Product Manager and learned the sprint method along the way. It went smoothly overall, since there weren't many people to keep tabs on.",
      },
      {
        type: "reflection",
        learned: [
          "Product management and leadership practices.",
          "Uploading a React build to a server.",
          "Designing a landing page.",
        ],
        differently:
          "I'd have taken the chance to contribute to the foundry's other startups at different times. I drifted along with my main startup and only worked on its landing page.",
      },
    ],
  },
];

export const findWork = (slug) => workExperience.find((w) => w.slug === slug);
