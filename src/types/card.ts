export type CardClass =
  | "Ironclad"
  | "Silent"
  | "Defect"
  | "Regent"
  | "Necrobinder"
  | "Colorless";

export type CardRarity = "Starter" | "Common" | "Uncommon" | "Rare";

export type CardType = "Attack" | "Skill" | "Power" | "Status" | "Curse";

export type Card = {
  id: string;
  name: string;
  class: CardClass;
  rarity: CardRarity;
  type: CardType;
  cost: number;
  description: string;
  upgradedDescription?: string;
  damage?: number;
  block?: number;
  magicNumber?: number;
  exhaust?: boolean;
  ethereal?: boolean;
  innate?: boolean;
  tags?: string[];
  image?: string;
};
