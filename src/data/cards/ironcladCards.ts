import type { Card } from "../../types/card";

export const ironcladCards: Card[] = [
  {
    id: "ironclad-strike",
    name: "Strike",
    class: "Ironclad",
    rarity: "Starter",
    type: "Attack",
    cost: 1,
    description: "Deal 6 damage.",
    upgradedDescription: "Deal 9 damage.",
    damage: 6,
    tags: ["damage", "starter"],
  },
  {
    id: "ironclad-defend",
    name: "Defend",
    class: "Ironclad",
    rarity: "Starter",
    type: "Skill",
    cost: 1,
    description: "Gain 5 Block.",
    upgradedDescription: "Gain 8 Block.",
    block: 5,
    tags: ["block", "starter"],
  },
];
