import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { CarouselCardState } from "../../useRollCall";
import type { AvatarCarouselProps } from "./AvatarCarousel.interface";
import styles from "./AvatarCarousel.module.css";

const tintClasses = [styles.tint0, styles.tint1, styles.tint2, styles.tint3];

interface AvatarCardProps {
  card: CarouselCardState;
}

const AvatarCard: React.FC<AvatarCardProps> = ({ card }) => {
  const cardRef = useCssVariables<HTMLDivElement>({
    "--card-x": `${card.offsetX}px`,
    "--card-scale": String(card.scale),
    "--card-opacity": String(card.opacity),
    "--card-z": String(card.zIndex),
    "--card-shadow": String(card.shadowBoost),
  });

  const tintClass = tintClasses[card.tintIndex] ?? styles.tint0;

  return (
    <div ref={cardRef} className={`${styles.card} ${tintClass}`}>
      <svg className={styles.svg} viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="24" r="11" fill="currentColor" />
        <path
          d="M11 58c0-11.5 9.5-18.5 21-18.5S53 46.5 53 58"
          fill="currentColor"
        />
      </svg>
    </div>
  );
};

export const AvatarCarousel: React.FC<AvatarCarouselProps> = ({
  brand,
  cards,
}) => {
  const trackRef = useCssVariables<HTMLDivElement>({
    "--card-color": brand.cardColor,
    "--primary-color": brand.primaryColor,
    "--accent-color": brand.accentColor,
  });

  return (
    <div ref={trackRef} className={styles.track}>
      {cards.map((card, index) => (
        <AvatarCard key={index} card={card} />
      ))}
    </div>
  );
};
