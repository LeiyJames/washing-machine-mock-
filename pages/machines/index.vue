<template>
  <section class="space-y-8 pb-12">
    <!-- Header -->
    <header class="flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div>
        <h1 class="text-3xl font-extrabold tracking-tight text-foreground">
          Machines
        </h1>
        <p class="text-muted-foreground mt-2 max-w-xl text-base">
          Monitor real-time status, manage service requests, and track usage across all laundry facilities.
        </p>
      </div>
      <button class="inline-flex items-center justify-center rounded-2xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98]">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><line x1="12" x2="12" y1="5" y2="19"/><line x1="5" x2="19" y1="12" y2="12"/></svg>
        Add New Machine
      </button>
    </header>

    <!-- Filters Bar -->
    <div class="sticky top-20 z-30 flex flex-col md:flex-row gap-4 bg-background/80 backdrop-blur-xl p-2 rounded-3xl border shadow-sm ring-1 ring-black/5">
      <div class="relative flex-1">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input
          v-model="search"
          type="search"
          placeholder="Search machines..."
          class="h-12 w-full rounded-2xl border-none bg-muted/50 pl-11 pr-4 text-sm font-medium outline-none focus:bg-background focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/60"
        >
      </div>
      <div class="flex gap-2 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
        <div class="relative group">
           <select v-model="statusFilter" class="appearance-none h-12 rounded-2xl border-none bg-muted/50 pl-4 pr-10 text-sm font-semibold hover:bg-muted transition-colors focus:ring-2 focus:ring-primary/20 cursor-pointer min-w-[140px]">
            <option value="">All Status</option>
            <option value="available">Available</option>
            <option value="in_use">In Use</option>
            <option value="offline">Offline</option>
          </select>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"><path d="m6 9 6 6 6-6"/></svg>
        </div>
        
        <div class="relative group">
          <select v-model="typeFilter" class="appearance-none h-12 rounded-2xl border-none bg-muted/50 pl-4 pr-10 text-sm font-semibold hover:bg-muted transition-colors focus:ring-2 focus:ring-primary/20 cursor-pointer min-w-[140px]">
            <option value="">All Types</option>
            <option value="washer">Washers</option>
            <option value="dryer">Dryers</option>
          </select>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"><path d="m6 9 6 6 6-6"/></svg>
        </div>
      </div>
    </div>

    <!-- Machine Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div
        v-for="machine in filteredMachines"
        :key="machine.id"
        class="group relative overflow-hidden rounded-3xl border bg-card px-8 py-8 transition-all hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/40 active:scale-[0.995] cursor-pointer flex flex-col gap-7 min-h-[240px]"
        @click="goToMachine(machine.id)"
      >
        <!-- Status Gradient Overlay -->
        <div class="absolute inset-0 bg-gradient-to-br opacity-[0.03] group-hover:opacity-[0.06] transition-opacity" :class="statusGradientClass(machine.status)" />

        <div class="relative flex items-start justify-between z-10">
          <div class="flex items-center gap-4">
            <!-- Icon Box -->
            <div class="h-14 w-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm border bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900" :class="typeBorderClass(machine.type)">
               <svg v-if="machine.type === 'washer'" viewBox="0 0 24 24" class="h-7 w-7 fill-none" :class="typeIconColorClass(machine.type)" stroke="currentColor" stroke-width="1.5"><rect x="4" y="2" width="16" height="20" rx="2" /><circle cx="12" cy="13" r="5" /><path d="M12 18a5 5 0 0 1-5-5" /></svg>
               <svg v-else viewBox="0 0 24 24" class="h-7 w-7 fill-none" :class="typeIconColorClass(machine.type)" stroke="currentColor" stroke-width="1.5"><rect x="4" y="2" width="16" height="20" rx="2" /><circle cx="12" cy="13" r="5" /><path d="M12 18a5 5 0 0 0 5-5" /><path d="M8 6h8" /></svg>
            </div>
            
            <div>
              <h3 class="font-bold text-lg leading-none group-hover:text-primary transition-colors">
                {{ machine.name }}
              </h3>
              <p class="text-xs text-muted-foreground font-semibold uppercase tracking-wider mt-1.5 opacity-80">
                {{ machine.type }}
              </p>
            </div>
          </div>
          
          <!-- Status Badge -->
          <div class="flex flex-col items-end">
            <span
              class="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] border"
              :class="statusBadgeClass(machine.status)"
            >
              <span
                class="h-2.5 w-2.5 rounded-full"
                :class="statusDotClass(machine.status)"
              />
              <span>
                {{ statusLabel(machine.status) }}
              </span>
            </span>
          </div>
        </div>

        <!-- Progress/Status Visual -->
        <div class="relative z-10 space-y-2">
           <div class="flex justify-between text-xs font-medium text-muted-foreground">
             <span>Status</span>
             <span v-if="machine.status === 'in_use'" class="text-amber-600 dark:text-amber-400 animate-pulse">Running...</span>
             <span v-else-if="machine.status === 'available'" class="text-emerald-600 dark:text-emerald-400">Ready</span>
             <span v-else>--</span>
           </div>
           <div class="h-2 w-full bg-muted/50 rounded-full overflow-hidden">
             <div class="h-full rounded-full transition-all duration-1000" :class="progressBarClass(machine.status)" :style="{ width: machine.status === 'in_use' ? '60%' : '100%' }"></div>
           </div>
        </div>

        <!-- Footer -->
        <div class="relative z-10 mt-auto pt-4 border-t border-dashed border-border/60 flex items-center justify-between text-sm text-muted-foreground/80 group-hover:text-muted-foreground transition-colors">
          <div class="flex items-center gap-2 truncate">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            <span class="font-medium truncate text-xs">{{ locationName(machine.locationId) || 'Unassigned' }}</span>
          </div>
          <div class="h-8 w-8 rounded-full bg-background flex items-center justify-center border shadow-sm opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="!filteredMachines.length" class="col-span-full py-16 flex flex-col items-center justify-center text-center space-y-4">
        <div class="h-16 w-16 rounded-full bg-muted/50 flex items-center justify-center text-muted-foreground">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </div>
        <div>
          <h3 class="font-bold text-xl">No machines found</h3>
          <p class="text-muted-foreground mt-2 max-w-xs mx-auto text-sm">
            We couldn't find any machines matching your current filters.
          </p>
        </div>
        <button @click="clearFilters" class="px-6 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm hover:bg-primary/20 transition-colors">
          Clear all filters
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useMachines } from '~/composables/useMachines';
import type { MachineStatus, MachineType } from '~/types/machine';

