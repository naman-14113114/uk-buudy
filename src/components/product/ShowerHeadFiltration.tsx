"use client";

import { useState } from "react";
import { productAsset } from "@/lib/media";
import styles from "./ShowerHeadFiltration.module.css";

interface FilterStage {
  id: string;
  stageNumbers: string;
  shortName: string;
  watermarkNumber: string;
  title: string;
  description: string;
  tags: string[];
  discCount: number;
  textureImage: string;
}

const filterStages: FilterStage[] = [
  {
    id: "stage-1-7",
    stageNumbers: "1–7",
    shortName: "Mesh pre-filter, KDF-55 & PP cotton",
    watermarkNumber: "1",
    title: "The first pass.",
    description:
      "Incoming water passes through the mesh pre-filter, KDF-55 copper-zinc media and a polypropylene (PP) cotton screen.",
    tags: ["Mesh pre-filter", "KDF-55", "PP cotton"],
    discCount: 7,
    textureImage: productAsset("filtration/mesh.svg", "buudy-shower-head"),
  },
  {
    id: "stage-8-13",
    stageNumbers: "8–13",
    shortName: "Calcium sulfite & activated carbon",
    watermarkNumber: "2",
    title: "Calcium sulfite and carbon.",
    description:
      "Water continues through the next six stages, which contain calcium sulfite and activated carbon.",
    tags: ["Calcium sulfite", "Activated carbon"],
    discCount: 6,
    textureImage: productAsset("filtration/carbon.svg", "buudy-shower-head"),
  },
  {
    id: "stage-14-19",
    stageNumbers: "14–19",
    shortName: "Vitamin C & alkaline ion core",
    watermarkNumber: "3",
    title: "The vitamin C and alkaline ion core.",
    description:
      "The next group combines vitamin C and the alkaline ion core before water moves into the final filtration stages.",
    tags: ["Vitamin C", "Alkaline ion core"],
    discCount: 6,
    textureImage: productAsset("filtration/vitamin-c.svg", "buudy-shower-head"),
  },
  {
    id: "stage-20-25",
    stageNumbers: "20–25",
    shortName: "Mineral balls, tourmaline & micro-mesh",
    watermarkNumber: "4",
    title: "The final pass.",
    description:
      "Water passes through the group containing mineral balls, tourmaline and micro-mesh before reaching the spray face.",
    tags: ["Mineral balls", "Tourmaline", "Micro-mesh"],
    discCount: 6,
    textureImage: productAsset("filtration/alkaline-ion.svg", "buudy-shower-head"),
  },
  {
    id: "what-reaches-you",
    stageNumbers: "↓",
    shortName: "What reaches you",
    watermarkNumber: "5",
    title: "Water your scalp can recover in.",
    description:
      "Chlorine-free, pH-balanced, metal-free — every rinse, for 90 days per cartridge. Pure, high-pressure water that protects your skin barrier, keeps blondes from turning brassy, and lets your hair shine naturally.",
    tags: ["99% of tap impurities", "Chlorine & heavy metals", "Hard water dryness"],
    discCount: 0,
    textureImage: "",
  },
];

export function ShowerHeadFiltration({ className = "" }: { className?: string } = {}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = filterStages[activeIndex];

  return (
    <section
      id="filtration"
      aria-labelledby="shower-filtration-title"
      className={`${styles.section} ${className}`.trim()}
    >
      <div className={`buudy-wrap ${styles.layout}`}>
        <header className={styles.intro}>
          <h2 id="shower-filtration-title" className="buudy-display">
            Follow a drop of water through all <em className="buudy-italic">twenty-five stages.</em>
          </h2>
          <p>Tap a layer or its label to see what it does.</p>
        </header>

        <div className={styles.diagram} role="group" aria-label="Filtration stages">
          <span className={styles.shell} aria-hidden="true" />
          {filterStages.map((stage, index) => {
            const isSelected = activeIndex === index;

            return (
              <button
                key={stage.id}
                type="button"
                aria-pressed={isSelected}
                aria-controls="shower-filtration-detail"
                data-stage={stage.id}
                data-highlighted={isSelected || !activeStage.discCount}
                className={styles.stage}
                onClick={() => setActiveIndex(index)}
              >
                <span className={styles.stack} aria-hidden="true">
                  {Array.from({ length: stage.discCount }, (_, disc) => (
                    <span
                      key={disc}
                      className={styles.disc}
                      style={{ backgroundImage: `url("${stage.textureImage}")` }}
                    />
                  ))}
                </span>
                <span className={styles.label}>
                  <span className={styles.range} aria-hidden={!stage.discCount}>
                    {stage.stageNumbers}
                  </span>
                  <span>{stage.shortName}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div id="shower-filtration-detail" className={styles.detail} aria-live="polite">
          <span className={`buudy-display ${styles.watermark}`} aria-hidden="true">
            {activeStage.watermarkNumber}
          </span>
          <div className={styles.copy}>
            <h3 className="buudy-display">{activeStage.title}</h3>
            <p>{activeStage.description}</p>
          </div>
          <div className={styles.tags}>
            <span>{activeStage.discCount ? "Filter media" : "Removes"}</span>
            {activeStage.tags.map((item) => (
              <span key={item} className={styles.tag}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
