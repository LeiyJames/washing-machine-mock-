<template>
  <div class="fixed inset-0 flex flex-col h-screen w-screen overflow-hidden bg-background">
    <!-- Map Background -->
    <div class="absolute inset-0 z-0">
      <ClientOnly>
        <LaundryMap
          :locations="locations"
          :machines="machines"
          @select-location="handleLocationSelect"
        />
        <template #fallback>
          <div class="flex items-center justify-center h-full w-full bg-slate-100 text-slate-400">
            Loading map...
          </div>
        </template>
      </ClientOnly>
    </div>

    <!-- Floating UI Overlay -->
    <div class="relative z-10 pointer-events-none flex flex-col h-full p-4 sm:p-6 gap-4">
      
      <!-- Top Bar: Search & Filter (Glassmorphism) -->
      <header class="pointer-events-auto w-full max-w-md mx-auto sm:mx-0 flex flex-col gap-2">
        <div class="bg-background/80 backdrop-blur-md border shadow-lg rounded-2xl p-3 flex items-center gap-3">
          <div class="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold shadow-sm">
            LP
          </div>
          <div class="flex-1">
            <h1 class="text-sm font-semibold leading-tight">Laundry Portal</h1>
            <div class="flex items-center gap-2 text-[10px] text-muted-foreground uppercase tracking-wide">
              <span class="text-emerald-600 font-medium">{{ totals.available }} Free</span>
              <span>•</span>
              <span class="text-amber-600 font-medium">{{ totals.inUse }} In Use</span>
            </div>
          </div>
          <button 
            @click="showFilters = !showFilters"
            class="ml-auto h-9 w-9 flex items-center justify-center rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
            title="Filters"
          >
            <!-- Filter Icon -->
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sliders-horizontal">
              <line x1="21" x2="14" y1="4" y2="4" />
              <line x1="10" x2="3" y1="4" y2="4" />
              <line x1="21" x2="12" y1="12" y2="12" />
              <line x1="8" x2="3" y1="12" y2="12" />
              <line x1="21" x2="16" y1="20" y2="20" />
              <line x1="12" x2="3" y1="20" y2="20" />
              <line x1="14" x2="14" y1="2" y2="6" />
              <line x1="8" x2="8" y1="10" y2="14" />
              <line x1="16" x2="16" y1="18" y2="22" />
            </svg>
          </button>
        </div>

        <!-- Collapsible Filters -->
        <div v-if="showFilters" class="bg-background/90 backdrop-blur-md border shadow-lg rounded-xl p-3 space-y-3 pointer-events-auto">
          <div class="flex gap-2">
            <select v-model="statusFilter" class="flex-1 text-xs rounded-md border-input bg-transparent px-2 py-1.5 shadow-sm">
              <option value="">All Status</option>
              <option value="available">Available</option>
              <option value="in_use">In Use</option>
              <option value="offline">Offline</option>
            </select>
            <select v-model="typeFilter" class="flex-1 text-xs rounded-md border-input bg-transparent px-2 py-1.5 shadow-sm">
              <option value="">All Types</option>
              <option value="washer">Washers</option>
              <option value="dryer">Dryers</option>
            </select>
          </div>
        </div>
      </header>

      <!-- Bottom/Side Panel: Location Details -->
      <div class="mt-auto sm:mt-0 sm:ml-0 w-full max-w-md pointer-events-auto transition-all duration-300 transform"
        :class="selectedLocation ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'"
      >
        <div v-if="selectedLocation" class="bg-background/90 backdrop-blur-xl border shadow-2xl rounded-2xl overflow-hidden flex flex-col max-h-[60vh] sm:max-h-[70vh]">
          
          <!-- Location Header -->
          <div class="p-4 border-b bg-muted/30 flex justify-between items-start sticky top-0 z-10">
            <div>
              <h2 class="font-bold text-lg">{{ selectedLocation.name }}</h2>
              <p class="text-xs text-muted-foreground">{{ selectedLocation.description }}</p>
            </div>
            <button @click="selectedLocationId = null" class="text-muted-foreground hover:text-foreground p-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
            </button>
          </div>

          <!-- Machine Grid -->
          <div class="p-4 overflow-y-auto grid grid-cols-2 gap-3">
            <button
              v-for="machine in filteredMachinesByLocation(selectedLocation.id)"
              :key="machine.id"
              class="relative group rounded-xl border bg-card p-3 text-left transition-all hover:shadow-md active:scale-95 flex flex-col gap-2"
              :class="statusBorderClass(machine.status)"
              @click="goToMachine(machine.id)"
            >
              <div class="flex justify-between items-start">
                <div class="h-8 w-8 rounded-full flex items-center justify-center" :class="typeIconClass(machine.type)">
                   <!-- Icon -->
                   <svg v-if="machine.type === 'washer'" viewBox="0 0 24 24" class="h-4 w-4 stroke-current fill-none" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2" /><circle cx="12" cy="13" r="5" /><path d="M12 18a5 5 0 0 1-5-5" /></svg>
                   <svg v-else viewBox="0 0 24 24" class="h-4 w-4 stroke-current fill-none" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2" /><circle cx="12" cy="13" r="5" /><path d="M12 18a5 5 0 0 0 5-5" /><path d="M8 6h8" /></svg>
                </div>
                <div class="h-2 w-2 rounded-full" :class="statusDotClass(machine.status)" />
              </div>
              
              <div>
                <p class="font-semibold text-sm truncate">{{ machine.name }}</p>
                <p class="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                  {{ machine.status.replace('_', ' ') }}
                </p>
              </div>
            </button>

            <div v-if="!filteredMachinesByLocation(selectedLocation.id).length" class="col-span-2 text-center py-8 text-muted-foreground text-sm">
              No machines match your filters.
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useMachines } from '~/composables/useMachines';
import LaundryMap from '~/components/LaundryMap.vue';
import type { MachineStatus, MachineType } from '~/types/machine';

