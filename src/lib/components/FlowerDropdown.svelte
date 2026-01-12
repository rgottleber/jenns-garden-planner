<script lang="ts">
  import type { Flower } from '$lib/types/flowers';

  let {
    flowers,
    selected = [],
    onadd
  }: {
    flowers: Flower[];
    selected?: string[];
    onadd: (flowerId: string) => void;
  } = $props();

  let searchTerm = $state('');
  let selectedFlowerId = $state('');

  let filteredFlowers = $derived(
    flowers.filter(
      (f) =>
        f.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !selected.includes(f.id)
    )
  );

  function handleAdd() {
    if (selectedFlowerId) {
      onadd(selectedFlowerId);
      selectedFlowerId = '';
      searchTerm = '';
    }
  }
</script>

<div class="space-y-3">
  <div>
    <label for="search" class="block text-sm font-medium text-forest mb-2">
      Search for flowers
    </label>
    <input
      id="search"
      type="text"
      bind:value={searchTerm}
      placeholder="Type to search (e.g., 'Zinnia', 'Sunflower')..."
      class="input-field"
    />
  </div>

  <div>
    <label for="flower-select" class="block text-sm font-medium text-forest mb-2">
      Select a flower
    </label>
    <select
      id="flower-select"
      bind:value={selectedFlowerId}
      class="input-field text-base"
    >
      <option value="">Choose a flower...</option>
      {#each filteredFlowers.slice(0, 100) as flower}
        <option value={flower.id}>{flower.name}</option>
      {/each}
    </select>
    {#if searchTerm && filteredFlowers.length > 100}
      <p class="text-xs text-warm-gray mt-1">
        Showing first 100 results. Keep typing to narrow down.
      </p>
    {/if}
  </div>

  <button
    onclick={handleAdd}
    disabled={!selectedFlowerId}
    class="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
  >
    Add to My Garden
  </button>
</div>
