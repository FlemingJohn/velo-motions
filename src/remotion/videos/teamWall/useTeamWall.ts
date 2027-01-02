import { Easing, interpolate, useCurrentFrame } from "remotion";
import type {
  AvatarStyle,
  AvatarTone,
  MemberCardState,
  TeamMemberItem,
} from "./TeamWall.interface";

export const TEAM_WALL_DURATION = 89;

const HERO_SLOT_INDEX = 5;

export const DEFAULT_TEAM_MEMBERS: TeamMemberItem[] = [
  {
    id: "maya-patel",
    name: "Maya Patel",
    role: "Product Designer",
    email: "maya@buildflow.io",
    handle: "@mayapatel",
    tone: "slate",
    avatarStyle: "monogram",
  },
  {
    id: "david-kim",
    name: "David Kim",
    role: "Staff Engineer",
    email: "david@buildflow.io",
    handle: "@davidkim",
    tone: "accent",
    avatarStyle: "silhouette",
  },
  {
    id: "hannah-brooks",
    name: "Hannah Brooks",
    role: "Growth Lead",
    email: "hannah@buildflow.io",
    handle: "@hbrooks",
    tone: "neutral",
    avatarStyle: "monogram",
  },
  {
    id: "tomas-rivera",
    name: "Tomas Rivera",
    role: "Backend Engineer",
    email: "tomas@buildflow.io",
    handle: "@trivera",
    tone: "warm",
    avatarStyle: "silhouette",
  },
  {
    id: "priya-nair",
    name: "Priya Nair",
    role: "Research Lead",
    email: "priya@buildflow.io",
    handle: "@priyanair",
    tone: "neutral",
    avatarStyle: "silhouette",
  },
  {
    id: "nora-lind",
    name: "Nora Lind",
    role: "Head of Design",
    email: "nora@buildflow.io",
    handle: "@noralind",
    tone: "primary",
    avatarStyle: "monogram",
  },
  {
    id: "samir-hassan",
    name: "Samir Hassan",
    role: "Frontend Engineer",
    email: "samir@buildflow.io",
    handle: "@samirh",
    tone: "slate",
    avatarStyle: "silhouette",
  },
  {
    id: "claire-bennett",
    name: "Claire Bennett",
    role: "Design Systems",
    email: "claire@buildflow.io",
    handle: "@cbennett",
    tone: "accent",
    avatarStyle: "monogram",
  },
  {
    id: "lucas-meyer",
    name: "Lucas Meyer",
    role: "Systems Architect",
    email: "lucas@buildflow.io",
    handle: "@lmeyer",
    tone: "warm",
    avatarStyle: "monogram",
  },
  {
    id: "grace-okafor",
    name: "Grace Okafor",
    role: "Product Manager",
    email: "grace@buildflow.io",
    handle: "@gokafor",
    tone: "primary",
    avatarStyle: "silhouette",
  },
  {
    id: "ethan-cole",
    name: "Ethan Cole",
    role: "Data Engineer",
    email: "ethan@buildflow.io",
    handle: "@ethancole",
    tone: "neutral",
    avatarStyle: "monogram",
  },
  {
    id: "mei-chen",
    name: "Mei Chen",
    role: "Mobile Engineer",
    email: "mei@buildflow.io",
    handle: "@meichen",
    tone: "slate",
    avatarStyle: "silhouette",
  },
  {
    id: "daniel-park",
    name: "Daniel Park",
    role: "Security Lead",
    email: "daniel@buildflow.io",
    handle: "@dpark",
    tone: "accent",
    avatarStyle: "silhouette",
  },
  {
    id: "sofia-alvarez",
    name: "Sofia Alvarez",
    role: "Content Designer",
    email: "sofia@buildflow.io",
    handle: "@salvarez",
    tone: "warm",
    avatarStyle: "monogram",
  },
  {
    id: "owen-grant",
    name: "Owen Grant",
    role: "DevOps Engineer",
    email: "owen@buildflow.io",
    handle: "@owengrant",
    tone: "primary",
    avatarStyle: "silhouette",
  },
  {
    id: "amina-yusuf",
    name: "Amina Yusuf",
    role: "Customer Ops",
    email: "amina@buildflow.io",
    handle: "@ayusuf",
    tone: "neutral",
    avatarStyle: "monogram",
  },
];