definePageMeta({
  layout: 'map'
});

const router = useRouter();
const { machines, locations, seedDemoData, clearAll } = useMachines();

// Auto-migrate to Cebu demo data if old data detected
onMounted(() => {
  const hasOldData = locations.value.some((l) => l.id === 'loc-basement');
  const missingNewCities =
    !locations.value.some((l) => l.id === 'loc-lapu') ||
    !locations.value.some((l) => l.id === 'loc-mandaue');

  if (hasOldData || missingNewCities) {
    console.log('Migrating demo data to Cebu metro locations...');
    clearAll();
    seedDemoData();
    window.location.reload(); // Reload to refresh map markers cleanly
  }
});

const selectedLocationId = ref<string | null>(null);
const showFilters = ref(false);
const statusFilter = ref<'' | MachineStatus>('');
const typeFilter = ref<'' | MachineType>('');

const totals = computed(() => {
  const total = machines.value.length;
  const available = machines.value.filter((m) => m.status === 'available').length;
  const inUse = machines.value.filter((m) => m.status === 'in_use').length;
  return { total, available, inUse };
});

const selectedLocation = computed(() => 
  locations.value.find(l => l.id === selectedLocationId.value)
);

const handleLocationSelect = (locId: string) => {
  selectedLocationId.value = locId;
};

const filteredMachinesByLocation = (locationId: string) =>
  machines.value.filter((m) => {
    if (m.locationId !== locationId) return false;
    if (statusFilter.value && m.status !== statusFilter.value) return false;
    if (typeFilter.value && m.type !== typeFilter.value) return false;
    return true;
  });

const goToMachine = (id: string) => {
  router.push(`/machines/${id}`);
};

// Styling Helpers
const statusDotClass = (status: MachineStatus) => {
  if (status === 'available') return 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]';
  if (status === 'in_use') return 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]';
  return 'bg-slate-400';
};

const statusBorderClass = (status: MachineStatus) => {
  if (status === 'available') return 'border-emerald-200 hover:border-emerald-400 bg-emerald-50/50';
  if (status === 'in_use') return 'border-amber-200 hover:border-amber-400 bg-amber-50/50';
  return 'border-border hover:border-foreground/20';
};

const typeIconClass = (type: MachineType) => {
  return type === 'washer' 
    ? 'bg-blue-100 text-blue-600' 
    : 'bg-orange-100 text-orange-600';
};
</script>

<style scoped>
/* Ensure map layer is behind */
.leaflet-container {
  z-index: 0;
}
</style>
