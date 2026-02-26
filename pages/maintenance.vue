<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Maintenance Logs</h1>
        <p class="text-muted-foreground">Track health and service history for all machines.</p>
      </div>
      <button class="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold hover:bg-primary/90 transition-colors">
        Log New Service
      </button>
    </div>

    <!-- Stats -->
    <div class="grid gap-4 md:grid-cols-3">
      <div class="rounded-xl border bg-card text-card-foreground shadow-sm p-6">
        <div class="flex flex-row items-center justify-between space-y-0 pb-2">
          <h3 class="tracking-tight text-sm font-medium">Pending Maintenance</h3>
          <svg viewBox="0 0 24 24" class="h-4 w-4 text-muted-foreground" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
            <line x1="12" y1="9" x2="12" y2="13"></line>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
        </div>
        <div class="text-2xl font-bold">2 Machines</div>
        <p class="text-xs text-muted-foreground mt-1 text-destructive">Requires attention</p>
      </div>
      
      <div class="rounded-xl border bg-card text-card-foreground shadow-sm p-6">
        <div class="flex flex-row items-center justify-between space-y-0 pb-2">
          <h3 class="tracking-tight text-sm font-medium">Recently Serviced</h3>
          <svg viewBox="0 0 24 24" class="h-4 w-4 text-muted-foreground" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
        </div>
        <div class="text-2xl font-bold">5 Machines</div>
        <p class="text-xs text-muted-foreground mt-1">In the last 30 days</p>
      </div>
    </div>

    <!-- Logs Table -->
    <div class="rounded-xl border bg-card text-card-foreground shadow-sm">
      <div class="p-6">
        <h3 class="font-semibold leading-none tracking-tight mb-4">Service History</h3>
        <div class="relative w-full overflow-auto">
          <table class="w-full caption-bottom text-sm">
            <thead class="[&_tr]:border-b">
              <tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                <th class="h-10 px-4 text-left align-middle font-medium text-muted-foreground">Date</th>
                <th class="h-10 px-4 text-left align-middle font-medium text-muted-foreground">Machine</th>
                <th class="h-10 px-4 text-left align-middle font-medium text-muted-foreground">Service Type</th>
                <th class="h-10 px-4 text-left align-middle font-medium text-muted-foreground">Technician</th>
                <th class="h-10 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody class="[&_tr:last-child]:border-0">
              <tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                <td class="p-4 align-middle">Oct 24, 2023</td>
                <td class="p-4 align-middle font-medium">Washer 1 (A-01)</td>
                <td class="p-4 align-middle">Filter Cleaning & Belt Replacement</td>
                <td class="p-4 align-middle">John Service</td>
                <td class="p-4 align-middle">
                  <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-primary/10 text-primary border-primary/20">
                    Completed
                  </span>
                </td>
              </tr>
              <tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                <td class="p-4 align-middle">Oct 26, 2023</td>
                <td class="p-4 align-middle font-medium">Dryer 3 (B-03)</td>
                <td class="p-4 align-middle">Heating Element Check</td>
                <td class="p-4 align-middle">TBD</td>
                <td class="p-4 align-middle">
                  <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-destructive/10 text-destructive border-destructive/20">
                    Pending
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Page meta if needed
</script>