interface GridSlot {
  x: number;
  y: number;
  scale: number;
  baseBlur: number;
  endBlur: number;
  baseOpacity: number;
  endOpacity: number;
  parallax: number;
  floatX: number;
  floatY: number;
  zIndex: number;
}

const GRID_SLOTS: GridSlot[] = [
  { x: -724, y: -325, scale: 0.94, baseBlur: 2.2, endBlur: 3.1, baseOpacity: 0.78, endOpacity: 0.74, parallax: 0.14, floatX: 3, floatY: 4, zIndex: 10 },
  { x: -208, y: -325, scale: 0.96, baseBlur: 1.0, endBlur: 1.6, baseOpacity: 0.9, endOpacity: 0.87, parallax: 0.06, floatX: 2, floatY: 3, zIndex: 14 },
  { x: 308, y: -325, scale: 0.96, baseBlur: 1.1, endBlur: 1.8, baseOpacity: 0.89, endOpacity: 0.86, parallax: 0.07, floatX: 2, floatY: 3, zIndex: 14 },
  { x: 824, y: -325, scale: 1.06, baseBlur: 3.6, endBlur: 5.2, baseOpacity: 0.68, endOpacity: 0.64, parallax: 0.34, floatX: 5, floatY: 6, zIndex: 28 },

  { x: -516, y: -65, scale: 0.97, baseBlur: 0.8, endBlur: 1.35, baseOpacity: 0.92, endOpacity: 0.89, parallax: 0.05, floatX: 2, floatY: 2.5, zIndex: 16 },
  { x: 0, y: -65, scale: 1.13, baseBlur: 1.4, endBlur: 0, baseOpacity: 0.96, endOpacity: 1, parallax: 0, floatX: 0, floatY: 0, zIndex: 40 },
  { x: 516, y: -65, scale: 0.97, baseBlur: 0.85, endBlur: 1.45, baseOpacity: 0.92, endOpacity: 0.89, parallax: 0.06, floatX: 2, floatY: 2.5, zIndex: 16 },
  { x: 1032, y: -65, scale: 1.08, baseBlur: 3.9, endBlur: 5.6, baseOpacity: 0.66, endOpacity: 0.62, parallax: 0.38, floatX: 5, floatY: 6, zIndex: 30 },

  { x: -788, y: 195, scale: 0.95, baseBlur: 2.1, endBlur: 3.0, baseOpacity: 0.8, endOpacity: 0.76, parallax: 0.14, floatX: 3, floatY: 4, zIndex: 11 },
  { x: -272, y: 195, scale: 0.96, baseBlur: 0.95, endBlur: 1.55, baseOpacity: 0.91, endOpacity: 0.88, parallax: 0.06, floatX: 2, floatY: 3, zIndex: 15 },
  { x: 244, y: 195, scale: 0.96, baseBlur: 0.95, endBlur: 1.65, baseOpacity: 0.9, endOpacity: 0.87, parallax: 0.06, floatX: 2, floatY: 3, zIndex: 15 },
  { x: 760, y: 195, scale: 0.95, baseBlur: 2.0, endBlur: 2.8, baseOpacity: 0.81, endOpacity: 0.77, parallax: 0.15, floatX: 3, floatY: 4, zIndex: 12 },

  { x: -580, y: 455, scale: 1.03, baseBlur: 3.2, endBlur: 4.4, baseOpacity: 0.72, endOpacity: 0.68, parallax: 0.28, floatX: 4, floatY: 5, zIndex: 24 },
  { x: -64, y: 455, scale: 0.95, baseBlur: 1.8, endBlur: 2.4, baseOpacity: 0.84, endOpacity: 0.8, parallax: 0.12, floatX: 3, floatY: 3.5, zIndex: 13 },
  { x: 452, y: 455, scale: 0.95, baseBlur: 1.9, endBlur: 2.6, baseOpacity: 0.82, endOpacity: 0.78, parallax: 0.14, floatX: 3, floatY: 3.5, zIndex: 12 },
  { x: 968, y: 455, scale: 1.09, baseBlur: 4.1, endBlur: 5.8, baseOpacity: 0.64, endOpacity: 0.6, parallax: 0.4, floatX: 5, floatY: 6, zIndex: 32 },
];

