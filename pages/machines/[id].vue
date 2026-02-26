<template>
  <div v-if="machine" class="max-w-5xl mx-auto pb-20 px-4 sm:px-6 lg:px-8">
    <!-- Breadcrumb / Back -->
    <nav class="flex items-center text-sm text-muted-foreground mb-6">
      <button @click="router.back()" class="flex items-center hover:text-foreground transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-1"><path d="m15 18-6-6 6-6"/></svg>
        Back to Machines
      </button>
      <span class="mx-2">/</span>
      <span class="font-medium text-foreground">{{ machine.name }}</span>
    </nav>

    <!-- Hero Section -->
    <div class="relative overflow-hidden rounded-3xl border bg-card shadow-lg p-6 sm:p-10 mb-8 flex flex-col md:flex-row items-center justify-between gap-8">
      <!-- Background Effects -->
      <div class="absolute inset-0 pointer-events-none bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
      
      <!-- Left Content -->
      <div class="relative z-10 flex-1 space-y-4 w-full text-center md:text-left">
        <div class="inline-flex items-center gap-2 rounded-full border bg-background/80 px-3 py-1 text-xs font-bold uppercase tracking-wider backdrop-blur-sm shadow-sm" :class="statusBadgeClass(machine.status)">
          <span class="h-2 w-2 rounded-full" :class="statusDotClass(machine.status)" />
          {{ machine.status.replace('_', ' ') }}
        </div>
        
        <div>
          <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight">{{ machine.name }}</h1>
          <p class="text-lg text-muted-foreground mt-2 flex items-center justify-center md:justify-start gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-primary"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            {{ locationName(machine.locationId) || 'Unassigned Location' }}
          </p>
        </div>

        <!-- Primary Actions -->
        <div class="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-4">
          <button 
            v-if="machine.status === 'available'"
            @click="handleStartCycle"
            class="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-8 text-sm font-bold text-primary-foreground shadow-md transition-all hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            Start Cycle
          </button>
          
          <button 
            v-else-if="machine.status === 'in_use'"
            @click="handleStopCycle"
            class="inline-flex h-12 items-center justify-center rounded-xl bg-destructive px-8 text-sm font-bold text-destructive-foreground shadow-md transition-all hover:bg-destructive/90 hover:scale-[1.02] active:scale-[0.98]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
            Stop Cycle
          </button>
          
          <button 
            @click="showBookingModal = true"
            class="inline-flex h-12 items-center justify-center rounded-xl border bg-background px-6 text-sm font-medium transition-all hover:bg-muted active:scale-[0.98]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
            Book Slot
          </button>
        </div>
      </div>

      <!-- Right Visual (Animated) -->
      <div class="relative z-10 flex h-40 w-40 sm:h-52 sm:w-52 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-slate-50 to-slate-200 dark:from-slate-800 dark:to-slate-900 shadow-inner border-[6px] border-white dark:border-slate-800 ring-1 ring-black/5">
        <!-- Machine Icon -->
        <div class="relative flex h-full w-full items-center justify-center">
           <svg v-if="machine.type === 'washer'" viewBox="0 0 24 24" class="h-24 w-24 sm:h-28 sm:w-28 stroke-slate-400 dark:stroke-slate-500 fill-none" :class="{'animate-pulse text-primary stroke-primary': machine.status === 'in_use'}" stroke-width="1.5"><rect x="4" y="2" width="16" height="20" rx="2" /><circle cx="12" cy="13" r="5" /><path d="M12 18a5 5 0 0 1-5-5" /></svg>
           <svg v-else viewBox="0 0 24 24" class="h-24 w-24 sm:h-28 sm:w-28 stroke-slate-400 dark:stroke-slate-500 fill-none" :class="{'animate-pulse text-orange-500 stroke-orange-500': machine.status === 'in_use'}" stroke-width="1.5"><rect x="4" y="2" width="16" height="20" rx="2" /><circle cx="12" cy="13" r="5" /><path d="M12 18a5 5 0 0 0 5-5" /><path d="M8 6h8" /></svg>
           
           <!-- Spinner Overlay for In Use -->
           <div v-if="machine.status === 'in_use'" class="absolute inset-0 flex items-center justify-center pointer-events-none">
             <div class="h-20 w-20 sm:h-24 sm:w-24 border-4 border-t-primary border-r-transparent border-b-primary/30 border-l-transparent rounded-full animate-spin" />
           </div>
        </div>
      </div>
    </div>

    <!-- Content Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      <!-- Left Column: Bookings & Usage -->
      <div class="lg:col-span-2 space-y-8">
        
        <!-- Bookings Card -->
        <div class="rounded-3xl border bg-card p-6 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-xl font-bold">Bookings</h2>
            <span class="text-xs font-semibold px-3 py-1 rounded-full bg-muted text-muted-foreground uppercase tracking-wide">
              Today · {{ new Date().toLocaleDateString() }}
            </span>
          </div>

          <!-- Current / Next booking summary -->
          <div class="mb-4 space-y-2" v-if="machineBookings.length">
            <p class="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Next booking</p>
            <div class="flex items-center justify-between rounded-2xl bg-muted/60 px-3 py-2 text-sm">
              <div class="flex items-center gap-3 min-w-0">
                <div class="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                  {{ getInitials(machineBookings[0].userName) }}
                </div>
                <div class="min-w-0">
                  <p class="font-medium truncate">{{ machineBookings[0].userName }}</p>
                  <p class="text-[11px] text-muted-foreground">
                    {{ formatTime(machineBookings[0].startTime) }} - {{ formatTime(machineBookings[0].endTime) }}
                  </p>
                </div>
              </div>
              <span class="text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-full bg-background border text-muted-foreground">
                {{ machineBookings[0].status }}
              </span>
            </div>
          </div>

          <!-- Bookings table -->
          <div class="mt-4 rounded-2xl border bg-background/60 overflow-hidden">
            <div class="grid grid-cols-[1.5fr,1fr,1fr,0.7fr] gap-3 px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground bg-muted/60">
              <span>Guest</span>
              <span>Start</span>
              <span>End</span>
              <span class="text-right">Status</span>
            </div>
            <div v-if="machineBookings.length" class="divide-y divide-border/60">
              <div
                v-for="booking in machineBookings"
                :key="booking.id"
                class="grid grid-cols-[1.5fr,1fr,1fr,0.7fr] gap-3 px-3 py-2.5 items-center text-xs"
              >
                <div class="flex items-center gap-2 min-w-0">
                  <div class="h-7 w-7 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold">
                    {{ getInitials(booking.userName) }}
                  </div>
                  <span class="truncate font-medium">{{ booking.userName }}</span>
                </div>
                <span class="text-muted-foreground">{{ formatTime(booking.startTime) }}</span>
                <span class="text-muted-foreground">{{ formatTime(booking.endTime) }}</span>
                <span class="flex justify-end">
                  <span class="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide border bg-background">
                    {{ booking.status }}
                  </span>
                </span>
              </div>
            </div>
            <div v-else class="px-4 py-8 text-sm text-muted-foreground text-center">
              No bookings yet for this machine.
            </div>
          </div>
        </div>

        <!-- Usage History Card -->
        <div class="rounded-3xl border bg-card p-6 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-xl font-bold">Usage history</h2>
            <div class="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded-md">
              Last {{ Math.min(recentLogs.length, 10) || 0 }} cycles
            </div>
          </div>

          <div class="rounded-2xl border bg-background/60 overflow-hidden">
            <div class="grid grid-cols-[1fr,1fr,0.7fr,0.6fr] gap-3 px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground bg-muted/60">
              <span>Started</span>
              <span>Ended</span>
              <span>Duration</span>
              <span class="text-right">Notes</span>
            </div>
            <div v-if="recentLogs.length" class="divide-y divide-border/60 max-h-64 overflow-y-auto">
              <div
                v-for="log in recentLogs"
                :key="log.id"
                class="grid grid-cols-[1fr,1fr,0.7fr,0.6fr] gap-3 px-3 py-2.5 items-center text-xs"
              >
                <span class="text-muted-foreground">
                  {{ new Date(log.startedAt).toLocaleString() }}
                </span>
                <span class="text-muted-foreground">
                  {{ new Date(log.endedAt).toLocaleString() }}
                </span>
                <span class="font-medium">
                  {{ log.durationMinutes }} mins
                </span>
                <span class="text-right text-muted-foreground truncate">
                  {{ log.notes || '—' }}
                </span>
              </div>
            </div>
            <div v-else class="px-4 py-8 text-sm text-muted-foreground text-center">
              No completed cycles recorded yet.
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Info & Notes -->
      <div class="space-y-6">
        <div class="rounded-3xl border bg-card p-6 shadow-sm space-y-5 sticky top-6">
          <h3 class="font-bold text-lg">Machine Details</h3>
          
          <dl class="space-y-4 text-sm">
             <div class="flex justify-between py-2 border-b border-dashed">
               <dt class="text-muted-foreground">Type</dt>
               <dd class="font-medium capitalize">{{ machine.type }}</dd>
             </div>
             <div class="flex justify-between py-2 border-b border-dashed">
               <dt class="text-muted-foreground">Location</dt>
               <dd class="font-medium text-right">{{ locationName(machine.locationId) }}</dd>
             </div>
             <div class="flex justify-between py-2 border-b border-dashed">
               <dt class="text-muted-foreground">Model ID</dt>
               <dd class="font-medium text-xs font-mono bg-muted px-1.5 py-0.5 rounded">{{ machine.id }}</dd>
             </div>
          </dl>

          <div class="pt-2">
            <h4 class="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Operator Notes</h4>
            <div class="bg-amber-50 dark:bg-amber-950/30 border border-amber-100 dark:border-amber-900/50 p-4 rounded-2xl text-sm italic text-amber-900 dark:text-amber-100/80 leading-relaxed relative">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" class="absolute -top-2 -left-2 text-amber-400 bg-background rounded-full"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
              {{ machine.notes || 'No specific notes for this machine.' }}
            </div>
          </div>
          
          <button class="w-full py-3 text-xs font-bold text-muted-foreground hover:text-foreground border border-dashed rounded-xl hover:bg-muted transition-colors flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            Report Issue
          </button>
        </div>
      </div>
    </div>

    <!-- Booking Modal -->
    <div v-if="showBookingModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <!-- Backdrop -->
      <div class="absolute inset-0 bg-background/80 backdrop-blur-sm" @click="showBookingModal = false" />
      
      <!-- Content -->
      <div class="relative w-full max-w-md bg-card border shadow-2xl rounded-3xl p-6 sm:p-8 space-y-6 animate-in zoom-in-95 duration-200">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-2xl font-bold">Book Slot</h2>
            <p class="text-sm text-muted-foreground mt-1">{{ machine.name }}</p>
          </div>
          <button @click="showBookingModal = false" class="p-2 -mr-2 hover:bg-muted rounded-full transition-colors text-muted-foreground">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
          </button>
        </div>
        
        <form @submit.prevent="handleBookingSubmit" class="space-y-5">
          <div class="space-y-2">
            <label class="text-sm font-semibold ml-1">Your Name</label>
            <input v-model="bookingForm.name" required class="flex h-12 w-full rounded-xl border bg-muted/30 px-4 py-2 text-sm focus:bg-background focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all" placeholder="Enter your name">
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-2">
              <label class="text-sm font-semibold ml-1">Start Time</label>
              <input v-model="bookingForm.startTime" type="time" required class="flex h-12 w-full rounded-xl border bg-muted/30 px-4 py-2 text-sm focus:bg-background focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all">
            </div>
            <div class="space-y-2">
              <label class="text-sm font-semibold ml-1">Duration</label>
              <select v-model="bookingForm.duration" class="flex h-12 w-full rounded-xl border bg-muted/30 px-4 py-2 text-sm focus:bg-background focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all cursor-pointer">
                <option value="30">30 mins</option>
                <option value="45">45 mins</option>
                <option value="60">1 hour</option>
                <option value="90">1.5 hours</option>
              </select>
            </div>
          </div>

          <div class="pt-2">
            <button type="submit" class="w-full h-12 rounded-xl bg-primary font-bold text-primary-foreground hover:bg-primary/90 transition-all hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-primary/25">
              Confirm Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>

  <!-- Not Found State -->
  <div v-else class="min-h-[50vh] flex flex-col items-center justify-center p-8 text-center space-y-4">
    <div class="h-16 w-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
    </div>
    <div>
      <h2 class="text-xl font-bold">Machine Not Found</h2>
      <p class="text-muted-foreground mt-1">The machine you are looking for does not exist.</p>
    </div>
    <button @click="router.push('/machines')" class="text-primary font-medium hover:underline">Return to Machines</button>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useMachines } from '~/composables/useMachines';
