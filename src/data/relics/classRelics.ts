import type { Relic } from "../../types/relic";

export const classRelics: Relic[] = [
  {
    id: "relic-burning-blood",
    name: "Burning Blood",
    rarity: "Starter",
    class: "Ironclad",
    description: "At the end of combat, heal 6 HP.",
    tags: ["healing", "starter"],
  },
  {
    id: "relic-ring-of-the-snake",
    name: "Ring of the Snake",
    rarity: "Starter",
    class: "Silent",
    description: "At the start of each combat, draw 2 additional cards.",
    tags: ["draw", "starter"],
  },
  {
    id: "relic-cracked-core",
    name: "Cracked Core",
    rarity: "Starter",
    class: "Defect",
    description: "At the start of combat, channel 1 Lightning.",
    tags: ["orb", "starter"],
  },
];
