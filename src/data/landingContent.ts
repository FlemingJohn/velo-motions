import { VIDEO_TEMPLATES } from "@/remotion/registry";

const GITHUB_URL = "https://github.com/FlemingJohn/velo-motions";
const SCENE_COUNT = String(VIDEO_TEMPLATES.length);

export const landingContent = {
  announcement: {
    text: `${SCENE_COUNT} standalone 1080p motion scenes ready for hackathon demos`,
    linkLabel: "Browse",
    href: "/templates",
  },
  navbar: {
    brandName: "Velo Motions",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Workflow", href: "/#workflow" },
      { label: "Speed", href: "/#speed" },
      { label: "Templates", href: "/templates", badge: SCENE_COUNT },
    ],
    githubUrl: GITHUB_URL,
    primaryAction: "Explore",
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
  tools: [
    { label: "Remotion", icon: "remotion" as const },
    { label: "Next.js", icon: "nextjs" as const },
    { label: "React", icon: "react" as const },
    { label: "TypeScript", icon: "typescript" as const },
    { label: "Hackathons", icon: "hackathons" as const },
  ],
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
        "Use short 2 to 7 second standalone scenes instead of recording messy screen captures.",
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
      visualKind: "timeline" as const,
      flipped: false,
    },
    {
      id: "quality",
      heading: "Code-first motion that stays clean",
      description:
        "Every scene is plain React and separate CSS modules with predictable frame timing and zero timeline drift.",
      buttonLabel: "Check speed",
      buttonHref: "/#speed",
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
      visualKind: "code" as const,
      flipped: true,
    },
  ],
  speed: {
    heading: "Demo day quality at hackathon speed",
    description:
      "Replace hours of keyframing in video editors with reusable Remotion scenes driven by clean typed props.",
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
      "Jump straight into any category in the template gallery or expand from the 103 reference blueprints.",
    items: [
      {
        title: "Openers",
        description: "Hooks, word wheels & logo reveals.",
        tone: "green" as const,
        visual: "opener" as const,
        href: "/templates?role=Opener",
      },
      {
        title: "Feature Scenes",
        description: "Orbits, stats, walls & UI beats.",
        tone: "blue" as const,
        visual: "feature" as const,
        href: "/templates?role=Feature",
      },
      {
        title: "Problem Beats",
        description: "3D tilted UI & question cues.",
        tone: "red" as const,
        visual: "problem" as const,
        href: "/templates?role=Problem",
      },
      {
        title: "Transitions",
        description: "Dials, toggles, docks & snaps.",
        tone: "purple" as const,
        visual: "transition" as const,
        href: "/templates?role=Transition",
      },
      {
        title: "AI Chat & Agents",
        description: "Streamed replies, checklists & CLI.",
        tone: "teal" as const,
        visual: "chat" as const,
        href: "/templates?role=Feature",
      },
      {
        title: "Ending CTA",
        description: "Brand mark & cursor-clicked outro.",
        tone: "amber" as const,
        visual: "ending" as const,
        href: "/templates?role=Ending",
      },
    ],
  },
  footer: {
    brandName: "Velo Motions",
    tagline: "Fast, modular hackathon demo videos built with Remotion.",
    githubUrl: GITHUB_URL,
    columns: [
      {
        heading: "Explore",
        links: [
          { label: "Home", href: "/" },
          { label: "Templates", href: "/templates" },
          { label: "Features", href: "/#features" },
          { label: "Workflow", href: "/#workflow" },
          { label: "Speed", href: "/#speed" },
        ],
      },
      {
        heading: "Categories",
        links: [
          { label: "Openers", href: "/templates?role=Opener" },
          { label: "Problems", href: "/templates?role=Problem" },
          { label: "Transitions", href: "/templates?role=Transition" },
          { label: "Features", href: "/templates?role=Feature" },
          { label: "Endings", href: "/templates?role=Ending" },
        ],
      },
      {
        heading: "Project",
        links: [
          { label: "GitHub", href: GITHUB_URL, external: true },
          {
            label: "Contributing",
            href: `${GITHUB_URL}/blob/main/CONTRIBUTING.md`,
            external: true,
          },
          {
            label: "README",
            href: `${GITHUB_URL}/blob/main/README.md`,
            external: true,
          },
          {
            label: "MIT License",
            href: `${GITHUB_URL}/blob/main/LICENSE`,
            external: true,
          },
        ],
      },
    ],
  },
};