const FALLBACK_TONES: AvatarTone[] = [
  "slate",
  "accent",
  "neutral",
  "warm",
  "primary",
];

function getInitials(name: string, provided?: string): string {
  if (provided && provided.trim().length > 0) {
    return provided.trim().slice(0, 2).toUpperCase();
  }
  const parts = name
    .trim()
    .split(/\s+/)
    .filter((part) => part.length > 0);
  if (parts.length === 0) {
    return "TM";
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getAvatarStyle(member: TeamMemberItem, index: number): AvatarStyle {
  if (member.avatarStyle) {
    return member.avatarStyle;
  }
  return index % 2 === 0 ? "monogram" : "silhouette";
}

function getAvatarTone(member: TeamMemberItem, index: number): AvatarTone {
  if (member.tone) {
    return member.tone;
  }
  if (index === HERO_SLOT_INDEX) {
    return "primary";
  }
  return FALLBACK_TONES[index % FALLBACK_TONES.length];
}

export function useTeamWall(members?: TeamMemberItem[]) {
  const frame = useCurrentFrame();
  const sourceMembers =
    members && members.length > 0 ? members : DEFAULT_TEAM_MEMBERS;

  const linearProgress = interpolate(
    frame,
    [0, TEAM_WALL_DURATION - 1],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const easedProgress = interpolate(
    frame,
    [0, TEAM_WALL_DURATION - 1],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 0.92, 0.24, 1),
    }
  );

  const glide = easedProgress * 0.78 + linearProgress * 0.22;

  const focusLock = interpolate(frame, [0, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const wallScale = interpolate(glide, [0, 1], [1.18, 0.99]);
  const panX = interpolate(glide, [0, 1], [-46, 10]);
  const panY = interpolate(glide, [0, 1], [52, -12]);

  const cards: MemberCardState[] = GRID_SLOTS.map((slot, index) => {
    const member = sourceMembers[index % sourceMembers.length];
    const isHero = index === HERO_SLOT_INDEX;

    const parallaxX = panX * slot.parallax * 1.9;
    const parallaxY = panY * slot.parallax * 1.9;
    const phase = (frame / TEAM_WALL_DURATION) * Math.PI * 2 + index * 1.37;
    const driftX = Math.cos(phase) * slot.floatX;
    const driftY = Math.sin(phase) * slot.floatY;

    const blurWave = isHero
      ? 0
      : Math.sin((frame / TEAM_WALL_DURATION) * Math.PI * 1.4 + index * 0.72) *
        0.32;

    const rawBlur = isHero
      ? interpolate(focusLock, [0, 1], [slot.baseBlur, slot.endBlur])
      : interpolate(glide, [0, 1], [slot.baseBlur, slot.endBlur]) + blurWave;

    const scalePulse = isHero
      ? interpolate(focusLock, [0, 1], [slot.scale - 0.03, slot.scale])
      : slot.scale + interpolate(glide, [0, 1], [0.02, -0.01]);

    const opacity = isHero
      ? interpolate(focusLock, [0, 1], [slot.baseOpacity, slot.endOpacity])
      : interpolate(glide, [0, 1], [slot.baseOpacity, slot.endOpacity]);

    const contact =
      member.email && member.email.trim().length > 0
        ? member.email.trim()
        : member.handle;
    const secondaryLine =
      member.email && member.email.trim().length > 0 ? member.handle : "";

    return {
      key: `${member.id ?? member.name}-${index}`,
      name: member.name,
      role: member.role,
      contact,
      secondaryLine,
      initials: getInitials(member.name, member.initials),
      tone: getAvatarTone(member, index),
      avatarStyle: getAvatarStyle(member, index),
      x: Number((slot.x + parallaxX + driftX).toFixed(2)),
      y: Number((slot.y + parallaxY + driftY).toFixed(2)),
      scale: Number(scalePulse.toFixed(4)),
      blurPx: Number(Math.max(0, rawBlur).toFixed(2)),
      opacity: Number(Math.min(1, Math.max(0, opacity)).toFixed(3)),
      zIndex: slot.zIndex,
      isHero,
    };
  });

  return {
    wallScale: Number(wallScale.toFixed(4)),
    panX: Number(panX.toFixed(2)),
    panY: Number(panY.toFixed(2)),
    cards,
  };
}
