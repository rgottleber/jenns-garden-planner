export interface Flower {
  id: string;
  name: string;
  description: string;
  url: string;
  imageUrl: string;
  growingInfo: GrowingInfo;
}

export interface GrowingInfo {
  daysToMaturity: {
    min: number;
    max: number;
  };
  germination: {
    days: string;
    temperature: string;
  };
  sowing: {
    depth: string;
    transplantWeeks?: number;
    directSeed: boolean;
  };
  spacing: string;
  hardiness: 'Annual' | 'Perennial' | 'Biennial';
  lightRequirement: 'Full Sun' | 'Partial Shade' | 'Shade';
}

export interface UserSelection {
  hardinessZone: string;
  selectedFlowers: string[];
  lastFrostDate?: Date;
}

export interface PlantingRecommendation {
  flowerId: string;
  flowerName: string;
  flowerImageUrl: string;
  sowIndoorsDate?: Date;
  transplantDate?: Date;
  directSeedDate?: Date;
  harvestStartDate?: Date;
  harvestEndDate?: Date;
  notes: string[];
}

export interface FlowersData {
  flowers: Flower[];
  metadata: {
    scrapedAt: string;
    totalProducts: number;
    version: string;
  };
}
