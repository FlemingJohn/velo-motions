import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { DialTick } from "../../DialIn.interface";
import type { DialWheelProps } from "./DialWheel.interface";
import styles from "./DialWheel.module.css";

interface TickItemProps {
  tick: DialTick;
}

const TickItem: React.FC<TickItemProps> = ({ tick }) => {
  const tickRef = useCssVariables<HTMLSpanElement>({
    "--tick-angle": `${tick.angleDeg}deg`,
    "--tick-opacity": String(tick.opacity),
  });

  if (tick.opacity <= 0.005) {
    return null;
  }

  return (
    <span ref={tickRef} className={styles.tick}>
      {tick.label}
    </span>
  );
};

export const DialWheel: React.FC<DialWheelProps> = ({
  ticks,
  radiusPx,
  fontSizePx,
  needleAngleDeg,
  needleOpacity,
  textColor,
}) => {
  const wheelRef = useCssVariables<HTMLDivElement>({
    "--dial-radius-neg": `-${radiusPx}px`,
    "--dial-font-size": `${fontSizePx}px`,
    "--dial-color": textColor,
    "--needle-angle": `${needleAngleDeg}deg`,
    "--needle-opacity": String(needleOpacity),
  });

  if (needleOpacity <= 0.005 && ticks.every((tick) => tick.opacity <= 0.005)) {
    return null;
  }

  return (
    <div ref={wheelRef} className={styles.wheel}>
      {ticks.map((tick) => (
        <TickItem key={tick.key} tick={tick} />
      ))}
      {needleOpacity > 0.005 ? <div className={styles.needle} /> : null}
    </div>
  );
};
