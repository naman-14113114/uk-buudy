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
  removes: string[];
  discCount: number;
  textureImage: string;
}

const filterStages: FilterStage[] = [
  {
    id: "stage-1-2",
    stageNumbers: "1–2",
    shortName: "Mesh pre-filter",
    watermarkNumber: "1",
    title: "The grit never gets in.",
    description:
      "Water hits a stainless mesh and a PP cotton screen first. Rust flakes, sand and pipe scale stop here, before they can reach the media — or settle onto fine hair and leave it feeling gritty and dull.",
    removes: ["Rust", "Sand", "Pipe scale"],
    discCount: 2,
    textureImage: productAsset("filtration/mesh.svg", "buudy-shower-head"),
  },
  {
    id: "stage-3-5",
    stageNumbers: "3–5",
    shortName: "KDF-55",
    watermarkNumber: "2",
    title: "Metals and chlorine, out by chemistry.",
    description:
      "KDF-55 copper-zinc granules swap electrons with lead, mercury and free chlorine, turning them into harmless compounds. Calcium sulfite keeps working at full efficiency in steaming hot water, where carbon alone gives up.",
    removes: ["Lead", "Mercury", "Free chlorine"],
    discCount: 3,
    textureImage: productAsset("filtration/kdf.svg", "buudy-shower-head"),
  },
  {
    id: "stage-6-7",
    stageNumbers: "6–7",
    shortName: "Vitamin C core",
    watermarkNumber: "3",
    title: "The Vitamin C core.",
    description:
      "An ascorbic acid cartridge neutralizes chlorine and chloramine on contact — including the chloramines standard carbon filters let straight through. It is the stage you feel first: less scalp tightness, less redness, and restored skin-neutral pH.",
    removes: ["Chlorine", "Chloramine"],
    discCount: 2,
    textureImage: productAsset("filtration/vitamin-c.svg", "buudy-shower-head"),
  },
  {
    id: "stage-8-12",
    stageNumbers: "8–12",
    shortName: "Alkaline ion core",
    watermarkNumber: "4",
    title: "The Alkaline Ion core.",
    description:
      "Tourmaline, maifan stone and alkaline ceramic nudge pH toward skin-neutral and release negative ions. Water feels softer on the scalp and rinses cleaner from the strand, so conditioner can do its job.",
    removes: ["Harsh pH", "Mineral residue"],
    discCount: 5,
    textureImage: productAsset("filtration/alkaline-ion.svg", "buudy-shower-head"),
  },
  {
    id: "stage-13-15",
    stageNumbers: "13–15",
    shortName: "Carbon polish",
    watermarkNumber: "5",
    title: "A final polish.",
    description:
      "Activated carbon and a microporous cotton layer take out odor, residual taste and any remaining fines before water reaches the spray face. Mineral balls condition water so conditioner rinses clean without residue.",
    removes: ["Odor", "Remaining fines"],
    discCount: 3,
    textureImage: productAsset("filtration/carbon.svg", "buudy-shower-head"),
  },
  {
    id: "what-reaches-you",
    stageNumbers: "↓",
    shortName: "What reaches you",
    watermarkNumber: "6",
    title: "Water your scalp can recover in.",
    description:
      "Chlorine-free, pH-balanced, metal-free — every rinse, for 90 days per cartridge. Pure, high-pressure water that protects your skin barrier, keeps blondes from turning brassy, and lets your hair shine naturally.",
    removes: ["99% of tap impurities", "Chlorine & heavy metals", "Hard water dryness"],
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
            Follow a drop of water through all <em className="buudy-italic">fifteen stages.</em>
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
            <span>Removes</span>
            {activeStage.removes.map((item) => (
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
