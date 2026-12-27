import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import { DockTile } from "../dockTile/DockTile";
import type { DockShelfProps } from "./DockShelf.interface";
import styles from "./DockShelf.module.css";

const BASE_SLOT = 196;

export const DockShelf: React.FC<DockShelfProps> = ({
  brand,
  shelfWidth,
  dockOffsetY,
  sideShift,
}) => {
  const wrapRef = useCssVariables<HTMLDivElement>({
    "--dock-y": `${dockOffsetY}px`,
    "--shelf-width": `${shelfWidth}px`,
  });

  return (
    <div ref={wrapRef} className={styles.wrap}>
      <div className={styles.shelf} />
      <DockTile
        brand={brand}
        iconKind="folder"
        offsetX={-BASE_SLOT * 2 + sideShift}
      />
      <DockTile
        brand={brand}
        iconKind="mail"
        offsetX={-BASE_SLOT + sideShift}
      />
      <DockTile
        brand={brand}
        iconKind="calendar"
        offsetX={BASE_SLOT - sideShift}
      />
      <DockTile
        brand={brand}
        iconKind="sliders"
        offsetX={BASE_SLOT * 2 - sideShift}
      />
    </div>
  );
};
