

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
  callToActionPropsSchema,
  heroShowcasePropsSchema,
  videoProjectSchema,
} from "@/shared/types/project";
import { FullVideo } from "./FullVideo";
import { CallToAction } from "./videos/callToAction/CallToAction";
import { HeroShowcase } from "./videos/heroShowcase/HeroShowcase";

type HeroShowcaseCompositionProps = z.infer<typeof heroShowcasePropsSchema>;
type CallToActionCompositionProps = z.infer<typeof callToActionPropsSchema>;

const HeroShowcaseEntry: React.FC<HeroShowcaseCompositionProps> = (props) => {
  return <HeroShowcase {...props} />;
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
