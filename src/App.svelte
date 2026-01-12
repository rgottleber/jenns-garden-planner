<script lang="ts">
  import { onMount } from 'svelte';
  import { gardenStore } from '$lib/stores/gardenStore.svelte';
  import ZoneSelector from '$lib/components/ZoneSelector.svelte';
  import FlowerDropdown from '$lib/components/FlowerDropdown.svelte';
  import FlowerList from '$lib/components/FlowerList.svelte';
  import PlantingGuide from '$lib/components/PlantingGuide.svelte';
  import LoadingSpinner from '$lib/components/LoadingSpinner.svelte';

  let step = $state(1);

  onMount(async () => {
    await gardenStore.loadFlowers();
  });

  function handleZoneSelect(zone: string) {
    gardenStore.setZone(zone);
    if (zone) {
      setTimeout(() => {
        step = 2;
      }, 300);
    }
  }

  function handleAddFlower(flowerId: string) {
    gardenStore.addFlower(flowerId);
  }

  function handleRemoveFlower(flowerId: string) {
    gardenStore.removeFlower(flowerId);
  }

  function goToPlantingGuide() {
    step = 3;
  }

  function startOver() {
    gardenStore.clearSelection();
    step = 1;
  }
</script>

<div class="min-h-screen py-8 px-4">
  <div class="max-w-6xl mx-auto">
    <!-- Header -->
    <header class="text-center mb-12">
      <h1 class="font-serif text-5xl md:text-6xl text-forest mb-4">
        Jenn's Garden Planner
      </h1>
      <p class="text-lg text-warm-gray">
        Plan your cut flower garden with personalized planting dates for your zone
      </p>
    </header>

    {#if gardenStore.loading}
      <LoadingSpinner message="Loading flower database..." />
    {:else if gardenStore.error}
      <div class="card text-center max-w-md mx-auto">
        <p class="text-red-600">Error: {gardenStore.error}</p>
        <p class="text-sm text-warm-gray mt-2">
          Please make sure the flower data file is available.
        </p>
      </div>
    {:else}
      <!-- Progress Steps -->
      <div class="flex justify-center mb-8">
        <div class="flex items-center gap-4">
          <div class="flex items-center gap-2">
            <div
              class="w-8 h-8 rounded-full flex items-center justify-center font-semibold
              {step >= 1 ? 'bg-blush text-forest' : 'bg-sage/30 text-warm-gray'}"
            >
              1
            </div>
            <span class="text-sm font-medium {step >= 1 ? 'text-forest' : 'text-warm-gray'}"
              >Zone</span
            >
          </div>
          <div class="w-12 h-0.5 bg-sage/30"></div>
          <div class="flex items-center gap-2">
            <div
              class="w-8 h-8 rounded-full flex items-center justify-center font-semibold
              {step >= 2 ? 'bg-blush text-forest' : 'bg-sage/30 text-warm-gray'}"
            >
              2
            </div>
            <span class="text-sm font-medium {step >= 2 ? 'text-forest' : 'text-warm-gray'}"
              >Flowers</span
            >
          </div>
          <div class="w-12 h-0.5 bg-sage/30"></div>
          <div class="flex items-center gap-2">
            <div
              class="w-8 h-8 rounded-full flex items-center justify-center font-semibold
              {step >= 3 ? 'bg-blush text-forest' : 'bg-sage/30 text-warm-gray'}"
            >
              3
            </div>
            <span class="text-sm font-medium {step >= 3 ? 'text-forest' : 'text-warm-gray'}"
              >Guide</span
            >
          </div>
        </div>
      </div>

      <!-- Step 1: Zone Selection -->
      {#if step === 1}
        <div class="max-w-md mx-auto">
          <div class="card">
            <h2 class="font-serif text-2xl text-forest mb-4">Step 1: Select Your Zone</h2>
            <ZoneSelector onselect={handleZoneSelect} />
          </div>
        </div>
      {/if}

      <!-- Step 2: Flower Selection -->
      {#if step === 2}
        <div class="max-w-5xl mx-auto">
          <div class="grid md:grid-cols-2 gap-6 mb-6">
            <div class="card">
              <h2 class="font-serif text-2xl text-forest mb-4">Step 2: Choose Your Flowers</h2>
              <FlowerDropdown
                flowers={gardenStore.flowers}
                selected={gardenStore.userSelection.selectedFlowers}
                onadd={handleAddFlower}
              />
              <div class="mt-4 pt-4 border-t border-sage/20">
                <p class="text-xs text-warm-gray">
                  Available flowers: {gardenStore.flowers.length}
                </p>
              </div>
            </div>

            <div>
              <FlowerList
                flowers={gardenStore.selectedFlowerDetails}
                onremove={handleRemoveFlower}
              />
            </div>
          </div>

          <div class="flex justify-center gap-4">
            <button onclick={startOver} class="btn-secondary">
              Back to Zone Selection
            </button>
            <button
              onclick={goToPlantingGuide}
              disabled={!gardenStore.canGenerateGuide}
              class="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Create My Planting Guide
            </button>
          </div>
        </div>
      {/if}

      <!-- Step 3: Planting Guide -->
      {#if step === 3}
        <div class="max-w-4xl mx-auto">
          <div class="mb-6 flex justify-center">
            <button onclick={startOver} class="btn-secondary">
              Start Over
            </button>
          </div>

          <PlantingGuide
            zone={gardenStore.userSelection.hardinessZone}
            flowers={gardenStore.selectedFlowerDetails}
            lastFrostDate={gardenStore.userSelection.lastFrostDate}
          />
        </div>
      {/if}
    {/if}

    <!-- Footer -->
    <footer class="text-center mt-16 text-sm text-warm-gray">
      <p>
        Flower data from
        <a href="https://www.johnnyseeds.com" target="_blank" class="text-terracotta hover:underline">
          Johnny's Selected Seeds
        </a>
      </p>
    </footer>
  </div>
</div>
