<template>
  <nav
    class="flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col gap-3"
    aria-label="Secondary navigation"
  >
    <!-- Dashboard -->
    <NuxtLink
      to="/"
      :class="[
        'group inline-flex items-center justify-between rounded-full border backdrop-blur px-4 py-2 text-xs font-semibold shadow-md hover:shadow-lg transition-all hover:-translate-x-0.5',
        isActive('/') 
          ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/25' 
          : 'bg-card/90 border-border/60 text-muted-foreground'
      ]"
    >
      <span class="transition-colors flex items-center gap-2">
        <span v-if="isActive('/')" class="w-1.5 h-1.5 rounded-full bg-current"></span>
        Dashboard
      </span>
      <span
        :class="[
          'ml-3 inline-flex h-7 w-7 items-center justify-center rounded-full text-xs transition-colors',
          isActive('/') ? 'bg-white/20 text-primary-foreground' : 'bg-muted'
        ]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 13h8V3H3z"></path>
          <path d="M13 21h8V11h-8z"></path>
          <path d="M13 3h8v4h-8z"></path>
          <path d="M3 17h8v4H3z"></path>
        </svg>
      </span>
    </NuxtLink>

    <!-- Machines -->
    <NuxtLink
      to="/machines"
      :class="[
        'group inline-flex items-center justify-between rounded-full border backdrop-blur px-4 py-2 text-xs font-semibold shadow-md hover:shadow-lg transition-all hover:-translate-x-0.5',
        isActive('/machines') 
          ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/25' 
          : 'bg-card/90 border-border/60 text-muted-foreground'
      ]"
    >
      <span class="transition-colors flex items-center gap-2">
        <span v-if="isActive('/machines')" class="w-1.5 h-1.5 rounded-full bg-current"></span>
        Machines
      </span>
      <span
        :class="[
          'ml-3 inline-flex h-7 w-7 items-center justify-center rounded-full text-xs transition-colors',
          isActive('/machines') ? 'bg-white/20 text-primary-foreground' : 'bg-muted'
        ]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="3"></rect>
          <circle cx="9" cy="9" r="2"></circle>
          <path d="M3 13h18"></path>
        </svg>
      </span>
    </NuxtLink>

    <!-- Analytics -->
    <NuxtLink
      to="/analytics"
      :class="[
        'group inline-flex items-center justify-between rounded-full border backdrop-blur px-4 py-2 text-xs font-semibold shadow-md hover:shadow-lg transition-all hover:-translate-x-0.5',
        isActive('/analytics') 
          ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/25' 
          : 'bg-card/90 border-border/60 text-muted-foreground'
      ]"
    >
      <span class="transition-colors flex items-center gap-2">
        <span v-if="isActive('/analytics')" class="w-1.5 h-1.5 rounded-full bg-current"></span>
        Analytics
      </span>
      <span
        :class="[
          'ml-3 inline-flex h-7 w-7 items-center justify-center rounded-full text-xs transition-colors',
          isActive('/analytics') ? 'bg-white/20 text-primary-foreground' : 'bg-muted'
        ]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 3v18h18"></path>
          <path d="M9 17V9"></path>
          <path d="M15 17V5"></path>
          <path d="M21 17v-8"></path>
        </svg>
      </span>
    </NuxtLink>

    <!-- Wallet -->
    <NuxtLink
      to="/wallet"
      :class="[
        'group inline-flex items-center justify-between rounded-full border backdrop-blur px-4 py-2 text-xs font-semibold shadow-md hover:shadow-lg transition-all hover:-translate-x-0.5',
        isActive('/wallet') 
          ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/25' 
          : 'bg-card/90 border-border/60 text-muted-foreground'
      ]"
    >
      <span class="transition-colors flex items-center gap-2">
        <span v-if="isActive('/wallet')" class="w-1.5 h-1.5 rounded-full bg-current"></span>
        Wallet
      </span>
      <span
        :class="[
          'ml-3 inline-flex h-7 w-7 items-center justify-center rounded-full text-xs transition-colors',
          isActive('/wallet') ? 'bg-white/20 text-primary-foreground' : 'bg-muted'
        ]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="2" y="5" width="20" height="14" rx="2"></rect>
          <line x1="2" y1="10" x2="22" y2="10"></line>
        </svg>
      </span>
    </NuxtLink>

    <!-- QR Scanner -->
    <NuxtLink
      to="/qr-scanner"
      :class="[
        'group inline-flex items-center justify-between rounded-full border backdrop-blur px-4 py-2 text-xs font-semibold shadow-md hover:shadow-lg transition-all hover:-translate-x-0.5',
        isActive('/qr-scanner') 
          ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/25' 
          : 'bg-card/90 border-border/60 text-muted-foreground'
      ]"
    >
      <span class="transition-colors flex items-center gap-2">
        <span v-if="isActive('/qr-scanner')" class="w-1.5 h-1.5 rounded-full bg-current"></span>
        Scan QR
      </span>
      <span
        :class="[
          'ml-3 inline-flex h-7 w-7 items-center justify-center rounded-full text-xs transition-colors',
          isActive('/qr-scanner') ? 'bg-white/20 text-primary-foreground' : 'bg-muted'
        ]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <path d="M7 7h.01"></path>
          <path d="M17 7h.01"></path>
          <path d="M7 17h.01"></path>
          <path d="M17 17h.01"></path>
        </svg>
      </span>
    </NuxtLink>

    <!-- Bookings -->
    <NuxtLink
      to="/bookings"
      :class="[
        'group inline-flex items-center justify-between rounded-full border backdrop-blur px-4 py-2 text-xs font-semibold shadow-md hover:shadow-lg transition-all hover:-translate-x-0.5',
        isActive('/bookings') 
          ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/25' 
          : 'bg-card/90 border-border/60 text-muted-foreground'
      ]"
    >
      <span class="transition-colors flex items-center gap-2">
        <span v-if="isActive('/bookings')" class="w-1.5 h-1.5 rounded-full bg-current"></span>
        Bookings
      </span>
      <span
        :class="[
          'ml-3 inline-flex h-7 w-7 items-center justify-center rounded-full text-xs transition-colors',
          isActive('/bookings') ? 'bg-white/20 text-primary-foreground' : 'bg-muted'
        ]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
      </span>
    </NuxtLink>

    <!-- Maintenance -->
    <NuxtLink
      to="/maintenance"
      :class="[
        'group inline-flex items-center justify-between rounded-full border backdrop-blur px-4 py-2 text-xs font-semibold shadow-md hover:shadow-lg transition-all hover:-translate-x-0.5',
        isActive('/maintenance') 
          ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/25' 
          : 'bg-card/90 border-border/60 text-muted-foreground'
      ]"
    >
      <span class="transition-colors flex items-center gap-2">
        <span v-if="isActive('/maintenance')" class="w-1.5 h-1.5 rounded-full bg-current"></span>
        Maintenance
      </span>
      <span
        :class="[
          'ml-3 inline-flex h-7 w-7 items-center justify-center rounded-full text-xs transition-colors',
          isActive('/maintenance') ? 'bg-white/20 text-primary-foreground' : 'bg-muted'
        ]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
        </svg>
      </span>
    </NuxtLink>

    <!-- Settings -->
    <NuxtLink
      to="/settings"
      :class="[
        'group inline-flex items-center justify-between rounded-full border backdrop-blur px-4 py-2 text-xs font-semibold shadow-md hover:shadow-lg transition-all hover:-translate-x-0.5',
        isActive('/settings') 
          ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/25' 
          : 'bg-card/90 border-border/60 text-muted-foreground'
      ]"
    >
      <span class="transition-colors flex items-center gap-2">
        <span v-if="isActive('/settings')" class="w-1.5 h-1.5 rounded-full bg-current"></span>
        Settings
      </span>
      <span
        :class="[
          'ml-3 inline-flex h-7 w-7 items-center justify-center rounded-full text-xs transition-colors',
          isActive('/settings') ? 'bg-white/20 text-primary-foreground' : 'bg-muted'
        ]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M19.4 15a1.78 1.78 0 0 0 .38 2l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.78 1.78 0 0 0-2-.38 1.78 1.78 0 0 0-1 1.62V21a2 2 0 0 1-4 0v-.09A1.78 1.78 0 0 0 8 19.29a1.78 1.78 0 0 0-2 .38l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.78 1.78 0 0 0 .38-2 1.78 1.78 0 0 0-1.62-1H3a2 2 0 0 1 0-4h.09A1.78 1.78 0 0 0 4.7 8a1.78 1.78 0 0 0-.38-2l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.78 1.78 0 0 0 2 .38H9a1.78 1.78 0 0 0 1-1.62V3a2 2 0 0 1 4 0v.09a1.78 1.78 0 0 0 1 1.62 1.78 1.78 0 0 0 2-.38l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.78 1.78 0 0 0-.38 2V9a1.78 1.78 0 0 0 1.62 1H21a2 2 0 0 1 0 4h-.09a1.78 1.78 0 0 0-1.51 1z"></path>
        </svg>
      </span>
    </NuxtLink>
  </nav>
</template>

<script setup lang="ts">
import { useRoute } from '#imports';

const route = useRoute();

function isActive(path: string): boolean {
  if (path === '/') {
    return route.path === '/';
  }
  return route.path.startsWith(path);
}
</script>
