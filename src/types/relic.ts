export type RelicRarity =
  | "Starter"
  | "Common"
  | "Uncommon"
  | "Rare"
  | "Boss"
  | "Shop"
  | "Event";

export type RelicClass =
  | "Ironclad"
  | "Silent"
  | "Defect"
  | "Regent"
  | "Necrobinder"
  | "Any";

export type Relic = {
  id: string;
  name: string;
  rarity: RelicRarity;
  class: RelicClass;
  description: string;
  flavorText?: string;
  tags?: string[];
  image?: string;
};
