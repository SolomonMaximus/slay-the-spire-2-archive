import type { Card } from "../../types/card";

export const silentCards: Card[] = [
  {
    id: "silent-neutralize",
    name: "Neutralize",
    class: "Silent",
    rarity: "Starter",
    type: "Attack",
    cost: 0,
    description: "Deal 3 damage. Apply 1 Weak.",
    upgradedDescription: "Deal 4 damage. Apply 2 Weak.",
    damage: 3,
    tags: ["weak", "starter"],
  },
];
