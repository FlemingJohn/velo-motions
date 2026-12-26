import React from "react";
import { Series } from "remotion";
import type { Brand, VideoProject, VideoScene } from "@/shared/types/project";
import { AiChatReply } from "./videos/aiChatReply/AiChatReply";
import { CallToAction } from "./videos/callToAction/CallToAction";
import { FullStop } from "./videos/fullStop/FullStop";
import { HeroShowcase } from "./videos/heroShowcase/HeroShowcase";
import { UiHover3D } from "./videos/uiHover3D/UiHover3D";
import { WordToSentenceTyping } from "./videos/wordToSentenceTyping/WordToSentenceTyping";

function renderScene(scene: VideoScene, brand: Brand) {
  switch (scene.templateName) {
    case "hero-showcase":
      return <HeroShowcase brand={brand} {...scene.data} />;
    case "3d-ui-hover":
      return <UiHover3D brand={brand} {...scene.data} />;
    case "word-to-sentence-typing":
      return <WordToSentenceTyping brand={brand} {...scene.data} />;
    case "ai-chat-reply":
      return <AiChatReply brand={brand} {...scene.data} />;
    case "full-stop":
      return <FullStop brand={brand} {...scene.data} />;
    case "call-to-action":
      return <CallToAction brand={brand} {...scene.data} />;
  }
}

export const FullVideo: React.FC<VideoProject> = ({ brand, scenes }) => {
  return (
    <Series>
      {scenes.map((scene) => (
        <Series.Sequence
          key={scene.id}
          durationInFrames={scene.durationInFrames}
        >
          {renderScene(scene, brand)}
        </Series.Sequence>
      ))}
    </Series>
  );
};
