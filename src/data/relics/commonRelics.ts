import type { Relic } from "../../types/relic";

export const commonRelics: Relic[] = [
  {
    id: "relic-anchor",
    name: "Anchor",
    rarity: "Common",
    class: "Any",
    description: "Start each combat with 10 Block.",
    tags: ["block", "combat-start"],
  },
  {
    id: "relic-lantern",
    name: "Lantern",
    rarity: "Common",
    class: "Any",
    description: "Gain 1 Energy on the first turn of combat.",
    tags: ["energy"],
  },
];
