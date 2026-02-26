<template>
  <div class="min-h-screen bg-background text-foreground flex flex-col">
    <RightNav />
    <main class="flex-1 max-w-5xl mx-auto w-full px-4 py-6">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import RightNav from '~/components/RightNav.vue';
</script>
