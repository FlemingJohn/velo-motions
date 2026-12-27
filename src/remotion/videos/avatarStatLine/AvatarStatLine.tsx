import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { AvatarStatLineProps } from "./AvatarStatLine.interface";
import styles from "./AvatarStatLine.module.css";
import { AvatarStack } from "./components/avatarStack/AvatarStack";
import { StatClaim } from "./components/statClaim/StatClaim";
import { useAvatarStatLine } from "./useAvatarStatLine";

export const AvatarStatLine: React.FC<AvatarStatLineProps> = ({
  brand,
  statLine,
  avatarCount = 4,
}) => {
  const motion = useAvatarStatLine(statLine, avatarCount);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--group-scale": String(motion.groupScale),
    "--group-x": `${motion.groupX}px`,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          <div className={styles.group}>
            <AvatarStack brand={brand} avatars={motion.avatars} />
            <StatClaim
              brand={brand}
              fullText={motion.fullText}
              visibleText={motion.visibleText}
              isCompact={motion.isCompact}
            />
          </div>
        </div>
      </AbsoluteFill>
    </div>
  );
};
