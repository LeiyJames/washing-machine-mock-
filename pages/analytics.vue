<template>
  <section class="pb-16 space-y-8">
    <div class="space-y-8">
      <!-- Header -->
      <header class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 class="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">Analytics Desk</h1>
          <p class="text-muted-foreground mt-2 max-w-2xl text-lg">
            High-level overview of machine availability, utilization, and network activity.
          </p>
        </div>
        <button class="bg-primary/10 text-primary border border-primary/20 px-4 py-2 rounded-full text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors flex items-center gap-2">
          <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
          Export Report
        </button>
      </header>

      <!-- Top KPI cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <!-- Total Fleet -->
        <div class="rounded-3xl border border-border/50 bg-card/40 backdrop-blur-xl p-6 flex flex-col gap-2 relative overflow-hidden group shadow-sm hover:shadow-md transition-all">
          <div class="absolute -right-4 -top-4 p-8 bg-muted/20 rounded-bl-[100px] opacity-50 group-hover:bg-muted/30 transition-colors">
            <svg viewBox="0 0 24 24" class="h-8 w-8 text-muted-foreground/50" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="3" y1="9" x2="21" y2="9"></line>
              <line x1="9" y1="21" x2="9" y2="9"></line>
            </svg>
          </div>
          <p class="text-[11px] font-bold tracking-widest text-muted-foreground uppercase z-10">Total Fleet</p>
          <p class="text-4xl font-black z-10">{{ totalMachines }}</p>
          <p class="text-xs text-muted-foreground z-10 flex items-center gap-1.5 mt-auto pt-2">
             <span class="w-1.5 h-1.5 rounded-full bg-primary"></span>
             Active network size
          </p>
        </div>

        <!-- Available Now -->
        <div class="rounded-3xl border border-border/50 bg-emerald-500/5 backdrop-blur-xl p-6 flex flex-col gap-2 relative overflow-hidden group shadow-sm hover:shadow-md transition-all">
          <div class="absolute -right-4 -top-4 p-8 bg-emerald-500/10 rounded-bl-[100px] opacity-50 group-hover:bg-emerald-500/20 transition-colors">
            <svg viewBox="0 0 24 24" class="h-8 w-8 text-emerald-600/50" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
          </div>
          <p class="text-[11px] font-bold tracking-widest text-emerald-600 dark:text-emerald-400 uppercase z-10">Available Now</p>
          <p class="text-4xl font-black text-emerald-700 dark:text-emerald-300 z-10">{{ availableMachines }}</p>
          <p class="text-xs text-emerald-600/80 dark:text-emerald-400/80 z-10 flex items-center gap-1.5 mt-auto pt-2">
             <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
             {{ availabilityPercent.toFixed(0) }}% idle capacity
          </p>
        </div>

        <!-- In Use -->
        <div class="rounded-3xl border border-border/50 bg-amber-500/5 backdrop-blur-xl p-6 flex flex-col gap-2 relative overflow-hidden group shadow-sm hover:shadow-md transition-all">
          <div class="absolute -right-4 -top-4 p-8 bg-amber-500/10 rounded-bl-[100px] opacity-50 group-hover:bg-amber-500/20 transition-colors">
            <svg viewBox="0 0 24 24" class="h-8 w-8 text-amber-600/50" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
            </svg>
          </div>
          <p class="text-[11px] font-bold tracking-widest text-amber-600 dark:text-amber-400 uppercase z-10">In Use</p>
          <p class="text-4xl font-black text-amber-700 dark:text-amber-300 z-10">{{ inUseMachines }}</p>
          <p class="text-xs text-amber-600/80 dark:text-amber-400/80 z-10 flex items-center gap-1.5 mt-auto pt-2">
             <span class="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
             {{ inUsePercent.toFixed(0) }}% utilization rate
          </p>
        </div>

        <!-- Today's Bookings -->
        <div class="rounded-3xl border border-border/50 bg-blue-500/5 backdrop-blur-xl p-6 flex flex-col gap-2 relative overflow-hidden group shadow-sm hover:shadow-md transition-all">
          <div class="absolute -right-4 -top-4 p-8 bg-blue-500/10 rounded-bl-[100px] opacity-50 group-hover:bg-blue-500/20 transition-colors">
            <svg viewBox="0 0 24 24" class="h-8 w-8 text-blue-600/50" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          </div>
          <p class="text-[11px] font-bold tracking-widest text-blue-600 dark:text-blue-400 uppercase z-10">Today's Bookings</p>
          <p class="text-4xl font-black text-blue-700 dark:text-blue-300 z-10">{{ todayBookings }}</p>
          <p class="text-xs text-blue-600/80 dark:text-blue-400/80 z-10 flex items-center gap-1.5 mt-auto pt-2">
             <span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
             {{ activeBookings }} currently active
          </p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Utilization by location -->
        <div class="lg:col-span-2 rounded-3xl border border-border/50 bg-card/60 backdrop-blur-xl p-8 shadow-sm space-y-6">
          <div class="flex items-center justify-between border-b border-border/50 pb-4">
            <div>
              <h2 class="text-xl font-bold">Network Utilization</h2>
              <span class="text-sm text-muted-foreground">
                Live capacity tracking across all zones
              </span>
            </div>
          </div>

          <div v-if="locationStats.length" class="space-y-6">
            <div
              v-for="stat in locationStats"
              :key="stat.id"
              class="group"
            >
              <div class="flex items-end justify-between mb-2">
                <p class="font-bold text-base group-hover:text-primary transition-colors">
                  {{ stat.name }}
                </p>
                <div class="text-xs font-semibold px-2.5 py-1 rounded-full bg-muted flex tracking-wide">
                  <span class="text-amber-600 dark:text-amber-400 mr-1">{{ stat.inUse }} BUSY</span>
                  <span class="mx-1.5 text-border">|</span>
                  <span class="text-emerald-600 dark:text-emerald-400">{{ stat.available }} FREE</span>
                </div>
              </div>
              
              <!-- Premium Progress Bar -->
              <div class="h-3 w-full rounded-full bg-muted/50 overflow-hidden flex shadow-inner">
                <div
                  class="h-full bg-gradient-to-r from-amber-500 to-amber-400 relative overflow-hidden"
                  :style="{ width: stat.utilPercent.toFixed(0) + '%' }"
                >
                  <div class="absolute inset-0 bg-white/20 w-1/2 -skew-x-12 translate-x-full animate-[shimmer_2s_infinite]"></div>
                </div>
                <div
                  class="h-full bg-emerald-500/20"
                  :style="{ width: Math.max(0, 100 - stat.utilPercent) + '%' }"
                />
              </div>
            </div>
          </div>
          <div v-else class="flex flex-col items-center justify-center p-8 text-center bg-muted/20 rounded-2xl border border-dashed border-border">
            <svg viewBox="0 0 24 24" class="h-10 w-10 text-muted-foreground/40 mb-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
               <circle cx="12" cy="12" r="10"></circle>
               <line x1="12" y1="8" x2="12" y2="12"></line>
               <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <p class="text-sm text-muted-foreground font-medium">
              No locations tracked
            </p>
            <p class="text-xs text-muted-foreground/70 mt-1">Add machines to your locations to see utilization data.</p>
          </div>
        </div>

        <!-- Bookings summary -->
        <div class="rounded-3xl border border-border/50 bg-card/60 backdrop-blur-xl p-8 shadow-sm flex flex-col">
          <div class="border-b border-border/50 pb-4 mb-6">
            <h2 class="text-xl font-bold">Booking Trends</h2>
            <span class="text-sm text-muted-foreground">Historical reservation data</span>
          </div>
          
          <div class="space-y-4 text-sm flex-1">
            <div class="flex items-center justify-between p-3 rounded-xl bg-card border shadow-sm">
              <span class="text-muted-foreground font-medium flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-blue-500"></span> Total
              </span>
              <span class="font-bold text-lg">{{ totalBookings }}</span>
            </div>
            
            <div class="grid grid-cols-2 gap-3">
              <div class="flex flex-col p-3 rounded-xl bg-muted/50 border border-transparent">
                <span class="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-1">Upcoming</span>
                <span class="font-bold text-lg text-primary">{{ upcomingBookings }}</span>
              </div>
              <div class="flex flex-col p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                <span class="text-xs text-emerald-600/80 dark:text-emerald-400 font-semibold uppercase tracking-wider mb-1">Completed</span>
                <span class="font-bold text-lg text-emerald-600 dark:text-emerald-400">{{ doneBookings }}</span>
              </div>
              <div class="flex flex-col p-3 rounded-xl bg-destructive/5 border border-destructive/10 col-span-2">
                <div class="flex justify-between items-center">
                   <span class="text-xs text-destructive/80 font-semibold uppercase tracking-wider mb-1">Cancelled</span>
                   <span class="font-bold text-lg text-destructive/80">{{ cancelledBookings }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-8 pt-6 border-t border-border/50">
            <p class="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4 text-center">
              Volume Control (7 Days)
            </p>
            
            <div class="flex items-end justify-center gap-6 h-32 px-4">
              <!-- Today bar -->
              <div class="w-1/3 flex flex-col items-center gap-2 h-full justify-end group">
                <span class="text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 text-primary">{{ todayBookings }}</span>
                <div class="w-full rounded-t-xl bg-primary/20 relative overflow-hidden transition-all duration-500 hover:bg-primary/30" :style="{ height: todayBookingsHeight + '%' }">
                  <div class="absolute bottom-0 left-0 w-full bg-gradient-to-t from-primary to-primary/60 rounded-t-xl transition-all duration-1000" :style="{ height: '100%' }" />
                </div>
                <span class="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">
                  Today
                </span>
              </div>
              
              <!-- 7 days avg bar -->
              <div class="w-1/3 flex flex-col items-center gap-2 h-full justify-end group">
                 <span class="text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 text-muted-foreground">{{ last7DaysBookings }}</span>
                <div class="w-full rounded-t-xl bg-muted relative overflow-hidden transition-all duration-500 hover:bg-muted/80" :style="{ height: last7DaysBookingsHeight + '%' }">
                  <div class="absolute bottom-0 left-0 w-full bg-gradient-to-t from-muted-foreground/40 to-muted-foreground/20 rounded-t-xl shadow-inner" style="height: 100%" />
                </div>
                <span class="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">
                  7-Day
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useMachines } from '~/composables/useMachines';
import { useBookings } from '~/composables/useBookings';
import { useUsageLogs } from '~/composables/useUsageLogs';

