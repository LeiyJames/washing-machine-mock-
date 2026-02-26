<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Wallet & Payments</h1>
        <p class="text-muted-foreground">Manage your balance and GCash payments.</p>
      </div>
    </div>

    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <!-- Balance Card -->
      <div class="rounded-2xl border bg-gradient-to-br from-blue-600 to-primary text-white shadow-lg p-6 relative overflow-hidden flex flex-col justify-between h-48">
        <div class="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
        <div class="relative z-10">
          <p class="text-white/80 text-sm font-medium mb-1">Available Balance</p>
          <h2 class="text-4xl font-bold font-mono">₱ 1,250.00</h2>
        </div>
        <div class="relative z-10 flex gap-3">
          <button class="bg-white text-primary px-4 py-2 rounded-full text-xs font-bold shadow hover:bg-white/90 transition-colors flex items-center gap-1">
            <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Top Up
          </button>
        </div>
      </div>

      <!-- GCash Integration Card -->
      <div class="rounded-2xl border bg-card text-card-foreground shadow-sm p-6 flex flex-col sm:col-span-2 lg:col-span-2">
        <h3 class="font-semibold text-lg mb-2">Connect GCash</h3>
        <p class="text-sm text-muted-foreground mb-6">Link your GCash account for seamless one-tap payments when booking a machine.</p>
        
        <div class="flex-1 flex flex-col justify-center items-center rounded-xl bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 p-6">
          <div class="w-16 h-16 bg-white dark:bg-card rounded-2xl shadow-sm border flex items-center justify-center mb-4">
            <span class="text-blue-600 font-bold text-xl italic tracking-tighter">GCash</span>
          </div>
          <button class="bg-blue-600 text-white px-6 py-2.5 rounded-full font-semibold shadow hover:bg-blue-700 transition-colors w-full max-w-xs">
            Link GCash Account
          </button>
          <p class="text-xs text-muted-foreground mt-4 text-center max-w-sm">By linking your account, you authorize Wash Portal to deduct laundry fees directly from your GCash wallet.</p>
        </div>
      </div>
    </div>

    <!-- Recent Transactions -->
    <div class="rounded-xl border bg-card text-card-foreground shadow-sm">
      <div class="p-6">
        <h3 class="font-semibold leading-none tracking-tight mb-4">Recent Transactions</h3>
        <div class="space-y-4">
          <!-- Item 1 -->
          <div class="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 12h14"></path>
                  <path d="M12 5v14"></path>
                </svg>
              </div>
              <div>
                <p class="text-sm font-medium">Top Up via GCash</p>
                <p class="text-xs text-muted-foreground">Today, 10:24 AM</p>
              </div>
            </div>
            <div class="text-right">
              <p class="text-sm font-bold text-emerald-600 dark:text-emerald-400">+ ₱ 500.00</p>
              <p class="text-xs text-muted-foreground line-clamp-1">Ref: XAY-9921</p>
            </div>
          </div>
          
          <!-- Item 2 -->
          <div class="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-full bg-destructive/10 text-destructive flex items-center justify-center">
                <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 13h8V3H3z"></path>
                  <path d="M13 21h8V11h-8z"></path>
                  <path d="M13 3h8v4h-8z"></path>
                  <path d="M3 17h8v4H3z"></path>
                </svg>
              </div>
              <div>
                <p class="text-sm font-medium">Washing Cycle - Washer 2</p>
                <p class="text-xs text-muted-foreground">Yesterday, 2:15 PM</p>
              </div>
            </div>
            <div class="text-right">
              <p class="text-sm font-bold">- ₱ 65.00</p>
              <p class="text-xs text-muted-foreground line-clamp-1">Booking: #882</p>
            </div>
          </div>
          
          <!-- Item 3 -->
          <div class="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-full bg-destructive/10 text-destructive flex items-center justify-center">
                <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="3"></rect>
                  <circle cx="9" cy="9" r="2"></circle>
                  <path d="M3 13h18"></path>
                </svg>
              </div>
              <div>
                <p class="text-sm font-medium">Drying Cycle - Dryer 1</p>
                <p class="text-xs text-muted-foreground">Yesterday, 3:30 PM</p>
              </div>
            </div>
            <div class="text-right">
              <p class="text-sm font-bold">- ₱ 50.00</p>
              <p class="text-xs text-muted-foreground line-clamp-1">Booking: #883</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Page meta if needed
</script>
