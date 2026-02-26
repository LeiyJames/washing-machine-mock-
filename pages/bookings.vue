<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Bookings & Reservations</h1>
        <p class="text-muted-foreground">Reserve a machine for a future time slot.</p>
      </div>
      <button class="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold hover:bg-primary/90 transition-colors">
        New Booking
      </button>
    </div>

    <!-- Calendar Mockup View -->
    <div class="rounded-xl border bg-card text-card-foreground shadow-sm p-6 overflow-hidden">
      <!-- Calendar Header -->
      <div class="flex items-center justify-between mb-4">
        <h3 class="font-semibold text-lg">Upcoming Schedule</h3>
        <div class="flex gap-2">
          <button class="w-8 h-8 flex items-center justify-center rounded-md border bg-transparent hover:bg-muted text-muted-foreground transition-colors">
            <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
          <span class="text-sm font-medium self-center">Today</span>
          <button class="w-8 h-8 flex items-center justify-center rounded-md border bg-transparent hover:bg-muted text-muted-foreground transition-colors">
            <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>
      </div>

      <!-- Time slots -->
      <div class="space-y-4">
        <div class="relative pl-12 py-2 border-b">
          <div class="absolute left-0 top-3 text-xs text-muted-foreground font-medium">9:00 AM</div>
          <!-- Booking Block -->
          <div class="rounded-lg bg-primary/10 border border-primary/20 p-3 flex justify-between items-center group cursor-pointer hover:bg-primary/20 transition-colors w-3/4">
            <div>
              <p class="text-sm font-semibold text-primary">Washer 2 - Heavy Duty Cycle</p>
              <p class="text-xs text-primary/70">Reserved by You</p>
            </div>
            <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-primary text-primary-foreground">
              Upcoming
            </span>
          </div>
        </div>
        
        <div class="relative pl-12 py-2 border-b">
          <div class="absolute left-0 top-3 text-xs text-muted-foreground font-medium">10:00 AM</div>
          <div class="h-8 border-l-2 border-dashed border-border ml-4"></div>
        </div>

        <div class="relative pl-12 py-2 border-b">
          <div class="absolute left-0 top-3 text-xs text-muted-foreground font-medium">11:00 AM</div>
          <!-- Unavailable Block -->
          <div class="rounded-lg bg-muted border border-border p-3 flex justify-between items-center w-1/2 opacity-75">
            <div>
              <p class="text-sm font-semibold">Dryer 1 - Standard Cycle</p>
              <p class="text-xs text-muted-foreground">Reserved by someone else</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Using mock data for now, eventually hook with useBookings()
</script>
