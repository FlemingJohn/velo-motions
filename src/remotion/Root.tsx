import React from "react";
import { Composition } from "remotion";
import type { z } from "zod";
import {
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
  defaultBrand,
} from "@/data/defaultProject";
import {
  agentTerminalPropsSchema,
  aiChatReplyPropsSchema,
  aiChecklistPropsSchema,
  appStackFlyInPropsSchema,
  avatarStatLinePropsSchema,
  buttonWordPropsSchema,
  callToActionPropsSchema,
  chatBubblePropsSchema,
  chatConversationPropsSchema,
  circleIntroPropsSchema,
  closeTheTabsPropsSchema,
  decodeDropPropsSchema,
  dialInPropsSchema,
  dockLiftPropsSchema,
  drumRollPropsSchema,
  dualColorTitlePropsSchema,
  echoWordPropsSchema,
  featureWallPropsSchema,
  fullStopPropsSchema,
  glowSweepPropsSchema,
  heroShowcasePropsSchema,
  hookTextPopPropsSchema,
  imageRingPropsSchema,
  integrationOrbitPropsSchema,
  leadsFlyByPropsSchema,
  letterSnapPropsSchema,
  loadingDotsPropsSchema,
  logoGlintPropsSchema,
  logoNudgePropsSchema,
  logoSpiralPropsSchema,
  logoTogglePropsSchema,
  logoUnfoldPropsSchema,
  notificationPopPropsSchema,
  platformRollPropsSchema,
  promptInputPropsSchema,
  rollCallPropsSchema,
  singleCommandLinePropsSchema,
  snapExpandPropsSchema,
  spotlightTextBlockPropsSchema,
  statRollPropsSchema,
  switchOnPropsSchema,
  teamWallPropsSchema,
  textGlowLoadingStatePropsSchema,
  triptychWallPropsSchema,
  typedMotionTitlePropsSchema,
  uiHover3DPropsSchema,
  verticalLabelPopInPropsSchema,
  welcomeRingPropsSchema,
  wordPulsePropsSchema,
  wordSnapPropsSchema,
  wordToSentenceTypingPropsSchema,
  wordWheelPropsSchema,
  wordZipperPropsSchema,
} from "@/shared/types/project";
import { AgentTerminal } from "./videos/agentTerminal/AgentTerminal";
import { AiChatReply } from "./videos/aiChatReply/AiChatReply";
import { AiChecklist } from "./videos/aiChecklist/AiChecklist";
import { AppStackFlyIn } from "./videos/appStackFlyIn/AppStackFlyIn";
import { AvatarStatLine } from "./videos/avatarStatLine/AvatarStatLine";
import { ButtonWord } from "./videos/buttonWord/ButtonWord";
import { CallToAction } from "./videos/callToAction/CallToAction";
import { ChatBubble } from "./videos/chatBubble/ChatBubble";
import { ChatConversation } from "./videos/chatConversation/ChatConversation";
import { CircleIntro } from "./videos/circleIntro/CircleIntro";
import { CloseTheTabs } from "./videos/closeTheTabs/CloseTheTabs";
import { DecodeDrop } from "./videos/decodeDrop/DecodeDrop";
import { DialIn } from "./videos/dialIn/DialIn";
import { DockLift } from "./videos/dockLift/DockLift";
import { DrumRoll } from "./videos/drumRoll/DrumRoll";
import { DualColorTitle } from "./videos/dualColorTitle/DualColorTitle";
import { EchoWord } from "./videos/echoWord/EchoWord";
import { FeatureWall } from "./videos/featureWall/FeatureWall";
import { FullStop } from "./videos/fullStop/FullStop";
import { GlowSweep } from "./videos/glowSweep/GlowSweep";
import { HeroShowcase } from "./videos/heroShowcase/HeroShowcase";
import { HookTextPop } from "./videos/hookTextPop/HookTextPop";
import { ImageRing } from "./videos/imageRing/ImageRing";
import { IntegrationOrbit } from "./videos/integrationOrbit/IntegrationOrbit";
import { LeadsFlyBy } from "./videos/leadsFlyBy/LeadsFlyBy";
import { LetterSnap } from "./videos/letterSnap/LetterSnap";
import { LoadingDots } from "./videos/loadingDots/LoadingDots";
import { LogoGlint } from "./videos/logoGlint/LogoGlint";
import { LogoNudge } from "./videos/logoNudge/LogoNudge";
import { LogoSpiral } from "./videos/logoSpiral/LogoSpiral";
import { LogoToggle } from "./videos/logoToggle/LogoToggle";
import { LogoUnfold } from "./videos/logoUnfold/LogoUnfold";
import { NotificationPop } from "./videos/notificationPop/NotificationPop";
import { PlatformRoll } from "./videos/platformRoll/PlatformRoll";
import { PromptInput } from "./videos/promptInput/PromptInput";
import { RollCall } from "./videos/rollCall/RollCall";
import { SingleCommandLine } from "./videos/singleCommandLine/SingleCommandLine";
import { SnapExpand } from "./videos/snapExpand/SnapExpand";
import { SpotlightTextBlock } from "./videos/spotlightTextBlock/SpotlightTextBlock";
import { StatRoll } from "./videos/statRoll/StatRoll";
import { SwitchOn } from "./videos/switchOn/SwitchOn";
import { TeamWall } from "./videos/teamWall/TeamWall";
import { TextGlowLoadingState } from "./videos/textGlowLoadingState/TextGlowLoadingState";
import { TriptychWall } from "./videos/triptychWall/TriptychWall";
import { TypedMotionTitle } from "./videos/typedMotionTitle/TypedMotionTitle";
import { UiHover3D } from "./videos/uiHover3D/UiHover3D";
import { VerticalLabelPopIn } from "./videos/verticalLabelPopIn/VerticalLabelPopIn";
import { WelcomeRing } from "./videos/welcomeRing/WelcomeRing";
import { WordPulse } from "./videos/wordPulse/WordPulse";
import { WordSnap } from "./videos/wordSnap/WordSnap";
import { WordToSentenceTyping } from "./videos/wordToSentenceTyping/WordToSentenceTyping";
import { WordWheel } from "./videos/wordWheel/WordWheel";
import { WordZipper } from "./videos/wordZipper/WordZipper";

