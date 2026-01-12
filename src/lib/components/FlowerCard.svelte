<script lang="ts">
  import type { Flower } from '$lib/types/flowers';

  let { flower, onremove }: { flower: Flower; onremove?: () => void } = $props();
</script>

<div class="card flex gap-4 items-start">
  <img
    src={flower.imageUrl}
    alt={flower.name}
    class="w-20 h-20 object-cover rounded-lg flex-shrink-0"
    loading="lazy"
  />
  <div class="flex-1 min-w-0">
    <h3 class="font-serif text-lg font-semibold text-forest mb-1 truncate">{flower.name}</h3>
    {#if flower.description}
      <p class="text-sm text-warm-gray line-clamp-2">{flower.description}</p>
    {/if}
    <a
      href={flower.url}
      target="_blank"
      rel="noopener noreferrer"
      class="text-xs text-terracotta hover:underline mt-2 inline-block"
    >
      View on Johnny's Seeds →
    </a>
  </div>
  {#if onremove}
    <button
      onclick={onremove}
      class="flex-shrink-0 w-8 h-8 rounded-full bg-warm-gray/10 hover:bg-warm-gray/20 flex items-center justify-center text-warm-gray hover:text-forest transition-colors"
      aria-label="Remove {flower.name}"
    >
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
      </svg>
    </button>
  {/if}
</div>

<style>
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
</style>
