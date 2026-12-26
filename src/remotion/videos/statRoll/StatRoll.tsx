import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { SeparatorReelState, StatRollProps } from "./StatRoll.interface";
import styles from "./StatRoll.module.css";
import { HeadlineText } from "./components/headlineText/HeadlineText";
import { OdometerDigit } from "./components/odometerDigit/OdometerDigit";
import { useStatRoll } from "./useStatRoll";

const StatSeparator: React.FC<{ state: SeparatorReelState }> = ({ state }) => {
  const sepRef = useCssVariables<HTMLSpanElement>({
    "--sep-opacity": String(state.opacity),
  });

  return (
    <span ref={sepRef} className={styles.separator}>
      {state.char}
    </span>
  );
};

export const StatRoll: React.FC<StatRollProps> = ({
  brand,
  prefixText,
  targetValue,
  suffix = "%",
  trailingText,
}) => {
  const motion = useStatRoll(prefixText, targetValue, trailingText);

  const rootRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--text-color": brand.textColor,
    "--secondary-color": brand.secondaryTextColor,
    "--line-y": `${motion.lineOffsetY}px`,
    "--line-opacity": String(motion.lineOpacity),
    "--line-blur": `${motion.lineBlur}px`,
    "--stat-opacity": String(motion.statOpacity),
    "--stat-max-width": `${motion.statMaxWidth}px`,
    "--stat-gap": `${motion.statGap}em`,
    "--stat-y": `${motion.statOffsetY}px`,
    "--suffix-opacity": String(motion.suffixOpacity),
    "--suffix-x": `${motion.suffixOffsetX}px`,
    "--trailing-opacity": String(motion.trailingOpacity),
    "--trailing-y": `${motion.trailingOffsetY}px`,
  });

  return (
    <div ref={rootRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          <HeadlineText words={motion.prefixWords} color={brand.textColor} />
          <span className={styles.statCluster}>
            <span className={styles.digitsGroup}>
              {motion.tokens.map((token) =>
                token.kind === "digit" ? (
                  <OdometerDigit
                    key={token.id}
                    position={token.position}
                    blurY={token.blurY}
                    opacity={token.opacity}
                    hideZero={token.hideZero}
                    revealWidth={token.revealWidth}
                    color={brand.textColor}
                  />
                ) : (
                  <StatSeparator key={token.id} state={token} />
                )
              )}
            </span>
            {suffix ? <span className={styles.suffix}>{suffix}</span> : null}
            {trailingText ? (
              <span className={styles.trailing}>{trailingText}</span>
            ) : null}
          </span>
        </div>
      </AbsoluteFill>
    </div>
  );
};