type LogoUnfoldCompositionProps = z.infer<typeof logoUnfoldPropsSchema>;
type HeroShowcaseCompositionProps = z.infer<typeof heroShowcasePropsSchema>;
type PromptInputCompositionProps = z.infer<typeof promptInputPropsSchema>;
type WordPulseCompositionProps = z.infer<typeof wordPulsePropsSchema>;
type WordSnapCompositionProps = z.infer<typeof wordSnapPropsSchema>;
type WordWheelCompositionProps = z.infer<typeof wordWheelPropsSchema>;
type PlatformRollCompositionProps = z.infer<typeof platformRollPropsSchema>;
type ButtonWordCompositionProps = z.infer<typeof buttonWordPropsSchema>;
type UiHover3DCompositionProps = z.infer<typeof uiHover3DPropsSchema>;
type ChatBubbleCompositionProps = z.infer<typeof chatBubblePropsSchema>;
type CloseTheTabsCompositionProps = z.infer<typeof closeTheTabsPropsSchema>;
type WordToSentenceTypingCompositionProps = z.infer<
  typeof wordToSentenceTypingPropsSchema
>;
type SingleCommandLineCompositionProps = z.infer<
  typeof singleCommandLinePropsSchema
>;
type AgentTerminalCompositionProps = z.infer<typeof agentTerminalPropsSchema>;
type AiChecklistCompositionProps = z.infer<typeof aiChecklistPropsSchema>;
type VerticalLabelPopInCompositionProps = z.infer<
  typeof verticalLabelPopInPropsSchema
>;
type AiChatReplyCompositionProps = z.infer<typeof aiChatReplyPropsSchema>;
type ChatConversationCompositionProps = z.infer<
  typeof chatConversationPropsSchema
>;
type FeatureWallCompositionProps = z.infer<typeof featureWallPropsSchema>;
type IntegrationOrbitCompositionProps = z.infer<
  typeof integrationOrbitPropsSchema
