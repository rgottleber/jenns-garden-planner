<script lang="ts">
  import type { Flower } from '$lib/types/flowers';
  import FlowerCard from './FlowerCard.svelte';

  let {
    flowers,
    onremove
  }: {
    flowers: Flower[];
    onremove: (flowerId: string) => void;
  } = $props();
</script>

<div class="space-y-4">
  <h3 class="font-serif text-2xl text-forest">Your Garden ({flowers.length})</h3>

  {#if flowers.length === 0}
    <div class="card text-center py-12">
      <svg
        class="w-16 h-16 mx-auto mb-4 text-sage"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M12 6v6m0 0v6m0-6h6m-6 0H6"
        ></path>
      </svg>
      <p class="text-warm-gray">
        No flowers selected yet. Add some flowers to start planning your garden!
      </p>
    </div>
  {:else}
    <div class="grid gap-4 md:grid-cols-2">
      {#each flowers as flower (flower.id)}
        <FlowerCard {flower} onremove={() => onremove(flower.id)} />
      {/each}
    </div>
  {/if}
</div>
