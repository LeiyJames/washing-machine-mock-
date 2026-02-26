<template>
  <div id="map" class="h-full w-full z-0" />
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, watch } from 'vue';
import type { Location } from '~/types/location';
import type { Machine } from '~/types/machine';
import L from 'leaflet';

const props = defineProps<{
  locations: Location[];
  machines: Machine[];
}>();

const emit = defineEmits<{
  (e: 'select-location', locationId: string): void;
}>();

let map: L.Map | null = null;
let markers: L.Marker[] = [];

// Custom icon creator
const createCustomIcon = (loc: Location, locationMachines: Machine[]) => {
  const businessName = loc.name || 'Washing Station';
  const locationDesc = loc.description || 'No location details provided';
  const availableCount = locationMachines.filter((m) => m.status === 'available').length;
  const inUseCount = locationMachines.filter((m) => m.status === 'in_use').length;
  const offlineCount = locationMachines.filter((m) => m.status === 'offline').length;
  const total = locationMachines.length;

  // Determine color and text based on availability
  let statusColor = 'bg-slate-500';
  let statusText = 'Offline';
  let badgeColor = 'text-slate-700 border-slate-200';
  
  if (availableCount > 0) {
    statusColor = 'bg-emerald-500';
    statusText = 'Available';
    badgeColor = 'text-emerald-700 border-emerald-200 bg-emerald-50';
  } else if (inUseCount > 0) {
    statusColor = 'bg-amber-500';
    statusText = 'In Use';
    badgeColor = 'text-amber-700 border-amber-200 bg-amber-50';
  }
  
  // HTML for the marker icon
  const html = `
    <div class="relative flex flex-col items-center justify-center transform hover:scale-110 transition-transform duration-200 group z-10 hover:z-[9999]">
      
      <!-- Mini Dashboard Tooltip (Hover) -->
      <div class="absolute bottom-[6.5rem] left-1/2 -translate-x-1/2 w-56 bg-card/95 backdrop-blur-md border border-border shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 pointer-events-none z-[9999] rounded-xl text-left text-foreground">
        <div class="p-3 relative z-10">
          <div class="flex items-start justify-between mb-1.5">
            <div>
              <h4 class="font-bold text-xs text-foreground line-clamp-1 break-all" title="${businessName}">${businessName}</h4>
              <p class="text-[10px] text-muted-foreground mt-0.5 line-clamp-2 leading-tight">${locationDesc}</p>
            </div>
            <span class="text-[8px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full shrink-0 ml-2 ${availableCount > 0 ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'}">
              ${statusText}
            </span>
          </div>
          <div class="border-b border-border/50 mb-2"></div>
          
          <div class="grid grid-cols-3 gap-1.5 text-center mt-2">
            <div class="bg-muted/50 rounded-md py-1.5">
              <div class="text-[8px] text-muted-foreground uppercase font-bold tracking-wider mb-0.5">Total</div>
              <div class="text-base font-black text-foreground">${total}</div>
            </div>
            <div class="bg-emerald-500/10 rounded-md py-1.5 border border-emerald-500/20">
              <div class="text-[8px] text-emerald-600 dark:text-emerald-400 uppercase font-bold tracking-wider mb-0.5">Avail</div>
              <div class="text-base font-black text-emerald-700 dark:text-emerald-300">${availableCount}</div>
            </div>
            <div class="bg-amber-500/10 rounded-md py-1.5 border border-amber-500/20">
              <div class="text-[8px] text-amber-600 dark:text-amber-400 uppercase font-bold tracking-wider mb-0.5">In Use</div>
              <div class="text-base font-black text-amber-700 dark:text-amber-300">${inUseCount}</div>
            </div>
          </div>
          
          <div class="mt-2.5 pt-1.5 text-center">
             <div class="text-[11px] font-medium text-primary flex items-center justify-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
               View All Machines
               <svg viewBox="0 0 24 24" class="h-3 w-3" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 12h14"></path>
                <path d="M12 5l7 7-7 7"></path>
               </svg>
             </div>
          </div>
        </div>
        
        <!-- Tooltip Arrow (Pointer) -->
        <div class="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-3 overflow-hidden pointer-events-none z-20">
          <div class="absolute w-4 h-4 bg-card/95 backdrop-blur-md border-b border-r border-border transform rotate-45 left-1/2 -translate-x-1/2 -top-2"></div>
        </div>
      </div>

      <div class="${statusColor} w-12 h-12 rounded-full shadow-lg border-[3px] border-white flex items-center justify-center text-white relative z-10">
        <!-- Washing Machine Icon -->
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><rect x="4" y="2" width="16" height="20" rx="2" /><circle cx="12" cy="13" r="5" /><path d="M12 18a5 5 0 0 1-5-5" /></svg>
        
        <!-- Badge for count -->
        <div class="absolute -top-1.5 -right-1.5 bg-white text-slate-900 text-[11px] font-bold h-5 w-5 rounded-full flex items-center justify-center shadow-md border border-slate-100 z-20">
          ${availableCount}
        </div>
      </div>
      
      <!-- Text Label -->
      <div class="bg-white/95 backdrop-blur px-3 py-1 rounded-full shadow-md text-[11px] font-bold mt-1.5 whitespace-nowrap border ${badgeColor} flex flex-col items-center leading-tight z-10">
        <span class="uppercase tracking-wide text-[9px] opacity-80">Machine</span>
        <span>${statusText}</span>
      </div>
    </div>
  `;

  return L.divIcon({
    className: 'custom-map-marker',
    html,
    iconSize: [60, 80], // Increased size for label
    iconAnchor: [30, 40] // Center
  });
};

const initMap = () => {
  if (map) return;

  // Default center: Cebu City (IT Park area)
  const center: [number, number] = [10.3296, 123.9056];
  
  map = L.map('map', {
    zoomControl: false,
    attributionControl: false
  }).setView(center, 14);

  // Modern light map tiles (CartoDB Positron)
  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    maxZoom: 19,
    subdomains: 'abcd'
  }).addTo(map);

  L.control.zoom({ position: 'bottomright' }).addTo(map);

  updateMarkers();
};

const updateMarkers = () => {
  if (!map) return;

  // Clear existing markers
  markers.forEach((m) => m.remove());
  markers = [];

  props.locations.forEach((loc) => {
    if (loc.lat && loc.lng) {
      const locationMachines = props.machines.filter((m) => m.locationId === loc.id);
      const icon = createCustomIcon(loc, locationMachines);

      const marker = L.marker([loc.lat, loc.lng], { icon })
        .addTo(map!)
        .on('click', () => {
          emit('select-location', loc.id);
          // Optional: fly to location
          map?.flyTo([loc.lat!, loc.lng!], 17, { duration: 1 });
        });
        
      markers.push(marker);
    }
  });
};

watch(
  () => [props.locations, props.machines],
  () => {
    updateMarkers();
  },
  { deep: true }
);

onMounted(() => {
  // Small delay to ensure container is ready
  setTimeout(initMap, 100);
});

onUnmounted(() => {
  if (map) {
    map.remove();
    map = null;
  }
});
</script>

<style>
/* Override Leaflet internal styles if needed */
.leaflet-container {
  background: #f8fafc; /* match bg-slate-50 */
  font-family: inherit;
}
.custom-map-marker {
  background: transparent;
  border: none;
}
.custom-map-marker:hover {
  z-index: 9999 !important;
}
</style>