>;
type DecodeDropCompositionProps = z.infer<typeof decodeDropPropsSchema>;
type LetterSnapCompositionProps = z.infer<typeof letterSnapPropsSchema>;
type StatRollCompositionProps = z.infer<typeof statRollPropsSchema>;
type DialInCompositionProps = z.infer<typeof dialInPropsSchema>;
type AvatarStatLineCompositionProps = z.infer<
  typeof avatarStatLinePropsSchema
>;
type LeadsFlyByCompositionProps = z.infer<typeof leadsFlyByPropsSchema>;
type RollCallCompositionProps = z.infer<typeof rollCallPropsSchema>;
type DrumRollCompositionProps = z.infer<typeof drumRollPropsSchema>;
type EchoWordCompositionProps = z.infer<typeof echoWordPropsSchema>;
type NotificationPopCompositionProps = z.infer<
  typeof notificationPopPropsSchema
>;
type DockLiftCompositionProps = z.infer<typeof dockLiftPropsSchema>;
type LogoToggleCompositionProps = z.infer<typeof logoTogglePropsSchema>;
type FullStopCompositionProps = z.infer<typeof fullStopPropsSchema>;
type CallToActionCompositionProps = z.infer<typeof callToActionPropsSchema>;
type DualColorTitleCompositionProps = z.infer<
  typeof dualColorTitlePropsSchema
>;
type GlowSweepCompositionProps = z.infer<typeof glowSweepPropsSchema>;
type HookTextPopCompositionProps = z.infer<typeof hookTextPopPropsSchema>;
type SnapExpandCompositionProps = z.infer<typeof snapExpandPropsSchema>;
type SpotlightTextBlockCompositionProps = z.infer<
  typeof spotlightTextBlockPropsSchema
>;
type WordZipperCompositionProps = z.infer<typeof wordZipperPropsSchema>;
type LogoGlintCompositionProps = z.infer<typeof logoGlintPropsSchema>;
type LogoNudgeCompositionProps = z.infer<typeof logoNudgePropsSchema>;
type TypedMotionTitleCompositionProps = z.infer<
  typeof typedMotionTitlePropsSchema
>;
type LoadingDotsCompositionProps = z.infer<typeof loadingDotsPropsSchema>;
type TextGlowLoadingStateCompositionProps = z.infer<
  typeof textGlowLoadingStatePropsSchema
>;
type SwitchOnCompositionProps = z.infer<typeof switchOnPropsSchema>;
type AppStackFlyInCompositionProps = z.infer<typeof appStackFlyInPropsSchema>;
type CircleIntroCompositionProps = z.infer<typeof circleIntroPropsSchema>;
type ImageRingCompositionProps = z.infer<typeof imageRingPropsSchema>;
type LogoSpiralCompositionProps = z.infer<typeof logoSpiralPropsSchema>;
type TeamWallCompositionProps = z.infer<typeof teamWallPropsSchema>;
type TriptychWallCompositionProps = z.infer<typeof triptychWallPropsSchema>;
type WelcomeRingCompositionProps = z.infer<typeof welcomeRingPropsSchema>;

const TeamWallEntry: React.FC<TeamWallCompositionProps> = (props) => {
  return <TeamWall {...props} />;
};

const TriptychWallEntry: React.FC<TriptychWallCompositionProps> = (props) => {
  return <TriptychWall {...props} />;
};

const WelcomeRingEntry: React.FC<WelcomeRingCompositionProps> = (props) => {
  return <WelcomeRing {...props} />;
};

const AppStackFlyInEntry: React.FC<AppStackFlyInCompositionProps> = (props) => {
  return <AppStackFlyIn {...props} />;
};

const CircleIntroEntry: React.FC<CircleIntroCompositionProps> = (props) => {
  return <CircleIntro {...props} />;
};

const ImageRingEntry: React.FC<ImageRingCompositionProps> = (props) => {
  return <ImageRing {...props} />;
};

const LogoSpiralEntry: React.FC<LogoSpiralCompositionProps> = (props) => {
  return <LogoSpiral {...props} />;
};

const TypedMotionTitleEntry: React.FC<TypedMotionTitleCompositionProps> = (
  props,
) => {
  return <TypedMotionTitle {...props} />;
};

const LoadingDotsEntry: React.FC<LoadingDotsCompositionProps> = (props) => {
  return <LoadingDots {...props} />;
};

const TextGlowLoadingStateEntry: React.FC<
  TextGlowLoadingStateCompositionProps