import { useBookings } from '~/composables/useBookings';
import { useUsageLogs } from '~/composables/useUsageLogs';
import type { MachineStatus } from '~/types/machine';

const route = useRoute();
const router = useRouter();
const { machines, locations, setStatus } = useMachines();
const { bookings, createBooking } = useBookings();
const { logs, startUsage, endUsage } = useUsageLogs();

const machineId = computed(() => route.params.id as string);
const machine = computed(() => machines.value.find((m) => m.id === machineId.value));

const showBookingModal = ref(false);
const bookingForm = ref({
  name: '',
  startTime: '12:00',
  duration: '60'
});

const currentLogId = ref<string | null>(null);

// Get related data
const machineBookings = computed(() => 
  bookings.value
    .filter(b => b.machineId === machineId.value && b.status !== 'cancelled')
    .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())
);

const recentLogs = computed(() => 
  logs.value
    .filter(l => l.machineId === machineId.value && l.durationMinutes > 0)
    .sort((a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime())
);

// Graph Data Builder
const recentLogsGraphData = computed(() => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  // Create last 7 days placeholder
  const data = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return {
      day: days[d.getDay()],
      dateStr: d.toDateString(),
      duration: 0,
      height: 5 // min height
    };
  });

  // Fill real data
  recentLogs.value.forEach(log => {
    const logDate = new Date(log.startedAt).toDateString();
    const target = data.find(d => d.dateStr === logDate);
    if (target) {
      target.duration += log.durationMinutes;
    }
  });

  // Calculate percentages (max 300 mins for scale)
  const maxDuration = 300;
  return data.map(d => ({
    ...d,
    height: Math.min(100, Math.max(5, (d.duration / maxDuration) * 100))
  }));
});

