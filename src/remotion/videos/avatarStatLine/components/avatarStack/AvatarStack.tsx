import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { AvatarItemState } from "../../useAvatarStatLine";
import type { AvatarStackProps } from "./AvatarStack.interface";
import styles from "./AvatarStack.module.css";

const tintClasses = [styles.tint0, styles.tint1, styles.tint2, styles.tint3];

interface AvatarCircleProps {
  item: AvatarItemState;
  isFirst: boolean;
}

const AvatarCircle: React.FC<AvatarCircleProps> = ({ item, isFirst }) => {
  const circleRef = useCssVariables<HTMLDivElement>({
    "--avatar-x": `${item.offsetX}px`,
    "--avatar-opacity": String(item.opacity),
    "--avatar-z": String(item.zIndex),
  });

  const tintClass = tintClasses[item.tintIndex] ?? styles.tint0;

  return (
    <div
      ref={circleRef}
      className={`${styles.avatar} ${isFirst ? styles.avatarFirst : ""} ${tintClass}`}
    >
      <svg className={styles.svg} viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="24" r="11" fill="currentColor" />
        <path
          d="M12 58c0-11 9-18 20-18s20 7 20 18"
          fill="currentColor"
        />
      </svg>
    </div>
  );
};

export const AvatarStack: React.FC<AvatarStackProps> = ({ brand, avatars }) => {
  const stackRef = useCssVariables<HTMLDivElement>({
    "--card-color": brand.cardColor,
    "--primary-color": brand.primaryColor,
    "--accent-color": brand.accentColor,
  });

  return (
    <div ref={stackRef} className={styles.stack}>
      {avatars.map((item, index) => (
        <AvatarCircle key={index} item={item} isFirst={index === 0} />
      ))}
    </div>
  );
};
