import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { TypingDotState } from "../../ChatBubble.interface";
import type { TypingDotsProps } from "./TypingDots.interface";
import styles from "./TypingDots.module.css";

interface SingleDotProps {
  dot: TypingDotState;
}

const SingleDot: React.FC<SingleDotProps> = ({ dot }) => {
  const dotRef = useCssVariables<HTMLSpanElement>({
    "--dot-opacity": String(dot.opacity),
    "--dot-y": `${dot.offsetY}px`,
  });

  return <span ref={dotRef} className={styles.dot} />;
};

export const TypingDots: React.FC<TypingDotsProps> = ({
  dots,
  groupOpacity,
  color,
}) => {
  const rowRef = useCssVariables<HTMLDivElement>({
    "--dots-group-opacity": String(groupOpacity),
    "--dot-color": color,
  });

  if (groupOpacity <= 0.005) {
    return null;
  }

  return (
    <div ref={rowRef} className={styles.row}>
      {dots.map((dot, index) => (
        <SingleDot key={index} dot={dot} />
      ))}
    </div>
  );
};