const { machines, locations } = useMachines();
const { bookings } = useBookings();
const { logs } = useUsageLogs();

const totalMachines = computed(() => machines.value.length);
const availableMachines = computed(
  () => machines.value.filter((m) => m.status === 'available').length
);
const inUseMachines = computed(
  () => machines.value.filter((m) => m.status === 'in_use').length
);

const availabilityPercent = computed(() => {
  if (!totalMachines.value) return 0;
  return (availableMachines.value / totalMachines.value) * 100;
});

const inUsePercent = computed(() => {
  if (!totalMachines.value) return 0;
  return (inUseMachines.value / totalMachines.value) * 100;
});

const now = new Date();
const todayDateStr = now.toISOString().split('T')[0];

const totalBookings = computed(() => bookings.value.length);
const upcomingBookings = computed(
  () => bookings.value.filter((b) => b.status === 'upcoming').length
);
const doneBookings = computed(
  () => bookings.value.filter((b) => b.status === 'done').length
);
const cancelledBookings = computed(
  () => bookings.value.filter((b) => b.status === 'cancelled').length
);

const activeBookings = computed(
  () => bookings.value.filter((b) => b.status === 'active').length
);

const todayBookings = computed(() =>
  bookings.value.filter((b) => b.startTime.startsWith(todayDateStr)).length
);

const last7DaysBookings = computed(() => {
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(now.getDate() - 7);
  return bookings.value.filter(
    (b) => new Date(b.startTime).getTime() >= sevenDaysAgo.getTime()
  ).length;
});

const todayBookingsHeight = computed(() => {
  const base = last7DaysBookings.value || 1;
  return Math.min(100, (todayBookings.value / base) * 100) || 10;
});

const last7DaysBookingsHeight = computed(() =>
  Math.min(100, last7DaysBookings.value ? 80 : 10)
);

const locationStats = computed(() => {
  return locations.value.map((loc) => {
    const locMachines = machines.value.filter((m) => m.locationId === loc.id);
    const total = locMachines.length || 1;
    const inUse = locMachines.filter((m) => m.status === 'in_use').length;
    const available = locMachines.filter((m) => m.status === 'available').length;

    return {
      id: loc.id,
      name: loc.name,
      inUse,
      available,
      utilPercent: (inUse / total) * 100
    };
  });
});
</script>
