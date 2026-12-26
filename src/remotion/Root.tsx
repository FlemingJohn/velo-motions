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
  aiChatReplyPropsSchema,
  callToActionPropsSchema,
  fullStopPropsSchema,
  heroShowcasePropsSchema,
  uiHover3DPropsSchema,
  videoProjectSchema,
  wordToSentenceTypingPropsSchema,
} from "@/shared/types/project";
import { FullVideo } from "./FullVideo";
import { AiChatReply } from "./videos/aiChatReply/AiChatReply";
import { CallToAction } from "./videos/callToAction/CallToAction";
import { FullStop } from "./videos/fullStop/FullStop";
import { HeroShowcase } from "./videos/heroShowcase/HeroShowcase";
import { UiHover3D } from "./videos/uiHover3D/UiHover3D";
import { WordToSentenceTyping } from "./videos/wordToSentenceTyping/WordToSentenceTyping";

type HeroShowcaseCompositionProps = z.infer<typeof heroShowcasePropsSchema>;
type UiHover3DCompositionProps = z.infer<typeof uiHover3DPropsSchema>;
type WordToSentenceTypingCompositionProps = z.infer<
  typeof wordToSentenceTypingPropsSchema
>;
type AiChatReplyCompositionProps = z.infer<typeof aiChatReplyPropsSchema>;
type FullStopCompositionProps = z.infer<typeof fullStopPropsSchema>;
type CallToActionCompositionProps = z.infer<typeof callToActionPropsSchema>;

const HeroShowcaseEntry: React.FC<HeroShowcaseCompositionProps> = (props) => {
  return <HeroShowcase {...props} />;
};

const UiHover3DEntry: React.FC<UiHover3DCompositionProps> = (props) => {
  return <UiHover3D {...props} />;
};

const WordToSentenceTypingEntry: React.FC<
  WordToSentenceTypingCompositionProps
> = (props) => {
  return <WordToSentenceTyping {...props} />;
};

const AiChatReplyEntry: React.FC<AiChatReplyCompositionProps> = (props) => {
  return <AiChatReply {...props} />;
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
