<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">QR Scanner</h1>
        <p class="text-muted-foreground">Scan a machine's QR code to instantly start a cycle.</p>
      </div>
    </div>

    <div class="max-w-md mx-auto mt-12">
      <!-- Scanner Mockup View -->
      <div class="rounded-3xl border-4 border-dashed border-border aspect-square flex flex-col items-center justify-center p-8 text-center bg-card/50 relative overflow-hidden group hover:border-primary/50 transition-colors cursor-pointer">
        <!-- Scanline Animation effect -->
        <div class="absolute top-0 left-0 right-0 h-1 bg-primary/50 shadow-[0_0_15px_rgba(var(--primary),0.5)] animate-scan"></div>
        
        <svg viewBox="0 0 24 24" class="h-16 w-16 text-muted-foreground mb-4 group-hover:text-primary transition-colors" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <path d="M7 7h.01"></path>
          <path d="M17 7h.01"></path>
          <path d="M7 17h.01"></path>
          <path d="M17 17h.01"></path>
        </svg>
        <h3 class="text-xl font-medium">Tap to Scan QR Code</h3>
        <p class="text-sm text-muted-foreground mt-2">Make sure the QR code is well-lit and in focus.</p>
        
        <!-- Frame corners -->
        <div class="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-lg"></div>
        <div class="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-lg"></div>
        <div class="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-lg"></div>
        <div class="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-lg"></div>
      </div>

      <div class="mt-8 flex justify-center">
        <button class="bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
          Open Camera
        </button>
      </div>
      
      <div class="mt-8 text-center">
        <p class="text-sm text-muted-foreground">Or enter machine code manually:</p>
        <div class="mt-2 flex gap-2 justify-center">
          <input type="text" placeholder="e.g. W-01" class="rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring w-32 text-center uppercase" />
          <button class="bg-secondary text-secondary-foreground shadow-sm px-4 rounded-md text-sm font-medium hover:bg-secondary/80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
            Submit
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes scan {
  0% { transform: translateY(-100%); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { transform: translateY(400px); opacity: 0; }
}
.animate-scan {
  animation: scan 2s linear infinite;
}
</style>