// Helpers
const locationName = (id: string | null) =>
  locations.value.find((l) => l.id === id)?.name ?? null;

const formatTime = (isoString: string) => {
  return new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

const getInitials = (name: string) => {
  return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
};

// Timeline Calculation
const currentTimePercent = computed(() => {
  const now = new Date();
  const startOfDay = new Date(now).setHours(6, 0, 0, 0); // 6 AM
  const endOfDay = new Date(now).setHours(22, 0, 0, 0); // 10 PM
  const totalMs = endOfDay - startOfDay;
  const currentMs = now.getTime() - startOfDay;
  return Math.max(0, Math.min(100, (currentMs / totalMs) * 100));
});

const timelineSegments = computed(() => {
  const startOfDay = new Date().setHours(6, 0, 0, 0);
  const endOfDay = new Date().setHours(22, 0, 0, 0);
  const totalMs = endOfDay - startOfDay;

  return machineBookings.value.map(b => {
    const start = new Date(b.startTime).getTime();
    const end = new Date(b.endTime).getTime();
    
    // Skip if outside visible range (simple check)
    if (end < startOfDay || start > endOfDay) return null;

    const startPercent = Math.max(0, ((start - startOfDay) / totalMs) * 100);
    const widthPercent = Math.min(100 - startPercent, ((end - start) / totalMs) * 100);

    return {
      id: b.id,
      startPercent,
      widthPercent,
      colorClass: b.status === 'active' ? 'bg-amber-500' : 'bg-primary',
      label: `${b.userName}`
    };
  }).filter(Boolean) as any[];
});

// Actions
const handleStartCycle = () => {
  if (!machine.value) return;
  // If already logged as started in this session, don't dupe? 
  // For demo simplicity, just start a new usage log
  setStatus(machine.value.id, 'in_use');
  currentLogId.value = startUsage(machine.value.id);
};

const handleStopCycle = () => {
  if (!machine.value) return;
  setStatus(machine.value.id, 'available');
  
  if (currentLogId.value) {
    endUsage(currentLogId.value);
    currentLogId.value = null;
  } else {
    // If state lost (reload), try to find most recent open log?
    // For demo, we just force status.
  }
};

const handleBookingSubmit = () => {
  if (!machine.value) return;
  
  const today = new Date().toISOString().split('T')[0];
  const startDateTime = new Date(`${today}T${bookingForm.value.startTime}:00`);
  const endDateTime = new Date(startDateTime.getTime() + parseInt(bookingForm.value.duration) * 60000);

  createBooking({
    machineId: machine.value.id,
    userName: bookingForm.value.name,
    startTime: startDateTime.toISOString(),
    endTime: endDateTime.toISOString(),
    status: 'upcoming'
  });
  
  showBookingModal.value = false;
  bookingForm.value = { name: '', startTime: '12:00', duration: '60' };
};

// Styling
const statusBadgeClass = (status: MachineStatus) => {
  if (status === 'available') return 'border-emerald-200 text-emerald-700 bg-emerald-50/50';
  if (status === 'in_use') return 'border-amber-200 text-amber-700 bg-amber-50/50';
  return 'border-slate-200 text-slate-700 bg-slate-50/50';
};

const statusDotClass = (status: MachineStatus) => {
  if (status === 'available') return 'bg-emerald-500';
  if (status === 'in_use') return 'bg-amber-500 animate-pulse';
  return 'bg-slate-400';
};
</script>
