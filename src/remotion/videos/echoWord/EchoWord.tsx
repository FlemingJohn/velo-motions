import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { EchoWordProps } from "./EchoWord.interface";
import styles from "./EchoWord.module.css";
import { EchoPillGrid } from "./components/echoPillGrid/EchoPillGrid";
import { StatusLoaderPill } from "./components/statusLoaderPill/StatusLoaderPill";
import { useEchoWord } from "./useEchoWord";

export const EchoWord: React.FC<EchoWordProps> = ({
  brand,
  echoWord,
  finalLabel,
}) => {
  const motion = useEchoWord();

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          {motion.showGrid ? (
            <EchoPillGrid
              brand={brand}
              word={echoWord}
              wallScale={motion.wallScale}
              heroOffsetX={motion.entryOffsetX}
              heroOpacity={motion.heroOpacity}
              heroBlur={motion.heroBlur}
              topRowShift={motion.topRowShift}
              bottomRowShift={motion.bottomRowShift}
              nearOpacity={motion.nearOpacity}
              nearBlur={motion.nearBlur}
              farOpacity={motion.farOpacity}
              farBlur={motion.farBlur}
            />
          ) : null}

          {motion.showStatusPill ? (
            <StatusLoaderPill
              brand={brand}
              label={finalLabel}
              opacity={motion.statusOpacity}
              scale={motion.statusScale}
              labelOpacity={motion.labelOpacity}
              labelBlur={motion.labelBlur}
              iconOpacity={motion.iconOpacity}
              iconScale={motion.iconScale}
              ringCircumference={motion.ringCircumference}
              ringDashOffset={motion.ringDashOffset}
              ringRotation={motion.ringRotation}
              checkLength={motion.checkLength}
              checkDashOffset={motion.checkDashOffset}
            />
          ) : null}
        </div>
      </AbsoluteFill>
    </div>
  );
};
