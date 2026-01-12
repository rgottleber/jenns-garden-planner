<script lang="ts">
  import type { Flower } from '$lib/types/flowers';
  import type { PlantingRecommendation } from '$lib/types/flowers';
  import {
    calculatePlantingSchedule,
    sortRecommendationsByDate,
    groupRecommendationsByMonth
  } from '$lib/utils/plantingCalculator';
  import { formatShortDate } from '$lib/utils/dateUtils';

  let {
    zone,
    flowers,
    lastFrostDate
  }: {
    zone: string;
    flowers: Flower[];
    lastFrostDate?: Date;
  } = $props();

  let recommendations = $derived(
    flowers.map((flower) => calculatePlantingSchedule(flower, zone, lastFrostDate))
  );

  let sortedRecommendations = $derived(sortRecommendationsByDate(recommendations));

  let groupedByMonth = $derived(groupRecommendationsByMonth(sortedRecommendations));
</script>

<div class="space-y-8">
  <div class="card">
    <h2 class="font-serif text-3xl text-forest mb-2">Your Planting Timeline</h2>
    <p class="text-warm-gray">
      Zone <strong>{zone}</strong> • {flowers.length} flower{flowers.length !== 1 ? 's' : ''}
    </p>
  </div>

  {#each Array.from(groupedByMonth.entries()) as [month, recs]}
    <div>
      <h3 class="font-serif text-2xl text-forest mb-4">{month}</h3>
      <div class="space-y-4">
        {#each recs as rec}
          <div class="card">
            <div class="flex gap-4">
              <img
                src={rec.flowerImageUrl}
                alt={rec.flowerName}
                class="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                loading="lazy"
              />
              <div class="flex-1">
                <h4 class="font-serif text-xl text-forest mb-2">{rec.flowerName}</h4>

                <div class="space-y-2 mb-3">
                  {#if rec.sowIndoorsDate}
                    <div class="flex items-center gap-2">
                      <span class="px-3 py-1 bg-lavender/30 text-forest text-sm rounded-full">
                        Sow Indoors
                      </span>
                      <span class="text-sm font-medium">{formatShortDate(rec.sowIndoorsDate)}</span>
                    </div>
                  {/if}

                  {#if rec.transplantDate}
                    <div class="flex items-center gap-2">
                      <span class="px-3 py-1 bg-peach/30 text-forest text-sm rounded-full">
                        Transplant
                      </span>
                      <span class="text-sm font-medium">{formatShortDate(rec.transplantDate)}</span>
                    </div>
                  {/if}

                  {#if rec.directSeedDate}
                    <div class="flex items-center gap-2">
                      <span class="px-3 py-1 bg-sage/30 text-forest text-sm rounded-full">
                        Direct Seed
                      </span>
                      <span class="text-sm font-medium">{formatShortDate(rec.directSeedDate)}</span>
                    </div>
                  {/if}

                  {#if rec.harvestStartDate}
                    <div class="flex items-center gap-2">
                      <span class="px-3 py-1 bg-terracotta/30 text-forest text-sm rounded-full">
                        Harvest
                      </span>
                      <span class="text-sm font-medium">
                        {formatShortDate(rec.harvestStartDate)}
                        {#if rec.harvestEndDate}
                          - {formatShortDate(rec.harvestEndDate)}
                        {/if}
                      </span>
                    </div>
                  {/if}
                </div>

                <details class="text-sm">
                  <summary class="cursor-pointer text-terracotta hover:underline">
                    Growing Details
                  </summary>
                  <ul class="mt-2 space-y-1 text-warm-gray list-disc list-inside">
                    {#each rec.notes as note}
                      <li>{note}</li>
                    {/each}
                  </ul>
                </details>
              </div>
            </div>
          </div>
        {/each}
      </div>
    </div>
  {/each}

  {#if recommendations.length === 0}
    <div class="card text-center py-12">
      <p class="text-warm-gray">No planting recommendations available.</p>
    </div>
  {/if}
</div>
