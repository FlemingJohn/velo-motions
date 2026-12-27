import React from "react";
import { Series } from "remotion";
import type { Brand, VideoProject, VideoScene } from "@/shared/types/project";
import { AgentTerminal } from "./videos/agentTerminal/AgentTerminal";
import { AiChatReply } from "./videos/aiChatReply/AiChatReply";
import { AiChecklist } from "./videos/aiChecklist/AiChecklist";
import { AvatarStatLine } from "./videos/avatarStatLine/AvatarStatLine";
import { ButtonWord } from "./videos/buttonWord/ButtonWord";
import { CallToAction } from "./videos/callToAction/CallToAction";
import { ChatConversation } from "./videos/chatConversation/ChatConversation";
import { CloseTheTabs } from "./videos/closeTheTabs/CloseTheTabs";
import { DecodeDrop } from "./videos/decodeDrop/DecodeDrop";
import { DialIn } from "./videos/dialIn/DialIn";
import { DockLift } from "./videos/dockLift/DockLift";
import { EchoWord } from "./videos/echoWord/EchoWord";
import { FeatureWall } from "./videos/featureWall/FeatureWall";
import { FullStop } from "./videos/fullStop/FullStop";
import { HeroShowcase } from "./videos/heroShowcase/HeroShowcase";
import { LetterSnap } from "./videos/letterSnap/LetterSnap";
import { LogoToggle } from "./videos/logoToggle/LogoToggle";
import { LogoUnfold } from "./videos/logoUnfold/LogoUnfold";
import { NotificationPop } from "./videos/notificationPop/NotificationPop";
import { SingleCommandLine } from "./videos/singleCommandLine/SingleCommandLine";
import { StatRoll } from "./videos/statRoll/StatRoll";
import { UiHover3D } from "./videos/uiHover3D/UiHover3D";
import { VerticalLabelPopIn } from "./videos/verticalLabelPopIn/VerticalLabelPopIn";
import { WordPulse } from "./videos/wordPulse/WordPulse";
import { WordToSentenceTyping } from "./videos/wordToSentenceTyping/WordToSentenceTyping";
import { WordWheel } from "./videos/wordWheel/WordWheel";

function renderScene(scene: VideoScene, brand: Brand) {
  switch (scene.templateName) {
    case "logo-unfold":
      return <LogoUnfold brand={brand} {...scene.data} />;
    case "hero-showcase":
      return <HeroShowcase brand={brand} {...scene.data} />;
    case "word-pulse":
      return <WordPulse brand={brand} {...scene.data} />;
    case "word-wheel":
      return <WordWheel brand={brand} {...scene.data} />;
    case "button-word":
      return <ButtonWord brand={brand} {...scene.data} />;
    case "3d-ui-hover":
      return <UiHover3D brand={brand} {...scene.data} />;
    case "close-the-tabs":
      return <CloseTheTabs brand={brand} {...scene.data} />;
    case "word-to-sentence-typing":
      return <WordToSentenceTyping brand={brand} {...scene.data} />;
    case "single-command-line":
      return <SingleCommandLine brand={brand} {...scene.data} />;
    case "agent-terminal":
      return <AgentTerminal brand={brand} {...scene.data} />;
    case "ai-checklist":
      return <AiChecklist brand={brand} {...scene.data} />;
    case "vertical-label-pop-in":
      return <VerticalLabelPopIn brand={brand} {...scene.data} />;
    case "ai-chat-reply":
      return <AiChatReply brand={brand} {...scene.data} />;
    case "chat-conversation":
      return <ChatConversation brand={brand} {...scene.data} />;
    case "feature-wall":
      return <FeatureWall brand={brand} {...scene.data} />;
    case "decode-drop":
      return <DecodeDrop brand={brand} {...scene.data} />;
    case "letter-snap":
      return <LetterSnap brand={brand} {...scene.data} />;
    case "stat-roll":
      return <StatRoll brand={brand} {...scene.data} />;
    case "dial-in":
      return <DialIn brand={brand} {...scene.data} />;
    case "avatar-stat-line":
      return <AvatarStatLine brand={brand} {...scene.data} />;
    case "echo-word":
      return <EchoWord brand={brand} {...scene.data} />;
    case "notification-pop":
      return <NotificationPop brand={brand} {...scene.data} />;
    case "dock-lift":
      return <DockLift brand={brand} {...scene.data} />;
    case "logo-toggle":
      return <LogoToggle brand={brand} {...scene.data} />;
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
