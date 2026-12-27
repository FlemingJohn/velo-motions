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

export const logoUnfoldDataSchema = z.object({
  wordmark: z.string().optional(),
});

export const heroShowcaseDataSchema = z.object({
  firstHeadline: z.string(),
  secondHeadline: z.string(),
  screenshotUrl: z.string().optional(),
});

export const wordPulseDataSchema = z.object({
  words: z.array(z.string()).min(1),
});

export const wordWheelDataSchema = z.object({
  fixedPrefix: z.string(),
  words: z.array(z.string()).min(1),
  selectedIndex: z.number().int().nonnegative().optional(),
});

export const buttonWordDataSchema = z.object({
  beforeWord: z.string(),
  buttonWord: z.string(),
  afterWord: z.string().optional(),
});

export const uiHover3DDataSchema = z.object({
  windowLabel: z.string().optional(),
});

export const closeTheTabsDataSchema = z.object({
  activeTabLabel: z.string().optional(),
  otherTabs: z.array(z.string()).optional(),
});

export const wordToSentenceTypingDataSchema = z.object({
  leadWord: z.string(),
  fullSentence: z.string(),
});

export const singleCommandLineDataSchema = z.object({
  headline: z.string(),
  command: z.string(),
});

export const agentTerminalDataSchema = z.object({
  windowTitle: z.string(),
  statusLabel: z.string(),
  command: z.string(),
  outputLines: z.array(z.string()).min(1),
});

export const checklistStepSchema = z.object({
  title: z.string(),
  detail: z.string().optional(),
  badge: z.string().optional(),
});

export const aiChecklistDataSchema = z.object({
  headerText: z.string(),
  steps: z.array(checklistStepSchema).min(1),
  summaryText: z.string(),
});

export const verticalLabelPopInDataSchema = z.object({
  headline: z.string(),
  labels: z.array(z.string()).min(1),
});

export const aiChatReplyDataSchema = z.object({
  userPrompt: z.string(),
  replyTitle: z.string(),
  bullets: z.array(z.string()).min(1),
  closingLine: z.string(),
  followUpMessage: z.string(),
});

export const chatMessageSchema = z.object({
  sender: z.string(),
  text: z.string(),
  isBrand: z.boolean(),
});

export const chatConversationDataSchema = z.object({
  messages: z.array(chatMessageSchema).min(1),
});

export const featureWallDataSchema = z.object({
  features: z.array(z.string()).min(1),
});

export const decodeDropDataSchema = z.object({
  sentence: z.string(),
  focusWord: z.string(),
});

export const letterSnapDataSchema = z.object({
  word: z.string(),
  caption: z.string().optional(),
});

export const statRollDataSchema = z.object({
  prefixText: z.string(),
  targetValue: z.number(),
  suffix: z.string().optional(),
  trailingText: z.string().optional(),
});

export const dialInDataSchema = z.object({
  targetValue: z.number(),
  unit: z.string().optional(),
  prefixText: z.string().optional(),
  suffixText: z.string().optional(),
});

export const avatarStatLineDataSchema = z.object({
  statLine: z.string(),
  avatarCount: z.number().int().positive().optional(),
});

export const echoWordDataSchema = z.object({
  echoWord: z.string(),
  finalLabel: z.string(),
});

export const notificationPopDataSchema = z.object({
  badgeCount: z.number().int().nonnegative(),
  title: z.string(),
  body: z.string(),
  timeLabel: z.string(),
});

export const dockLiftDataSchema = z.object({
  caption: z.string().optional(),
});

export const logoToggleDataSchema = z.object({
  label: z.string().optional(),
});

export const fullStopDataSchema = z.object({
  text: z.string(),
});

export const callToActionDataSchema = z.object({
  buttonLabel: z.string(),
  bottomText: z.string().optional(),
});

export const logoUnfoldPropsSchema = logoUnfoldDataSchema.extend({
  brand: brandSchema,
});

export const heroShowcasePropsSchema = heroShowcaseDataSchema.extend({
  brand: brandSchema,
});

export const wordPulsePropsSchema = wordPulseDataSchema.extend({
  brand: brandSchema,
});

export const wordWheelPropsSchema = wordWheelDataSchema.extend({
  brand: brandSchema,
});

export const buttonWordPropsSchema = buttonWordDataSchema.extend({
  brand: brandSchema,
});

export const uiHover3DPropsSchema = uiHover3DDataSchema.extend({
  brand: brandSchema,
});

export const closeTheTabsPropsSchema = closeTheTabsDataSchema.extend({
  brand: brandSchema,
});

export const wordToSentenceTypingPropsSchema =
  wordToSentenceTypingDataSchema.extend({
    brand: brandSchema,
  });

export const singleCommandLinePropsSchema = singleCommandLineDataSchema.extend({
  brand: brandSchema,
});

export const agentTerminalPropsSchema = agentTerminalDataSchema.extend({
  brand: brandSchema,
});

export const aiChecklistPropsSchema = aiChecklistDataSchema.extend({
  brand: brandSchema,
});

export const verticalLabelPopInPropsSchema =
  verticalLabelPopInDataSchema.extend({
    brand: brandSchema,
  });

export const aiChatReplyPropsSchema = aiChatReplyDataSchema.extend({
  brand: brandSchema,
});

export const chatConversationPropsSchema = chatConversationDataSchema.extend({
  brand: brandSchema,
});

export const featureWallPropsSchema = featureWallDataSchema.extend({
  brand: brandSchema,
});

