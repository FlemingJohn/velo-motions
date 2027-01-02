import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { LogoNudgeProps } from "./LogoNudge.interface";
import styles from "./LogoNudge.module.css";
import { NudgeLockup } from "./components/nudgeLockup/NudgeLockup";
import { useLogoNudge } from "./useLogoNudge";

export const LogoNudge: React.FC<LogoNudgeProps> = ({ brand, wordmark }) => {
  const displayWordmark = wordmark?.trim() || brand.productName;
  const motion = useLogoNudge(displayWordmark);

  const rootRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
  });

  return (
    <div ref={rootRef}>
      <AbsoluteFill className={styles.screen}>
        <NudgeLockup
          brand={brand}
          wordmark={displayWordmark}
          gap={motion.gap}
          fontSize={motion.fontSize}
          lockupOffsetX={motion.lockupOffsetX}
          wordOffsetY={motion.wordOffsetY}
          wordOpacity={motion.wordOpacity}
          wordBlur={motion.wordBlur}
          badgeScale={motion.badgeScale}
          badgeOffsetX={motion.badgeOffsetX}
          badgeOffsetY={motion.badgeOffsetY}
          badgeOpacity={motion.badgeOpacity}
          badgeBlur={motion.badgeBlur}
        />
      </AbsoluteFill>
    </div>
  );
};