> = (props) => {
  return <TextGlowLoadingState {...props} />;
};

const SwitchOnEntry: React.FC<SwitchOnCompositionProps> = (props) => {
  return <SwitchOn {...props} />;
};

const SpotlightTextBlockEntry: React.FC<SpotlightTextBlockCompositionProps> = (
  props,
) => {
  return <SpotlightTextBlock {...props} />;
};

const WordZipperEntry: React.FC<WordZipperCompositionProps> = (props) => {
  return <WordZipper {...props} />;
};

const LogoGlintEntry: React.FC<LogoGlintCompositionProps> = (props) => {
  return <LogoGlint {...props} />;
};

const LogoNudgeEntry: React.FC<LogoNudgeCompositionProps> = (props) => {
  return <LogoNudge {...props} />;
};

const DualColorTitleEntry: React.FC<DualColorTitleCompositionProps> = (
  props,
) => {
  return <DualColorTitle {...props} />;
};

const GlowSweepEntry: React.FC<GlowSweepCompositionProps> = (props) => {
  return <GlowSweep {...props} />;
};

const HookTextPopEntry: React.FC<HookTextPopCompositionProps> = (props) => {
  return <HookTextPop {...props} />;
};

const SnapExpandEntry: React.FC<SnapExpandCompositionProps> = (props) => {
  return <SnapExpand {...props} />;
};

const LogoUnfoldEntry: React.FC<LogoUnfoldCompositionProps> = (props) => {
  return <LogoUnfold {...props} />;
};

const HeroShowcaseEntry: React.FC<HeroShowcaseCompositionProps> = (props) => {
  return <HeroShowcase {...props} />;
};

const PromptInputEntry: React.FC<PromptInputCompositionProps> = (props) => {
  return <PromptInput {...props} />;
};

const WordPulseEntry: React.FC<WordPulseCompositionProps> = (props) => {
  return <WordPulse {...props} />;
};

const WordSnapEntry: React.FC<WordSnapCompositionProps> = (props) => {
  return <WordSnap {...props} />;
};

const WordWheelEntry: React.FC<WordWheelCompositionProps> = (props) => {
  return <WordWheel {...props} />;
};

const PlatformRollEntry: React.FC<PlatformRollCompositionProps> = (props) => {
  return <PlatformRoll {...props} />;
};

const ButtonWordEntry: React.FC<ButtonWordCompositionProps> = (props) => {
  return <ButtonWord {...props} />;
};

const UiHover3DEntry: React.FC<UiHover3DCompositionProps> = (props) => {
  return <UiHover3D {...props} />;
};

const ChatBubbleEntry: React.FC<ChatBubbleCompositionProps> = (props) => {
  return <ChatBubble {...props} />;
};

const CloseTheTabsEntry: React.FC<CloseTheTabsCompositionProps> = (props) => {
  return <CloseTheTabs {...props} />;
};

const WordToSentenceTypingEntry: React.FC<
  WordToSentenceTypingCompositionProps
> = (props) => {
  return <WordToSentenceTyping {...props} />;
};

const SingleCommandLineEntry: React.FC<SingleCommandLineCompositionProps> = (
  props,
) => {
  return <SingleCommandLine {...props} />;
};

const AgentTerminalEntry: React.FC<AgentTerminalCompositionProps> = (props) => {
  return <AgentTerminal {...props} />;
};

const AiChecklistEntry: React.FC<AiChecklistCompositionProps> = (props) => {
  return <AiChecklist {...props} />;
};

const VerticalLabelPopInEntry: React.FC<VerticalLabelPopInCompositionProps> = (
  props,
) => {
  return <VerticalLabelPopIn {...props} />;
};

const AiChatReplyEntry: React.FC<AiChatReplyCompositionProps> = (props) => {
  return <AiChatReply {...props} />;
};

const ChatConversationEntry: React.FC<ChatConversationCompositionProps> = (
  props,
) => {
  return <ChatConversation {...props} />;
};

const FeatureWallEntry: React.FC<FeatureWallCompositionProps> = (props) => {
  return <FeatureWall {...props} />;
};

const IntegrationOrbitEntry: React.FC<IntegrationOrbitCompositionProps> = (
  props,
) => {
  return <IntegrationOrbit {...props} />;
};

