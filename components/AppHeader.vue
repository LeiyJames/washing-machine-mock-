<template>
  <header class="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md transition-all">
    <div class="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
      <NuxtLink to="/" class="flex items-center gap-3 group">
        <div class="relative h-9 w-9 rounded-xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground flex items-center justify-center font-bold shadow-md group-hover:scale-105 transition-transform">
          LP
          <div class="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <span class="font-bold tracking-tight text-lg group-hover:text-primary transition-colors">
          Laundry Portal
        </span>
      </NuxtLink>

      <nav class="flex items-center gap-1 text-sm font-medium">
        <NuxtLink to="/" class="px-4 py-2 rounded-full hover:bg-muted/60 transition-colors" active-class="bg-muted text-foreground">
          Dashboard
        </NuxtLink>
        <NuxtLink to="/analytics" class="px-4 py-2 rounded-full hover:bg-muted/60 transition-colors hidden sm:inline-flex" active-class="bg-muted text-foreground">
          Analytics
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
</script>
