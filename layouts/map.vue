<template>
  <div class="h-full w-full">
    <RightNav />
    <slot />
  </div>
</template>

<script setup lang="ts">
import RightNav from '~/components/RightNav.vue';
</script>
