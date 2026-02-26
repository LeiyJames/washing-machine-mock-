<template>
  <section class="space-y-6">
    <header class="space-y-1">
      <h1 class="text-2xl font-semibold tracking-tight">
        Settings
      </h1>
      <p class="text-sm text-muted-foreground">
        Manage local data for this demo portal.
      </p>
    </header>

    <div class="rounded-lg border bg-card p-4 space-y-4">
      <h2 class="text-sm font-medium tracking-tight">
        Data
      </h2>
      <div class="flex flex-col sm:flex-row gap-2">
        <button
          class="inline-flex items-center justify-center rounded-md border bg-primary text-primary-foreground px-4 py-2 text-sm font-medium active:scale-95"
          @click="handleSeed"
        >
          Re-seed demo data
        </button>
        <button
          class="inline-flex items-center justify-center rounded-md border border-destructive text-destructive px-4 py-2 text-sm font-medium active:scale-95"
          @click="handleClear"
        >
          Clear all local data
        </button>
      </div>
      <p class="text-xs text-muted-foreground">
        Data is stored only in your browser&apos;s localStorage and is safe to clear at any time.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useMachines } from '~/composables/useMachines';
import { useBookings } from '~/composables/useBookings';
import { useUsageLogs } from '~/composables/useUsageLogs';
import { removeLocalItem } from '~/utils/storage';

const { seedDemoData, clearAll } = useMachines();
const { bookings } = useBookings();
const { logs } = useUsageLogs();

const handleSeed = () => {
  seedDemoData();
};

const handleClear = () => {
  clearAll();
  bookings.value = [];
  logs.value = [];
  removeLocalItem('washing-bookings');
  removeLocalItem('washing-usage-logs');
};
</script>
