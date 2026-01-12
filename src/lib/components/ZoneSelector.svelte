<script lang="ts">
  import { ZONE_LIST } from '$lib/utils/zoneData';

  let { onselect }: { onselect: (zone: string) => void } = $props();
  let selectedZone = $state('');
</script>

<div class="space-y-4">
  <div>
    <label for="zone" class="block text-sm font-medium text-forest mb-2">
      USDA Hardiness Zone
    </label>
    <select
      id="zone"
      bind:value={selectedZone}
      onchange={() => selectedZone && onselect(selectedZone)}
      class="input-field text-base"
    >
      <option value="">Select your zone...</option>
      {#each ZONE_LIST as zone}
        <option value={zone}>Zone {zone}</option>
      {/each}
    </select>
  </div>

  {#if selectedZone}
    <div class="bg-sage/20 rounded-cozy p-4">
      <p class="text-sm text-forest">
        <strong>Zone {selectedZone}</strong> selected. The app will calculate planting dates based
        on your zone's typical last frost date.
      </p>
    </div>
  {/if}
</div>