export const decodeDropPropsSchema = decodeDropDataSchema.extend({
  brand: brandSchema,
});

export const letterSnapPropsSchema = letterSnapDataSchema.extend({
  brand: brandSchema,
});

export const statRollPropsSchema = statRollDataSchema.extend({
  brand: brandSchema,
});

export const dialInPropsSchema = dialInDataSchema.extend({
  brand: brandSchema,
});

export const avatarStatLinePropsSchema = avatarStatLineDataSchema.extend({
  brand: brandSchema,
});

export const echoWordPropsSchema = echoWordDataSchema.extend({
  brand: brandSchema,
});

export const notificationPopPropsSchema = notificationPopDataSchema.extend({
  brand: brandSchema,
});

export const dockLiftPropsSchema = dockLiftDataSchema.extend({
  brand: brandSchema,
});

export const logoTogglePropsSchema = logoToggleDataSchema.extend({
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
    templateName: z.literal("logo-unfold"),
    durationInFrames: z.number().int().positive(),
    data: logoUnfoldDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("hero-showcase"),
    durationInFrames: z.number().int().positive(),
    data: heroShowcaseDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("word-pulse"),
    durationInFrames: z.number().int().positive(),
    data: wordPulseDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("word-wheel"),
    durationInFrames: z.number().int().positive(),
    data: wordWheelDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("button-word"),
    durationInFrames: z.number().int().positive(),
    data: buttonWordDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("3d-ui-hover"),
    durationInFrames: z.number().int().positive(),
    data: uiHover3DDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("close-the-tabs"),
    durationInFrames: z.number().int().positive(),
    data: closeTheTabsDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("word-to-sentence-typing"),
    durationInFrames: z.number().int().positive(),
    data: wordToSentenceTypingDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("single-command-line"),
    durationInFrames: z.number().int().positive(),
    data: singleCommandLineDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("agent-terminal"),
    durationInFrames: z.number().int().positive(),
    data: agentTerminalDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("ai-checklist"),
    durationInFrames: z.number().int().positive(),
    data: aiChecklistDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("vertical-label-pop-in"),
    durationInFrames: z.number().int().positive(),
    data: verticalLabelPopInDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("ai-chat-reply"),
    durationInFrames: z.number().int().positive(),
    data: aiChatReplyDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("chat-conversation"),
    durationInFrames: z.number().int().positive(),
    data: chatConversationDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("feature-wall"),
    durationInFrames: z.number().int().positive(),
    data: featureWallDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("decode-drop"),
    durationInFrames: z.number().int().positive(),
    data: decodeDropDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("letter-snap"),
    durationInFrames: z.number().int().positive(),
    data: letterSnapDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("stat-roll"),
    durationInFrames: z.number().int().positive(),
    data: statRollDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("dial-in"),
    durationInFrames: z.number().int().positive(),
    data: dialInDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("avatar-stat-line"),
    durationInFrames: z.number().int().positive(),
    data: avatarStatLineDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("echo-word"),
    durationInFrames: z.number().int().positive(),
    data: echoWordDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("notification-pop"),
    durationInFrames: z.number().int().positive(),
    data: notificationPopDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("dock-lift"),
    durationInFrames: z.number().int().positive(),
    data: dockLiftDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("logo-toggle"),
    durationInFrames: z.number().int().positive(),
    data: logoToggleDataSchema,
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
export type LogoUnfoldData = z.infer<typeof logoUnfoldDataSchema>;
export type HeroShowcaseData = z.infer<typeof heroShowcaseDataSchema>;
export type WordPulseData = z.infer<typeof wordPulseDataSchema>;
export type WordWheelData = z.infer<typeof wordWheelDataSchema>;
export type ButtonWordData = z.infer<typeof buttonWordDataSchema>;
export type UiHover3DData = z.infer<typeof uiHover3DDataSchema>;
export type CloseTheTabsData = z.infer<typeof closeTheTabsDataSchema>;
export type WordToSentenceTypingData = z.infer<
  typeof wordToSentenceTypingDataSchema
>;
export type SingleCommandLineData = z.infer<typeof singleCommandLineDataSchema>;
export type AgentTerminalData = z.infer<typeof agentTerminalDataSchema>;
export type AiChecklistData = z.infer<typeof aiChecklistDataSchema>;
export type VerticalLabelPopInData = z.infer<
  typeof verticalLabelPopInDataSchema
>;
export type AiChatReplyData = z.infer<typeof aiChatReplyDataSchema>;
export type ChatConversationData = z.infer<typeof chatConversationDataSchema>;
export type FeatureWallData = z.infer<typeof featureWallDataSchema>;
export type DecodeDropData = z.infer<typeof decodeDropDataSchema>;
export type LetterSnapData = z.infer<typeof letterSnapDataSchema>;
export type StatRollData = z.infer<typeof statRollDataSchema>;
export type DialInData = z.infer<typeof dialInDataSchema>;
export type AvatarStatLineData = z.infer<typeof avatarStatLineDataSchema>;
export type EchoWordData = z.infer<typeof echoWordDataSchema>;
export type NotificationPopData = z.infer<typeof notificationPopDataSchema>;
export type DockLiftData = z.infer<typeof dockLiftDataSchema>;
export type LogoToggleData = z.infer<typeof logoToggleDataSchema>;
export type FullStopData = z.infer<typeof fullStopDataSchema>;
export type CallToActionData = z.infer<typeof callToActionDataSchema>;
export type VideoScene = z.infer<typeof sceneSchema>;
export type VideoProject = z.infer<typeof videoProjectSchema>;
