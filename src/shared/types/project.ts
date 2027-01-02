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

export const promptInputDataSchema = z.object({
  promptPrefix: z.string(),
  endingWords: z.array(z.string()).min(1),
  selectedIndex: z.number().int().nonnegative().optional(),
});

export const wordPulseDataSchema = z.object({
  words: z.array(z.string()).min(1),
});

export const wordSnapDataSchema = z.object({
  beforeSentence: z.string(),
  afterSentence: z.string(),
});

export const wordWheelDataSchema = z.object({
  fixedPrefix: z.string(),
  words: z.array(z.string()).min(1),
  selectedIndex: z.number().int().nonnegative().optional(),
});

export const platformItemSchema = z.object({
  name: z.string(),
  icon: z.string().optional(),
});

export const platformRollDataSchema = z.object({
  headline: z.string(),
  platforms: z.array(platformItemSchema).min(1),
  selectedIndex: z.number().int().nonnegative().optional(),
});

export const buttonWordDataSchema = z.object({
  beforeWord: z.string(),
  buttonWord: z.string(),
  afterWord: z.string().optional(),
});

export const dualColorTitleDataSchema = z.object({
  leadText: z.string(),
  accentText: z.string(),
});

export const glowSweepDataSchema = z.object({
  text: z.string(),
});

export const hookTextPopDataSchema = z.object({
  leadText: z.string(),
  tailText: z.string(),
});

export const snapExpandDataSchema = z.object({
  leadWord: z.string(),
  restText: z.string(),
});

export const spotlightTextBlockDataSchema = z.object({
  leadText: z.string(),
  highlightWord: z.string(),
});

export const wordZipperDataSchema = z.object({
  text: z.string(),
});

export const logoGlintDataSchema = z.object({
  wordmark: z.string().optional(),
});

export const logoNudgeDataSchema = z.object({
  wordmark: z.string().optional(),
});

export const typedMotionTitleDataSchema = z.object({
  text: z.string(),
});

export const loadingDotsDataSchema = z.object({
  label: z.string().optional(),
});

export const textGlowLoadingStateDataSchema = z.object({
  statusText: z.string(),
});

export const switchOnDataSchema = z.object({
  label: z.string().optional(),
});

export const appStackFlyInDataSchema = z.object({
  text: z.string(),
});

export const circleIntroDataSchema = z.object({
  introTitle: z.string(),
  introSubtitle: z.string().optional(),
  firstLine: z.string(),
  secondLine: z.string(),
});

export const imageRingDataSchema = z.object({
  text: z.string(),
});

export const logoSpiralDataSchema = z.object({
  leadWord: z.string(),
  restText: z.string(),
});

export const teamMemberItemSchema = z.object({
  name: z.string(),
  role: z.string(),
  handle: z.string(),
  email: z.string(),
});

export const teamWallDataSchema = z.object({
  members: z.array(teamMemberItemSchema).optional(),
});

export const triptychWallDataSchema = z.object({
  labels: z.array(z.string()).min(1),
});

export const welcomeRingDataSchema = z.object({
  headline: z.string(),
  avatarCount: z.number().int().positive().optional(),
});

export const uiHover3DDataSchema = z.object({
  windowLabel: z.string().optional(),
});