const DecodeDropEntry: React.FC<DecodeDropCompositionProps> = (props) => {
  return <DecodeDrop {...props} />;
};

const LetterSnapEntry: React.FC<LetterSnapCompositionProps> = (props) => {
  return <LetterSnap {...props} />;
};

const StatRollEntry: React.FC<StatRollCompositionProps> = (props) => {
  return <StatRoll {...props} />;
};

const DialInEntry: React.FC<DialInCompositionProps> = (props) => {
  return <DialIn {...props} />;
};

const AvatarStatLineEntry: React.FC<AvatarStatLineCompositionProps> = (
  props,
) => {
  return <AvatarStatLine {...props} />;
};

const LeadsFlyByEntry: React.FC<LeadsFlyByCompositionProps> = (props) => {
  return <LeadsFlyBy {...props} />;
};

const RollCallEntry: React.FC<RollCallCompositionProps> = (props) => {
  return <RollCall {...props} />;
};

const DrumRollEntry: React.FC<DrumRollCompositionProps> = (props) => {
  return <DrumRoll {...props} />;
};

const EchoWordEntry: React.FC<EchoWordCompositionProps> = (props) => {
  return <EchoWord {...props} />;
};

const NotificationPopEntry: React.FC<NotificationPopCompositionProps> = (
  props,
) => {
  return <NotificationPop {...props} />;
};

const DockLiftEntry: React.FC<DockLiftCompositionProps> = (props) => {
  return <DockLift {...props} />;
};

const LogoToggleEntry: React.FC<LogoToggleCompositionProps> = (props) => {
  return <LogoToggle {...props} />;
};

const FullStopEntry: React.FC<FullStopCompositionProps> = (props) => {
  return <FullStop {...props} />;
};

