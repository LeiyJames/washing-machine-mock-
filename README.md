# 🌊 Wash Portal - Smart Laundry Management

A modern, highly-polished web application for managing, booking, and monitoring a network of smart washing machines and dryers across multiple locations. Built with a focus on an ultra-premium, glassmorphic user experience and real-time data visualization.

---

## ✨ Features

### 📍 Interactive Network Map

- **Live Machine Tracking:** View all your laundry hubs on an interactive Leaflet map.
- **Glassmorphic Tooltips:** Hover over any location marker to reveal a sleek, translucent mini-dashboard displaying real-time machine availability, utilization rates, and active cycles without leaving the map.
- **Smart Clustering:** Distinct color-coded markers (Emerald for Available, Amber for Busy) to instantly gauge capacity at a glance.

### 📊 Premium Analytics Desk

- **Live Fleet Metrics:** A command-center style dashboard utilizing multi-layered gradients and backdrop blurs to display KPI cards for Total Fleet, Available Capacity, and Active Cycles.
- **Utilization Shimmer Bars:** Track location-specific capacity with animated, shimmering progress bars comparing busy vs. idle machines.
- **Historical Trends:** Visual bar charts comparing today's booking volume against a 7-day trailing average, complete with smooth structural animations.

### 📱 User-Centric Utilities

- **Bookings & Reservations:** Browse upcoming schedules and reserve machines for future time slots to eliminate waiting.
- **Wallet & seamless Payments:** Integrated digital wallet mockup (GCash ready) for 1-tap cycle purchases, complete with transaction history.
- **QR Code Scanner:** Built-in scanner UI to instantly launch a specific machine's cycle page by scanning physical QR codes mounted on the appliances.
- **Real-Time Push Notifications:** Subscribes to OS-level push notifications to instantly alert the user the moment their wash or dry cycle is complete.

### 🛠 Admin & Operations

- **Maintenance Logs:** Dedicated portal for technicians to track machine health, view historical service repairs, and monitor pending maintenance alerts.
- **Floating Navigation:** A sleek, unobtrusive vertical side-navigation system highlighting the active route with animated SVG fills and dot indicators.

---

## 💻 Tech Stack

- **Framework:** [Nuxt 3](https://nuxt.com/) (Vue.js) - For lightning-fast hybrid rendering and automatic routing.
- **Styling:** [Tailwind CSS v3](https://tailwindcss.com/) - Extensively customized for complex layer blurs (`backdrop-blur-xl`), animated gradients, and custom responsive layouts.
- **Mapping:** [Leaflet.js](https://leafletjs.com/) - Providing the interactive cartography layer, extended with heavily customized HTML/CSS markers.
- **State Management:** Vue 3 Composition API (`composables`) - Handling mock local storage logic for machines, bookings, and asynchronous notifications natively.
- **Icons:** Custom SVGs - Clean, minimal stroke icons ensuring crisp rendering on high-DPI displays.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js (v18+) and npm installed.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/yourusername/wash-portal.git
   cd wash-portal
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

---

## 🎨 UI/UX Philosophy

This project specifically steers away from generic CRUD layouts. It prioritizes:

1. **Glassmorphism:** Leveraging translucent backgrounds to create a sense of depth and spatial hierarchy against complex backgrounds (like maps).
2. **Micro-interactions:** Ensuring every hover state, map click, and menu navigation triggers a smooth CSS transition to make the app feel alive and responsive.
3. **Data Clarity:** Translating complex fleet constraints into easily digestible, color-coded visual cues (Emerald = Go, Amber = Wait).
