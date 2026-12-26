import React, { useId } from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { OdometerDigitProps } from "./OdometerDigit.interface";
import styles from "./OdometerDigit.module.css";

const STEP_EM = 1.72;
const WHEEL_DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

export const OdometerDigit: React.FC<OdometerDigitProps> = ({
  position,
  blurY,
  opacity,
  hideZero,
  revealWidth,
  color,
}) => {
  const rawId = useId();
  const filterId = `odometer-blur-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const wrappedCycle = ((position % 10) + 10) % 10;
  const activeFilter = blurY > 0.35 ? `url(#${filterId})` : "none";
  const widthValue = revealWidth >= 0.999 ? "auto" : `${revealWidth * 0.62}em`;

  const slotRef = useCssVariables<HTMLSpanElement>({
    "--digit-color": color,
    "--digit-opacity": String(opacity),
    "--digit-width": widthValue,
    "--reel-offset": `${-wrappedCycle * STEP_EM}em`,
    "--digit-filter": activeFilter,
  });

  return (
    <span ref={slotRef} className={styles.slot}>
      <svg className={styles.filterDefs} aria-hidden="true">
        <defs>
          <filter
            id={filterId}
            x="-40%"
            y="-90%"
            width="180%"
            height="280%"
          >
            <feGaussianBlur stdDeviation={`0 ${blurY.toFixed(2)}`} />
          </filter>
        </defs>
      </svg>
      <span className={styles.sizer} aria-hidden="true">
        0
      </span>
      <span className={styles.mask}>
        <span className={styles.reel}>
          {WHEEL_DIGITS.map((digit, index) => (
            <span key={index} className={styles.cell}>
              {hideZero && index === 0 && position < 1 ? "" : digit}
            </span>
          ))}
        </span>
      </span>
    </span>
  );
};
