import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { IntegrationOrbitProps } from "./IntegrationOrbit.interface";
import styles from "./IntegrationOrbit.module.css";
import { HubTile } from "./components/hubTile/HubTile";
import { OrbitNode } from "./components/orbitNode/OrbitNode";
import { OrbitRing } from "./components/orbitRing/OrbitRing";
import { useIntegrationOrbit } from "./useIntegrationOrbit";

export const IntegrationOrbit: React.FC<IntegrationOrbitProps> = ({
  brand,
  nodes,
}) => {
  const motion = useIntegrationOrbit(nodes);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          {motion.rings.map((ring) => (
            <OrbitRing
              key={ring.key}
              diameterPx={ring.diameterPx}
              borderOpacity={ring.borderOpacity}
              scale={ring.scale}
            />
          ))}

          {motion.orbitNodes.map((node) => (
            <OrbitNode
              key={node.key}
              label={node.label}
              iconKey={node.iconKey}
              useMonogram={node.useMonogram}
              offsetX={node.offsetX}
              offsetY={node.offsetY}
              scale={node.scale}
              opacity={node.opacity}
              cardColor={brand.cardColor}
              textColor={brand.textColor}
            />
          ))}

          <HubTile
            brand={brand}
            scale={motion.hubScale}
            glowOpacity={motion.hubGlowPulse}
          />
        </div>
      </AbsoluteFill>
    </div>
  );
};
