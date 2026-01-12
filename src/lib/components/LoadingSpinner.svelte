<script lang="ts">
  let { message = 'Loading...' }: { message?: string } = $props();
</script>

<div class="flex flex-col items-center justify-center py-12">
  <div class="relative w-16 h-16 mb-4">
    <div class="absolute inset-0 border-4 border-lavender rounded-full opacity-25"></div>
    <div class="absolute inset-0 border-4 border-lavender rounded-full border-t-transparent animate-spin"></div>
  </div>
  <p class="text-warm-gray text-sm">{message}</p>
</div>

<style>
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  .animate-spin {
    animation: spin 1s linear infinite;
  }
</style>
