import type { Flower, PlantingRecommendation } from '$lib/types/flowers';
import { getLastFrostDate } from './zoneData';
import { addDays, addWeeks, subtractWeeks, formatDate } from './dateUtils';

export function calculatePlantingSchedule(
  flower: Flower,
  zone: string,
  customLastFrost?: Date
): PlantingRecommendation {
  const currentYear = new Date().getFullYear();
  const lastFrostDate = customLastFrost || getLastFrostDate(zone, currentYear);

  const recommendation: PlantingRecommendation = {
    flowerId: flower.id,
    flowerName: flower.name,
    flowerImageUrl: flower.imageUrl,
    notes: []
  };

  // Calculate sow indoors date
  if (flower.growingInfo.sowing.transplantWeeks) {
    const weeksBeforeLastFrost = flower.growingInfo.sowing.transplantWeeks;
    recommendation.sowIndoorsDate = subtractWeeks(lastFrostDate, weeksBeforeLastFrost);
    recommendation.notes.push(
      `Start seeds indoors ${weeksBeforeLastFrost} weeks before last frost (${formatDate(lastFrostDate)})`
    );
  }

  // Calculate transplant date (at or slightly after last frost for most annuals)
  if (recommendation.sowIndoorsDate) {
    // Most cut flowers are annuals and can be transplanted at last frost
    recommendation.transplantDate = lastFrostDate;
    recommendation.notes.push(`Transplant outdoors after danger of frost has passed`);
  }

  // Calculate direct seed date (if applicable)
  if (flower.growingInfo.sowing.directSeed) {
    // Direct seed 1-2 weeks after last frost for most flowers
    recommendation.directSeedDate = addWeeks(lastFrostDate, 1);
    if (!recommendation.transplantDate) {
      recommendation.notes.push(`Direct seed 1 week after last frost`);
    } else {
      recommendation.notes.push(`Or direct seed 1 week after last frost`);
    }
  }

  // Calculate harvest window
  const maturityDays = flower.growingInfo.daysToMaturity.min;
  const maturityDaysMax = flower.growingInfo.daysToMaturity.max;
  const plantingDate = recommendation.transplantDate || recommendation.directSeedDate;

  if (plantingDate) {
    recommendation.harvestStartDate = addDays(plantingDate, maturityDays);
    recommendation.harvestEndDate = addDays(plantingDate, maturityDaysMax);
    recommendation.notes.push(
      `First harvest ${maturityDays}-${maturityDaysMax} days after planting`
    );
  }

  // Add flower-specific growing details
  recommendation.notes.push(
    `Spacing: ${flower.growingInfo.spacing}`,
    `Light: ${flower.growingInfo.lightRequirement}`,
    `Plant type: ${flower.growingInfo.hardiness}`
  );

  return recommendation;
}

export function sortRecommendationsByDate(recommendations: PlantingRecommendation[]): PlantingRecommendation[] {
  return [...recommendations].sort((a, b) => {
    const dateA = a.sowIndoorsDate || a.directSeedDate || new Date();
    const dateB = b.sowIndoorsDate || b.directSeedDate || new Date();
    return dateA.getTime() - dateB.getTime();
  });
}

export function groupRecommendationsByMonth(recommendations: PlantingRecommendation[]): Map<string, PlantingRecommendation[]> {
  const grouped = new Map<string, PlantingRecommendation[]>();

  recommendations.forEach(rec => {
    const date = rec.sowIndoorsDate || rec.directSeedDate;
    if (date) {
      const monthKey = date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
      if (!grouped.has(monthKey)) {
        grouped.set(monthKey, []);
      }
      grouped.get(monthKey)!.push(rec);
    }
  });

  return grouped;
}
