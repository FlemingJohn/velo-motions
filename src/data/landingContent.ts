export const landingContent = {
  announcement: {
    text: "Introducing Velo Motions: Turn hackathon apps into launch videos.",
    linkLabel: "Learn more",
    href: "/templates",
  },
  navbar: {
    brandName: "Velo Motions",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Workflow", href: "/#workflow" },
      { label: "Speed", href: "/#speed" },
      { label: "Templates", href: "/templates" },
    ],
    secondaryAction: "CLI Docs",
    secondaryHref: "/#workflow",
    primaryAction: "Get started",
    primaryHref: "/templates",
  },
  hero: {
    eyebrow: "REMOTION MOTION ENGINE",
    headlineLineOne: "Velo Motions:",
    headlineLineTwo: "built for demo day",
    subtitle:
      "Turn any hackathon project into clean, modular product motion videos without touching a timeline.",
    primaryLabel: "Explore templates",
    primaryHref: "/templates",
    secondaryLabel: "How it works",
    secondaryHref: "/#workflow",
    promptPlaceholder: "Drop your project link or pick a scene template...",
    promptChips: [
      "30 Openers",
      "57 Feature Scenes",
      "12 Transitions",
      "1080p Export",
    ],
  },
  tools: ["Remotion", "Next.js", "React", "TypeScript", "Hackathons"],
  features: {
    heading: "Built for builders, ready for judges",
    items: [
      {
        id: "modular",
        title: "Modular scene components",
        description:
          "Every video scene lives in its own folder with sub-components, styles, and motion hooks.",
        visual: "bars" as const,
      },
      {
        id: "brand",
        title: "Instant brand matching",
        description:
          "Swap logo, product name, colors, and headlines across every scene from one data object.",
        visual: "dots" as const,
      },
      {
        id: "export",
        title: "Fast 1080p exports",
        description:
          "Preview inside Remotion Studio and render sharp H.264 MP4 videos ready to play on stage.",
        visual: "globe" as const,
      },
    ],
  },
  showcases: [
    {
      id: "workflow",
      heading: "For every beat of your demo video",
      description:
        "Combine short 2 to 7 second scenes into a tight pitch reel instead of recording messy screen captures.",
      buttonLabel: "See scene list",
      buttonHref: "/templates",
      points: [
        {
          title: "Opening hooks",
          detail: "Logo reveals, typing prompt bars, and rising app windows.",
        },
        {
          title: "Feature walkthroughs",
          detail: "AI chat replies, terminal output, and 3D dashboard cards.",
        },
        {
          title: "Clean endings",
          detail: "Brand lockup with a cursor-clicked call to action button.",
        },
      ],
      previewLabel:
        "Hero Showcase, AI Chat Reply, Agent Terminal, and Call to Action ready to chain in sequence.",
      flipped: false,
    },
    {
      id: "quality",
      heading: "Code-first motion that stays clean",
      description:
        "Every scene is plain React and separate CSS modules with predictable frame timing and zero timeline drift.",
      buttonLabel: "Check speed",
      buttonHref: "#speed",
      points: [
        {
          title: "Zero inline styles",
          detail: "All visual styling lives in dedicated CSS module files.",
        },
        {
          title: "Zero heavy homepage",
          detail: "No video player loads on the landing page, keeping startup fast.",
        },
        {
          title: "Simple naming",
          detail: "Readable folders so teammates can edit scenes in minutes.",
        },
      ],
      previewLabel:
        "npm run studio opens your scene library. npm run render -- <Scene> out/<name>.mp4 exports any clip.",
      flipped: true,
    },
  ],
  speed: {
    heading: "Demo day quality at hackathon speed",
    description:
      "Replace hours of keyframing in video editors with reusable Remotion scenes driven by one JSON project.",
    buttonLabel: "View templates",
    buttonHref: "/templates",
    statValue: "10x",
    statLabel: "Faster than manual editing",
    points: [
      {
        title: "Reusable blueprints",
        detail: "103 reference clips mapped into 5 clear story roles.",
      },
      {
        title: "Consistent frame rate",
        detail: "Clean 30fps motion curves rendered deterministically.",
      },
      {
        title: "One command export",
        detail: "Update copy and re-render the final MP4 in seconds.",
      },
    ],
  },
  useCases: {
    heading: "Every scene role powered by modular motion",
    subtitle:
      "Start with our starter scenes and expand directly from the 103 downloaded template blueprints.",
    items: [
      {
        title: "Openers",
        description: "30 clips for hooks, logo reveals, and search bar intros.",
        tone: "green" as const,
      },
      {
        title: "Feature Scenes",
        description: "57 clips for product UI, charts, cards, and highlights.",
        tone: "blue" as const,
      },
      {
        title: "Problem Beats",
        description: "3 clips for 3D page hovers, app stacks, and chat cues.",
        tone: "red" as const,
      },
      {
        title: "Transitions",
        description: "12 clips for counters, loading states, and whip cuts.",
        tone: "purple" as const,
      },
      {
        title: "AI Chat & Agents",
        description: "Streamed replies, checklists, and terminal sequences.",
        tone: "teal" as const,
      },
      {
        title: "Ending CTA",
        description: "Brand mark and cursor-clicked button to close your pitch.",
        tone: "amber" as const,
      },
    ],
  },
  footer: {
    brandName: "Velo Motions",
    tagline: "Fast, modular hackathon demo videos built with Remotion.",
    columns: [
      {
        heading: "Product",
        links: [
          { label: "Features", href: "#features" },
          { label: "Workflow", href: "#workflow" },
          { label: "Speed", href: "#speed" },
          { label: "Templates", href: "#templates" },
        ],
      },
      {
        heading: "Engine",
        links: [
          { label: "Hero Showcase", href: "#templates" },
          { label: "Call to Action", href: "#templates" },
          { label: "Remotion Studio", href: "#workflow" },
          { label: "MP4 Render", href: "#speed" },
        ],
      },
      {
        heading: "Project",
        links: [
          { label: "Open Source", href: "#features" },
          { label: "Hackathon Kit", href: "#workflow" },
          { label: "Documentation", href: "#quality" },
        ],
      },
    ],
  },
};