export const chatBubbleDataSchema = z.object({
  senderName: z.string(),
  timeLabel: z.string(),
  message: z.string(),
  statusLabel: z.string().optional(),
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

export const integrationNodeSchema = z.object({
  label: z.string(),
  icon: z.string().optional(),
});

export const integrationOrbitDataSchema = z.object({
  nodes: z.array(integrationNodeSchema).optional(),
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

export const leadsFlyByDataSchema = z.object({
  headline: z.string(),
  names: z.array(z.string()).min(1),
});

export const rollCallDataSchema = z.object({
  topHeadline: z.string(),
  bottomTitle: z.string(),
  memberCount: z.number().int().positive().optional(),
});

export const drumCardItemSchema = z.object({
  tag: z.string(),
  title: z.string(),
});

export const drumRollDataSchema = z.object({
  leftText: z.string(),
  rightText: z.string(),
  items: z.array(drumCardItemSchema).min(1),
  selectedIndex: z.number().int().nonnegative().optional(),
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

export const promptInputPropsSchema = promptInputDataSchema.extend({
  brand: brandSchema,
});

export const wordPulsePropsSchema = wordPulseDataSchema.extend({
  brand: brandSchema,
});

export const wordSnapPropsSchema = wordSnapDataSchema.extend({
  brand: brandSchema,
});

export const wordWheelPropsSchema = wordWheelDataSchema.extend({
  brand: brandSchema,
});

export const platformRollPropsSchema = platformRollDataSchema.extend({
  brand: brandSchema,
});

export const buttonWordPropsSchema = buttonWordDataSchema.extend({
  brand: brandSchema,
});

export const uiHover3DPropsSchema = uiHover3DDataSchema.extend({
  brand: brandSchema,
});

export const chatBubblePropsSchema = chatBubbleDataSchema.extend({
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

export const integrationOrbitPropsSchema = integrationOrbitDataSchema.extend({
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

export const leadsFlyByPropsSchema = leadsFlyByDataSchema.extend({
  brand: brandSchema,
});

export const rollCallPropsSchema = rollCallDataSchema.extend({
  brand: brandSchema,
});

export const drumRollPropsSchema = drumRollDataSchema.extend({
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

export const dualColorTitlePropsSchema = dualColorTitleDataSchema.extend({
  brand: brandSchema,
});

export const glowSweepPropsSchema = glowSweepDataSchema.extend({
  brand: brandSchema,
});

export const hookTextPopPropsSchema = hookTextPopDataSchema.extend({
  brand: brandSchema,
});

export const snapExpandPropsSchema = snapExpandDataSchema.extend({
  brand: brandSchema,
});

export const spotlightTextBlockPropsSchema =
  spotlightTextBlockDataSchema.extend({
    brand: brandSchema,
  });

export const wordZipperPropsSchema = wordZipperDataSchema.extend({
  brand: brandSchema,
});

export const logoGlintPropsSchema = logoGlintDataSchema.extend({
  brand: brandSchema,
});

export const logoNudgePropsSchema = logoNudgeDataSchema.extend({
  brand: brandSchema,
});

export const typedMotionTitlePropsSchema = typedMotionTitleDataSchema.extend({
  brand: brandSchema,
});

export const loadingDotsPropsSchema = loadingDotsDataSchema.extend({
  brand: brandSchema,
});

export const textGlowLoadingStatePropsSchema =
  textGlowLoadingStateDataSchema.extend({
    brand: brandSchema,
  });

export const switchOnPropsSchema = switchOnDataSchema.extend({
  brand: brandSchema,
});

export const appStackFlyInPropsSchema = appStackFlyInDataSchema.extend({
  brand: brandSchema,
});

export const circleIntroPropsSchema = circleIntroDataSchema.extend({
  brand: brandSchema,
});

export const imageRingPropsSchema = imageRingDataSchema.extend({
  brand: brandSchema,
});

export const logoSpiralPropsSchema = logoSpiralDataSchema.extend({
  brand: brandSchema,
});

export const teamWallPropsSchema = teamWallDataSchema.extend({
  brand: brandSchema,
});

export const triptychWallPropsSchema = triptychWallDataSchema.extend({
  brand: brandSchema,
});

export const welcomeRingPropsSchema = welcomeRingDataSchema.extend({
  brand: brandSchema,
});

export type Brand = z.infer<typeof brandSchema>;
export type LogoUnfoldData = z.infer<typeof logoUnfoldDataSchema>;
export type HeroShowcaseData = z.infer<typeof heroShowcaseDataSchema>;
export type PromptInputData = z.infer<typeof promptInputDataSchema>;
export type WordPulseData = z.infer<typeof wordPulseDataSchema>;
export type WordSnapData = z.infer<typeof wordSnapDataSchema>;
export type WordWheelData = z.infer<typeof wordWheelDataSchema>;
export type PlatformRollData = z.infer<typeof platformRollDataSchema>;
export type ButtonWordData = z.infer<typeof buttonWordDataSchema>;
export type UiHover3DData = z.infer<typeof uiHover3DDataSchema>;
export type ChatBubbleData = z.infer<typeof chatBubbleDataSchema>;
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
export type IntegrationOrbitData = z.infer<typeof integrationOrbitDataSchema>;
export type DecodeDropData = z.infer<typeof decodeDropDataSchema>;
export type LetterSnapData = z.infer<typeof letterSnapDataSchema>;
export type StatRollData = z.infer<typeof statRollDataSchema>;
export type DialInData = z.infer<typeof dialInDataSchema>;
export type AvatarStatLineData = z.infer<typeof avatarStatLineDataSchema>;
export type LeadsFlyByData = z.infer<typeof leadsFlyByDataSchema>;
export type RollCallData = z.infer<typeof rollCallDataSchema>;
export type DrumRollData = z.infer<typeof drumRollDataSchema>;
export type EchoWordData = z.infer<typeof echoWordDataSchema>;
export type NotificationPopData = z.infer<typeof notificationPopDataSchema>;
export type DockLiftData = z.infer<typeof dockLiftDataSchema>;
export type LogoToggleData = z.infer<typeof logoToggleDataSchema>;
export type FullStopData = z.infer<typeof fullStopDataSchema>;
export type CallToActionData = z.infer<typeof callToActionDataSchema>;
export type DualColorTitleData = z.infer<typeof dualColorTitleDataSchema>;
export type GlowSweepData = z.infer<typeof glowSweepDataSchema>;
export type HookTextPopData = z.infer<typeof hookTextPopDataSchema>;
export type SnapExpandData = z.infer<typeof snapExpandDataSchema>;
export type SpotlightTextBlockData = z.infer<
  typeof spotlightTextBlockDataSchema
>;
export type WordZipperData = z.infer<typeof wordZipperDataSchema>;
export type LogoGlintData = z.infer<typeof logoGlintDataSchema>;
export type LogoNudgeData = z.infer<typeof logoNudgeDataSchema>;
export type TypedMotionTitleData = z.infer<typeof typedMotionTitleDataSchema>;
export type LoadingDotsData = z.infer<typeof loadingDotsDataSchema>;
export type TextGlowLoadingStateData = z.infer<
  typeof textGlowLoadingStateDataSchema
>;
export type SwitchOnData = z.infer<typeof switchOnDataSchema>;
export type AppStackFlyInData = z.infer<typeof appStackFlyInDataSchema>;
export type CircleIntroData = z.infer<typeof circleIntroDataSchema>;
export type ImageRingData = z.infer<typeof imageRingDataSchema>;
export type LogoSpiralData = z.infer<typeof logoSpiralDataSchema>;
export type TeamWallData = z.infer<typeof teamWallDataSchema>;
export type TriptychWallData = z.infer<typeof triptychWallDataSchema>;
export type WelcomeRingData = z.infer<typeof welcomeRingDataSchema>;