const router = useRouter();
const { machines, locations } = useMachines();

const search = ref('');
const statusFilter = ref<'' | MachineStatus>('');
const typeFilter = ref<'' | MachineType>('');

const filteredMachines = computed(() => {
  return machines.value.filter((m) => {
    if (search.value && !m.name.toLowerCase().includes(search.value.toLowerCase()) && 
        !locationName(m.locationId)?.toLowerCase().includes(search.value.toLowerCase())) {
      return false;
    }
    if (statusFilter.value && m.status !== statusFilter.value) {
      return false;
    }
    if (typeFilter.value && m.type !== typeFilter.value) {
      return false;
    }
    return true;
  });
});

const locationName = (id: string | null) =>
  locations.value.find((l) => l.id === id)?.name ?? null;

const clearFilters = () => {
  search.value = '';
  statusFilter.value = '';
  typeFilter.value = '';
};

// Status helpers
const statusLabel = (status: MachineStatus) => {
  if (status === 'available') return 'AVAILABLE';
  if (status === 'in_use') return 'IN USE';
  return 'OFFLINE';
};

const statusBadgeClass = (status: MachineStatus) => {
  if (status === 'available') {
    return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  }
  if (status === 'in_use') {
    return 'bg-amber-50 text-amber-700 border-amber-200';
  }
  return 'bg-slate-50 text-slate-600 border-slate-200';
};

const statusDotClass = (status: MachineStatus) => {
  if (status === 'available') {
    return 'bg-emerald-500';
  }
  if (status === 'in_use') {
    return 'bg-amber-500';
  }
  return 'bg-slate-400';
};

const statusGradientClass = (status: MachineStatus) => {
  if (status === 'available') return 'from-emerald-500 to-transparent';
  if (status === 'in_use') return 'from-amber-500 to-transparent';
  return 'from-slate-500 to-transparent';
};

const progressBarClass = (status: MachineStatus) => {
  if (status === 'available') return 'bg-emerald-500 w-full';
  if (status === 'in_use') return 'bg-amber-500 w-[60%] animate-pulse';
  return 'bg-slate-300 w-full';
};

const typeBorderClass = (type: MachineType) => {
  return type === 'washer' 
    ? 'border-blue-100 dark:border-blue-900/40' 
    : 'border-orange-100 dark:border-orange-900/40';
};

const typeIconColorClass = (type: MachineType) => {
  return type === 'washer' 
    ? 'text-blue-500 dark:text-blue-400' 
    : 'text-orange-500 dark:text-orange-400';
};

const goToMachine = (id: string) => {
  router.push(`/machines/${id}`);
};
</script>
