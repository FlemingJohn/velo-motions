import React from "react";
import { Composition } from "remotion";
import type { z } from "zod";
import {
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
  countProjectFrames,
  defaultProject,
} from "@/data/defaultProject";
import {
  agentTerminalPropsSchema,
  aiChatReplyPropsSchema,
  callToActionPropsSchema,
  fullStopPropsSchema,
  heroShowcasePropsSchema,
  notificationPopPropsSchema,
  statRollPropsSchema,
  uiHover3DPropsSchema,
  videoProjectSchema,
  wordToSentenceTypingPropsSchema,
  wordWheelPropsSchema,
} from "@/shared/types/project";
import { FullVideo } from "./FullVideo";
import { AgentTerminal } from "./videos/agentTerminal/AgentTerminal";
import { AiChatReply } from "./videos/aiChatReply/AiChatReply";
import { CallToAction } from "./videos/callToAction/CallToAction";
import { FullStop } from "./videos/fullStop/FullStop";
import { HeroShowcase } from "./videos/heroShowcase/HeroShowcase";
import { NotificationPop } from "./videos/notificationPop/NotificationPop";
import { StatRoll } from "./videos/statRoll/StatRoll";
import { UiHover3D } from "./videos/uiHover3D/UiHover3D";
import { WordToSentenceTyping } from "./videos/wordToSentenceTyping/WordToSentenceTyping";
import { WordWheel } from "./videos/wordWheel/WordWheel";

type HeroShowcaseCompositionProps = z.infer<typeof heroShowcasePropsSchema>;
type WordWheelCompositionProps = z.infer<typeof wordWheelPropsSchema>;
type UiHover3DCompositionProps = z.infer<typeof uiHover3DPropsSchema>;
type WordToSentenceTypingCompositionProps = z.infer<
  typeof wordToSentenceTypingPropsSchema
>;
type AgentTerminalCompositionProps = z.infer<typeof agentTerminalPropsSchema>;
type AiChatReplyCompositionProps = z.infer<typeof aiChatReplyPropsSchema>;
type StatRollCompositionProps = z.infer<typeof statRollPropsSchema>;
type NotificationPopCompositionProps = z.infer<
  typeof notificationPopPropsSchema
>;
type FullStopCompositionProps = z.infer<typeof fullStopPropsSchema>;
type CallToActionCompositionProps = z.infer<typeof callToActionPropsSchema>;

const HeroShowcaseEntry: React.FC<HeroShowcaseCompositionProps> = (props) => {
  return <HeroShowcase {...props} />;
};

const WordWheelEntry: React.FC<WordWheelCompositionProps> = (props) => {
  return <WordWheel {...props} />;
};

const UiHover3DEntry: React.FC<UiHover3DCompositionProps> = (props) => {
  return <UiHover3D {...props} />;
};

const WordToSentenceTypingEntry: React.FC<
  WordToSentenceTypingCompositionProps
> = (props) => {
  return <WordToSentenceTyping {...props} />;
};

const AgentTerminalEntry: React.FC<AgentTerminalCompositionProps> = (props) => {
  return <AgentTerminal {...props} />;
};

const AiChatReplyEntry: React.FC<AiChatReplyCompositionProps> = (props) => {
  return <AiChatReply {...props} />;
};

const StatRollEntry: React.FC<StatRollCompositionProps> = (props) => {
  return <StatRoll {...props} />;
};

const NotificationPopEntry: React.FC<NotificationPopCompositionProps> = (
  props,
) => {
  return <NotificationPop {...props} />;
};

const FullStopEntry: React.FC<FullStopCompositionProps> = (props) => {
  return <FullStop {...props} />;
};

const CallToActionEntry: React.FC<CallToActionCompositionProps> = (props) => {
  return <CallToAction {...props} />;
};

export const RemotionRoot: React.FC = () => {
  const totalFrames = countProjectFrames(defaultProject.scenes);

  return (
    <>
      <Composition
        id="FullVideo"
        component={FullVideo}
        schema={videoProjectSchema}
        defaultProps={defaultProject}
        durationInFrames={totalFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        calculateMetadata={({ props }) => ({
          durationInFrames: countProjectFrames(props.scenes),
          fps: props.fps,
          width: props.width,
          height: props.height,
        })}
      />

      <Composition
        id="HeroShowcase"
        component={HeroShowcaseEntry}
        schema={heroShowcasePropsSchema}
        defaultProps={{
          brand: defaultProject.brand,
          firstHeadline: "Turn any product URL into motion.",
          secondHeadline: "Ready for demo day in seconds.",
        }}
        durationInFrames={135}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="WordWheel"
        component={WordWheelEntry}
        schema={wordWheelPropsSchema}
        defaultProps={{
          brand: defaultProject.brand,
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
        id="UiHover3D"
        component={UiHover3DEntry}
        schema={uiHover3DPropsSchema}
        defaultProps={{
          brand: defaultProject.brand,
          windowLabel: "Velo Motions Workspace",
        }}
        durationInFrames={180}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="WordToSentenceTyping"
        component={WordToSentenceTypingEntry}
        schema={wordToSentenceTypingPropsSchema}
        defaultProps={{
          brand: defaultProject.brand,
          leadWord: "Ideas",
          fullSentence: "Ideas turn into motion",
        }}
        durationInFrames={86}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="AgentTerminal"
        component={AgentTerminalEntry}
        schema={agentTerminalPropsSchema}
        defaultProps={{
          brand: defaultProject.brand,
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
        id="AiChatReply"
        component={AiChatReplyEntry}
        schema={aiChatReplyPropsSchema}
        defaultProps={{
          brand: defaultProject.brand,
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
        id="StatRoll"
        component={StatRollEntry}
        schema={statRollPropsSchema}
        defaultProps={{
          brand: defaultProject.brand,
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
        id="NotificationPop"
        component={NotificationPopEntry}
        schema={notificationPopPropsSchema}
        defaultProps={{
          brand: defaultProject.brand,
          badgeCount: 3,
          title: "Launch video ready to ship",
          body: "All 10 scenes rendered at 1080p.\nBrand colors and pacing verified.\nReady to share with your team.",
          timeLabel: "Now",
        }}
        durationInFrames={135}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="FullStop"
        component={FullStopEntry}
        schema={fullStopPropsSchema}
        defaultProps={{
          brand: defaultProject.brand,
          text: "Every frame ends with clarity.",
        }}
        durationInFrames={133}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="CallToAction"
        component={CallToActionEntry}
        schema={callToActionPropsSchema}
        defaultProps={{
          brand: defaultProject.brand,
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
