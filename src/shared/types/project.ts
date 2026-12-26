import { z } from "zod";

export const brandSchema = z.object({
  productName: z.string(),
  tagline: z.string(),
  primaryColor: z.string(),
  accentColor: z.string(),
  backgroundColor: z.string(),
  cardColor: z.string(),
  textColor: z.string(),
  secondaryTextColor: z.string(),
  logoUrl: z.string().optional(),
});

export const heroShowcaseDataSchema = z.object({
  firstHeadline: z.string(),
  secondHeadline: z.string(),
  screenshotUrl: z.string().optional(),
});

export const wordWheelDataSchema = z.object({
  fixedPrefix: z.string(),
  words: z.array(z.string()).min(1),
  selectedIndex: z.number().int().nonnegative().optional(),
});

export const uiHover3DDataSchema = z.object({
  windowLabel: z.string().optional(),
});

export const wordToSentenceTypingDataSchema = z.object({
  leadWord: z.string(),
  fullSentence: z.string(),
});

export const agentTerminalDataSchema = z.object({
  windowTitle: z.string(),
  statusLabel: z.string(),
  command: z.string(),
  outputLines: z.array(z.string()).min(1),
});

export const aiChatReplyDataSchema = z.object({
  userPrompt: z.string(),
  replyTitle: z.string(),
  bullets: z.array(z.string()).min(1),
  closingLine: z.string(),
  followUpMessage: z.string(),
});

export const statRollDataSchema = z.object({
  prefixText: z.string(),
  targetValue: z.number(),
  suffix: z.string().optional(),
  trailingText: z.string().optional(),
});

export const notificationPopDataSchema = z.object({
  badgeCount: z.number().int().nonnegative(),
  title: z.string(),
  body: z.string(),
  timeLabel: z.string(),
});

export const fullStopDataSchema = z.object({
  text: z.string(),
});

export const callToActionDataSchema = z.object({
  buttonLabel: z.string(),
  bottomText: z.string().optional(),
});

export const heroShowcasePropsSchema = heroShowcaseDataSchema.extend({
  brand: brandSchema,
});

export const wordWheelPropsSchema = wordWheelDataSchema.extend({
  brand: brandSchema,
});

export const uiHover3DPropsSchema = uiHover3DDataSchema.extend({
  brand: brandSchema,
});

export const wordToSentenceTypingPropsSchema =
  wordToSentenceTypingDataSchema.extend({
    brand: brandSchema,
  });

export const agentTerminalPropsSchema = agentTerminalDataSchema.extend({
  brand: brandSchema,
});

export const aiChatReplyPropsSchema = aiChatReplyDataSchema.extend({
  brand: brandSchema,
});

export const statRollPropsSchema = statRollDataSchema.extend({
  brand: brandSchema,
});

export const notificationPopPropsSchema = notificationPopDataSchema.extend({
  brand: brandSchema,
});

export const fullStopPropsSchema = fullStopDataSchema.extend({
  brand: brandSchema,
});

export const callToActionPropsSchema = callToActionDataSchema.extend({
  brand: brandSchema,
});

export const sceneSchema = z.discriminatedUnion("templateName", [
  z.object({
    id: z.string(),
    templateName: z.literal("hero-showcase"),
    durationInFrames: z.number().int().positive(),
    data: heroShowcaseDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("word-wheel"),
    durationInFrames: z.number().int().positive(),
    data: wordWheelDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("3d-ui-hover"),
    durationInFrames: z.number().int().positive(),
    data: uiHover3DDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("word-to-sentence-typing"),
    durationInFrames: z.number().int().positive(),
    data: wordToSentenceTypingDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("agent-terminal"),
    durationInFrames: z.number().int().positive(),
    data: agentTerminalDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("ai-chat-reply"),
    durationInFrames: z.number().int().positive(),
    data: aiChatReplyDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("stat-roll"),
    durationInFrames: z.number().int().positive(),
    data: statRollDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("notification-pop"),
    durationInFrames: z.number().int().positive(),
    data: notificationPopDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("full-stop"),
    durationInFrames: z.number().int().positive(),
    data: fullStopDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("call-to-action"),
    durationInFrames: z.number().int().positive(),
    data: callToActionDataSchema,
  }),
]);

export const videoProjectSchema = z.object({
  fps: z.number().int().positive(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  brand: brandSchema,
  scenes: z.array(sceneSchema).min(1),
});

export type Brand = z.infer<typeof brandSchema>;
export type HeroShowcaseData = z.infer<typeof heroShowcaseDataSchema>;
export type WordWheelData = z.infer<typeof wordWheelDataSchema>;
export type UiHover3DData = z.infer<typeof uiHover3DDataSchema>;
export type WordToSentenceTypingData = z.infer<
  typeof wordToSentenceTypingDataSchema
>;
export type AgentTerminalData = z.infer<typeof agentTerminalDataSchema>;
export type AiChatReplyData = z.infer<typeof aiChatReplyDataSchema>;
export type StatRollData = z.infer<typeof statRollDataSchema>;
export type NotificationPopData = z.infer<typeof notificationPopDataSchema>;
export type FullStopData = z.infer<typeof fullStopDataSchema>;
export type CallToActionData = z.infer<typeof callToActionDataSchema>;
export type VideoScene = z.infer<typeof sceneSchema>;
export type VideoProject = z.infer<typeof videoProjectSchema>;
