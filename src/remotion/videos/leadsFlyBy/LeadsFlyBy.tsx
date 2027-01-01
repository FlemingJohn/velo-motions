import React, { useId } from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { LeadsFlyByProps } from "./LeadsFlyBy.interface";
import styles from "./LeadsFlyBy.module.css";
import { HeadlineCenter } from "./components/headlineCenter/HeadlineCenter";
import { LeadPill } from "./components/leadPill/LeadPill";
import { useLeadsFlyBy } from "./useLeadsFlyBy";

export const LeadsFlyBy: React.FC<LeadsFlyByProps> = ({
  brand,
  headline,
  names,
}) => {
  const rawId = useId();
  const filterId = `leads-whip-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const motion = useLeadsFlyBy(names);

  const rootRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--exit-opacity": String(motion.exitOpacity),
    "--exit-filter": motion.exitBlurX > 0.3 ? `url(#${filterId})` : "none",
  });

  return (
    <div ref={rootRef}>
      <svg className={styles.filterDefs} aria-hidden="true">
        <defs>
          <filter
            id={filterId}
            x="-40%"
            y="-10%"
            width="180%"
            height="120%"
          >
            <feGaussianBlur stdDeviation={`${motion.exitBlurX.toFixed(2)} 0`} />
          </filter>
        </defs>
      </svg>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.whipStage}>
          <div className={styles.pillLayer}>
            {motion.pills.map((pill) => (
              <LeadPill key={pill.id} brand={brand} state={pill} />
            ))}
          </div>
          <HeadlineCenter
            text={headline}
            color={brand.textColor}
            offsetX={motion.headlineOffsetX}
            opacity={motion.headlineOpacity}
          />
        </div>
      </AbsoluteFill>
    </div>
  );
};