const CallToActionEntry: React.FC<CallToActionCompositionProps> = (props) => {
  return <CallToAction {...props} />;
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="LogoUnfold"
        component={LogoUnfoldEntry}
        schema={logoUnfoldPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          wordmark: "Velo Motions",
        }}
        durationInFrames={75}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="HeroShowcase"
        component={HeroShowcaseEntry}
        schema={heroShowcasePropsSchema}
        defaultProps={{
          brand: defaultBrand,
          firstHeadline: "Turn any product URL into motion.",
          secondHeadline: "Ready for demo day in seconds.",
        }}
        durationInFrames={135}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="PromptInput"
        component={PromptInputEntry}
        schema={promptInputPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          promptPrefix: "Build a launch",
          endingWords: ["video", "teaser", "demo", "reel", "showcase", "trailer"],
        }}
        durationInFrames={157}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="WordPulse"
        component={WordPulseEntry}
        schema={wordPulsePropsSchema}
        defaultProps={{
          brand: defaultBrand,
          words: ["Build", "faster", "launch", "sharper", "today"],
        }}
        durationInFrames={135}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="WordSnap"
        component={WordSnapEntry}
        schema={wordSnapPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          beforeSentence: "Rough ideas take days to edit",
          afterSentence: "Rough ideas become launch videos fast",
        }}
        durationInFrames={150}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="WordWheel"
        component={WordWheelEntry}
        schema={wordWheelPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          fixedPrefix: "Built for",
          words: [
            "founders",
            "designers",
            "engineers",
            "creators",
            "storytellers",
            "launchers",
            "teams",
            "builders",
            "marketers",
            "everyone",
          ],
        }}
        durationInFrames={89}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="PlatformRoll"
        component={PlatformRollEntry}
        schema={platformRollPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          headline: "Ships smoothly to",
          platforms: [
            { name: "Web", icon: "globe" },
            { name: "macOS", icon: "laptop" },
            { name: "GitHub", icon: "git" },
            { name: "Slack", icon: "chat" },
            { name: "Linear", icon: "layers" },
          ],
        }}
        durationInFrames={89}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="ButtonWord"
        component={ButtonWordEntry}
        schema={buttonWordPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          beforeWord: "Make every launch",
          buttonWord: "ship",
          afterWord: "faster",
        }}
        durationInFrames={91}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="DualColorTitle"
        component={DualColorTitleEntry}
        schema={dualColorTitlePropsSchema}
        defaultProps={{
          brand: defaultBrand,
          leadText: "Ship faster",
          accentText: "with clean code",
        }}
        durationInFrames={55}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="GlowSweep"
        component={GlowSweepEntry}
        schema={glowSweepPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          text: "Velo Motions",
        }}
        durationInFrames={83}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="HookTextPop"
        component={HookTextPopEntry}
        schema={hookTextPopPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          leadText: "Demo videos",
          tailText: "built in code",
        }}
        durationInFrames={58}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="SnapExpand"
        component={SnapExpandEntry}
        schema={snapExpandPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          leadWord: "Built",
          restText: "for hackathon demo day...",
        }}
        durationInFrames={66}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="SpotlightTextBlock"
        component={SpotlightTextBlockEntry}
        schema={spotlightTextBlockPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          leadText: "Build demo videos",
          highlightWord: "faster",
        }}
        durationInFrames={79}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="WordZipper"
        component={WordZipperEntry}
        schema={wordZipperPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          text: "SHIP DEMO VIDEOS FAST",
        }}
        durationInFrames={86}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="LogoGlint"
        component={LogoGlintEntry}
        schema={logoGlintPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          wordmark: "Velo Motions",
        }}
        durationInFrames={90}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="LogoNudge"
        component={LogoNudgeEntry}
        schema={logoNudgePropsSchema}
        defaultProps={{
          brand: defaultBrand,
          wordmark: "Velo Motions",
        }}
        durationInFrames={88}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="CircleIntro"
        component={CircleIntroEntry}
        schema={circleIntroPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          introTitle: "Velo Motions",
          introSubtitle: "Open-source motion engine",
          firstLine: "Built for fast\nhackathon demos",
          secondLine: "Modular 1080p\nscenes in code",
        }}
        durationInFrames={220}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="UiHover3D"
        component={UiHover3DEntry}
        schema={uiHover3DPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          windowLabel: "Velo Motions Workspace",
        }}
        durationInFrames={180}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="ChatBubble"
        component={ChatBubbleEntry}
        schema={chatBubblePropsSchema}
        defaultProps={{
          brand: defaultBrand,
          senderName: "Maya Patel",
          timeLabel: "6:42 PM",
          message:
            "Why does it still take days to turn a product update into a demo video?",
          statusLabel: "Seen",
        }}
        durationInFrames={115}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="AppStackFlyIn"
        component={AppStackFlyInEntry}
        schema={appStackFlyInPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          text: "Too many tools to record one demo",
        }}
        durationInFrames={71}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="CloseTheTabs"
        component={CloseTheTabsEntry}
        schema={closeTheTabsPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          activeTabLabel: "Velo Motions",
          otherTabs: ["Docs", "Slack", "Figma", "Notion", "Linear", "Drive"],
        }}
        durationInFrames={88}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="WordToSentenceTyping"
        component={WordToSentenceTypingEntry}
        schema={wordToSentenceTypingPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          leadWord: "Ideas",
          fullSentence: "Ideas turn into motion",
        }}
        durationInFrames={86}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="SingleCommandLine"
        component={SingleCommandLineEntry}
        schema={singleCommandLinePropsSchema}
        defaultProps={{
          brand: defaultBrand,
          headline: "Start in one line",
          command: "npx i -g @velo-motions/cli",
        }}
        durationInFrames={48}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="AgentTerminal"
        component={AgentTerminalEntry}
        schema={agentTerminalPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          windowTitle: "Agent CLI",
          statusLabel: "Running task",
          command: "velo build --scenes all --optimize",
          outputLines: [
            "Analyzing brand tokens and story beats...",
            "Generating kinetic motion timeline for 10 scenes.",
            "",
            "Compiled HeroShowcase and WordWheel.",
            "",
            "Streaming AgentTerminal and AiChatReply.",
            "",
            "Verified contrast, timing, and layout across 1,222 frames.",
            "Ready to render 1920x1080 MP4.",
          ],
        }}
        durationInFrames={80}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="AiChecklist"
        component={AiChecklistEntry}
        schema={aiChecklistPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          headerText: "Shipping your launch video automatically.",
          steps: [
            {
              title: "Extract brand tokens",
              detail: "Style guide -> Palette & type",
              badge: "Done",
            },
            {
              title: "Structure story beats",
              detail: "Script -> 26 paced scenes",
              badge: "Done",
            },
            {
              title: "Choreograph motion",
              detail: "Keyframes -> Spring easing",
              badge: "Done",
            },
            {
              title: "Sync typography",
              detail: "Headlines -> Exact baselines",
              badge: "Done",
            },
            {
              title: "Verify visual layout",
              detail: "Frames -> Zero clipping",
              badge: "Done",
            },
            {
              title: "Export launch cut",
              detail: "1080p MP4 -> Ready to share",
              badge: "Ready",
            },
          ],
          summaryText:
            "From rough brief to polished motion, every step runs end to end.",
        }}
        durationInFrames={135}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="VerticalLabelPopIn"
        component={VerticalLabelPopInEntry}
        schema={verticalLabelPopInPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          headline: "Ship motion that feels",
          labels: ["Fast", "Branded", "Ready"],
        }}
        durationInFrames={99}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="AiChatReply"
        component={AiChatReplyEntry}
        schema={aiChatReplyPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          userPrompt: "Turn my hackathon app into a crisp 20-second demo.",
          replyTitle: "Building your launch sequence:",
          bullets: [
            "Capture your brand palette and logo",
            "Generate a fast opener and feature beat",
            "Stream smooth 30fps Remotion scenes",
            "Export sharp 1080p MP4 for demo day",
          ],
          closingLine: "Your demo video is ready to play.",
          followUpMessage: "Awesome, render it in 1080p.",
        }}
        durationInFrames={135}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="ChatConversation"
        component={ChatConversationEntry}
        schema={chatConversationPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          messages: [
            {
              sender: "Maya",
              text: "We need a crisp demo video before pitching judges tomorrow morning.",
              isBrand: false,
            },
            {
              sender: "Velo Motions",
              text: "Paste your product link — I'll pull your brand palette and build the story arc.",
              isBrand: true,
            },
            {
              sender: "Maya",
              text: "Can it match our typography and pace without manual keyframes?",
              isBrand: false,
            },
            {
              sender: "Velo Motions",
              text: "Every scene uses clean easing, live preview, and balanced 30fps timing.",
              isBrand: true,
            },
            {
              sender: "Velo Motions",
              text: "Your 1080p launch cut is ready to export.",
              isBrand: true,
            },
          ],
        }}
        durationInFrames={220}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="FeatureWall"
        component={FeatureWallEntry}
        schema={featureWallPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          features: [
            "Brand tokens",
            "Story beats",
            "Kinetic type",
            "Auto pacing",
            "Scene timing",
            "Zero keyframes",
            "Crisp easing",
            "Live preview",
            "Cloud render",
            "1080p MP4",
            "Team review",
            "One-click export",
          ],
        }}
        durationInFrames={105}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="IntegrationOrbit"
        component={IntegrationOrbitEntry}
        schema={integrationOrbitPropsSchema}
        defaultProps={{
          brand: defaultBrand,
        }}
        durationInFrames={140}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="DecodeDrop"
        component={DecodeDropEntry}
        schema={decodeDropPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          sentence: "Turn product ideas into launch videos fast",
          focusWord: "launch",
        }}
        durationInFrames={105}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="LetterSnap"
        component={LetterSnapEntry}
        schema={letterSnapPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          word: "momentum",
          caption: "Every frame locked into place.",
        }}
        durationInFrames={88}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="StatRoll"
        component={StatRollEntry}
        schema={statRollPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          prefixText: "Cut demo prep time by",
          targetValue: 75,
          suffix: "%",
        }}
        durationInFrames={99}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="DialIn"
        component={DialInEntry}
        schema={dialInPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          targetValue: 10,
          unit: "x",
          prefixText: "Ship",
          suffixText: "faster launch videos",
        }}
        durationInFrames={105}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="AvatarStatLine"
        component={AvatarStatLineEntry}
        schema={avatarStatLinePropsSchema}
        defaultProps={{
          brand: defaultBrand,
          statLine: "10,000+ teams ship launch videos faster",
          avatarCount: 4,
        }}
        durationInFrames={90}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="LeadsFlyBy"
        component={LeadsFlyByEntry}
        schema={leadsFlyByPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          headline: "Trusted by teams everywhere",
          names: [
            "Maya Lin",
            "Alex Rivera",
            "Priya Nair",
            "Jordan Kim",
            "Samira Patel",
            "Liam Brooks",
            "Noah Chen",
            "Elena Ortiz",
            "Devon Park",
            "Chloe Reed",
          ],
        }}
        durationInFrames={105}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="RollCall"
        component={RollCallEntry}
        schema={rollCallPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          topHeadline: "Built by teams who ship",
          bottomTitle: "Design Product Engineering",
          memberCount: 8,
        }}
        durationInFrames={149}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="DrumRoll"
        component={DrumRollEntry}
        schema={drumRollPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          leftText: "Built for",
          rightText: "every team",
          items: [
            { tag: "Founders", title: "Demo-day pitches" },
            { tag: "Design", title: "Motion systems" },
            { tag: "Product", title: "Launch videos" },
            { tag: "Engineering", title: "CLI walkthroughs" },
            { tag: "Growth", title: "Social teasers" },
          ],
          selectedIndex: 2,
        }}
        durationInFrames={136}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="EchoWord"
        component={EchoWordEntry}
        schema={echoWordPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          echoWord: "Launch",
          finalLabel: "Ready to ship",
        }}
        durationInFrames={86}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="NotificationPop"
        component={NotificationPopEntry}
        schema={notificationPopPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          badgeCount: 3,
          title: "Launch video ready to ship",
          body: "All 34 scenes rendered at 1080p.\nBrand colors and pacing verified.\nReady to share with your team.",
          timeLabel: "Now",
        }}
        durationInFrames={135}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="DockLift"
        component={DockLiftEntry}
        schema={dockLiftPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          caption: "Front and center in every workflow.",
        }}
        durationInFrames={112}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="LogoToggle"
        component={LogoToggleEntry}
        schema={logoTogglePropsSchema}
        defaultProps={{
          brand: defaultBrand,
          label: "Velo Motions",
        }}
        durationInFrames={103}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="FullStop"
        component={FullStopEntry}
        schema={fullStopPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          text: "Every frame ends with clarity.",
        }}
        durationInFrames={133}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="TypedMotionTitle"
        component={TypedMotionTitleEntry}
        schema={typedMotionTitlePropsSchema}
        defaultProps={{
          brand: defaultBrand,
          text: "Built for hackathon demo day",
        }}
        durationInFrames={59}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="LoadingDots"
        component={LoadingDotsEntry}
        schema={loadingDotsPropsSchema}
        defaultProps={{
          brand: defaultBrand,
        }}
        durationInFrames={152}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="ImageRing"
        component={ImageRingEntry}
        schema={imageRingPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          text: "All tools in one place",
        }}
        durationInFrames={103}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="TextGlowLoadingState"
        component={TextGlowLoadingStateEntry}
        schema={textGlowLoadingStatePropsSchema}
        defaultProps={{
          brand: defaultBrand,
          statusText: "Rendering scene...",
        }}
        durationInFrames={96}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="SwitchOn"
        component={SwitchOnEntry}
        schema={switchOnPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          label: "Velo Motions",
        }}
        durationInFrames={56}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="LogoSpiral"
        component={LogoSpiralEntry}
        schema={logoSpiralPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          leadWord: "Connect",
          restText: "your entire stack",
        }}
        durationInFrames={105}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="TeamWall"
        component={TeamWallEntry}
        schema={teamWallPropsSchema}
        defaultProps={{
          brand: defaultBrand,
        }}
        durationInFrames={89}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="TriptychWall"
        component={TriptychWallEntry}
        schema={triptychWallPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          labels: ["Design", "Code", "Export"],
        }}
        durationInFrames={105}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="WelcomeRing"
        component={WelcomeRingEntry}
        schema={welcomeRingPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          headline: "Welcome to Velo Motions",
          avatarCount: 18,
        }}
        durationInFrames={105}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="CallToAction"
        component={CallToActionEntry}
        schema={callToActionPropsSchema}
        defaultProps={{
          brand: defaultBrand,
          buttonLabel: "Try Velo Motions",
          bottomText: "velomotions.dev",
        }}
        durationInFrames={150}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
    </>
  );
};
