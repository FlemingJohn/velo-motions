import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { TeamWallProps } from "./TeamWall.interface";
import styles from "./TeamWall.module.css";
import { MemberCard } from "./components/memberCard/MemberCard";
import { useTeamWall } from "./useTeamWall";

export const TeamWall: React.FC<TeamWallProps> = ({ brand, members }) => {
  const motion = useTeamWall(members);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--wall-scale": String(motion.wallScale),
    "--wall-pan-x": `${motion.panX}px`,
    "--wall-pan-y": `${motion.panY}px`,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.studioBackdrop} aria-hidden="true" />
        <div className={styles.stage}>
          <div className={styles.wallCenter}>
            {motion.cards.map((card) => (
              <MemberCard key={card.key} brand={brand} state={card} />
            ))}
          </div>
        </div>
        <div className={styles.vignette} aria-hidden="true" />
      </AbsoluteFill>
    </div>
  );
};
