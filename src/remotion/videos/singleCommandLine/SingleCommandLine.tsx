import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { SingleCommandLineProps } from "./SingleCommandLine.interface";
import styles from "./SingleCommandLine.module.css";
import { CommandBox } from "./components/commandBox/CommandBox";
import { CommandHeadline } from "./components/commandHeadline/CommandHeadline";
import { useSingleCommandLine } from "./useSingleCommandLine";

const HEADLINE_FILTER_ID = "single-command-headline-blur";
const COMMAND_FILTER_ID = "single-command-line-blur";

export const SingleCommandLine: React.FC<SingleCommandLineProps> = ({
  brand,
  headline,
  command,
}) => {
  const motion = useSingleCommandLine(command);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <svg className={styles.filterDefs} aria-hidden="true">
          <defs>
            <filter
              id={HEADLINE_FILTER_ID}
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur stdDeviation={`${motion.headlineBlurX} 0`} />
            </filter>
            <filter
              id={COMMAND_FILTER_ID}
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur stdDeviation={`${motion.commandBlurX} 0`} />
            </filter>
          </defs>
        </svg>

        <div className={styles.stack}>
          <CommandHeadline
            headline={headline}
            offsetX={motion.headlineOffsetX}
            scale={motion.pulseScale}
            opacity={motion.exitOpacity}
            blurX={motion.headlineBlurX}
            filterId={HEADLINE_FILTER_ID}
            textColor={brand.textColor}
          />
          <CommandBox
            visiblePrefix={motion.visiblePrefix}
            visibleRest={motion.visibleRest}
            hiddenTail={motion.hiddenTail}
            cursorOpacity={motion.cursorOpacity}
            fontSizePx={motion.commandFontSize}
            offsetX={motion.commandOffsetX}
            opacity={motion.exitOpacity}
            blurX={motion.commandBlurX}
            underlineProgress={motion.underlineProgress}
            filterId={COMMAND_FILTER_ID}
            textColor={brand.textColor}
            mutedColor={brand.secondaryTextColor}
            accentColor={brand.primaryColor}
          />
        </div>
      </AbsoluteFill>
    </div>
  );
};
