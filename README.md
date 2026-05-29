# ☔ Pluvia — Bogor Micro-Weather & Sheltered Angkot Route Finder

<!-- Badges section -->
<p align="center">
  <img src="https://img.shields.io/badge/Apple_Developer_Academy-Portfolio_Showcase-5856D6?style=for-the-badge&logo=apple" alt="Apple Developer Academy Badge">
  <img src="https://img.shields.io/badge/SwiftUI-Framework_Concept-F05138?style=for-the-badge&logo=swift" alt="SwiftUI Badge">
  <img src="https://img.shields.io/badge/WeatherKit-Precision_Forecast-0EA5E9?style=for-the-badge&logo=apple" alt="WeatherKit Badge">
  <img src="https://img.shields.io/badge/watchOS-Companion_App-10B981?style=for-the-badge&logo=apple" alt="watchOS Badge">
</p>

**Pluvia** is a conceptual iOS & watchOS application designed to solve a unique local transportation and meteorological problem in **Bogor, Indonesia** (famously known as the *City of Rain*). 

Bogor is characterized by extreme **microclimates**—where torrential downpours can devastate one sub-district while the adjacent street remains completely sunny—and an unscheduled, untracked public transit system called **Angkot**. This concept combines hyper-local forecasting via **Apple WeatherKit** with a custom **Sheltered Route Finder** to prevent commuters from getting stranded in storms.

To showcase this Apple concept dynamically to hiring managers and Developer Academy reviewers, this repository hosts a **High-Fidelity Interactive Web-Based Sandbox Simulator** representing the iOS App, the SwiftUI Home Screen Widgets, and the watchOS companion app working in real-time.

---

## 📖 The Story (The Why, How, and What)

### 1. The Problem (Why)
Bogor's weather is notoriously unpredictable. Commuters navigating the city are highly exposed to sudden local storms. Because public Angkot transit does not operate on a fixed schedule or offer covered shelter telemetry, commuters frequently find themselves waiting at completely exposed transit nodes, resulting in them getting soaked. Standard weather applications give city-wide macro forecasts, which are useless for Bogor's street-level rain variations.

### 2. The Solution (How)
*   **Apple WeatherKit**: Utilizes GPS coordinates to request high-resolution, minute-by-minute local precipitation forecasts.
*   **SwiftUI (iOS & WidgetKit)**: Minimalist, glanceable Home Screen Widgets that change color based on rainfall threat level.
*   **watchOS Companion**: Displays immediate shelter recommendations and rain risks on the wrist, allowing users to keep one hand free to hold an umbrella.
*   **Sheltered Routing**: Rather than searching for the shortest physical distance, Pluvia's router prioritizes covered walkways (JPO, canopies, underpasses, and covered station terminals) during rainfall.

### 3. The Interactive Showcase (What)
This repository contains a full **Apple Hardware & Environment Sandbox** built with pure HTML5, HSL Glassmorphic CSS, and reactive JavaScript:
*   **Bogor Sandbox Controller Map**: An interactive SVG map of Bogor's 6 sub-districts, allowing reviewers to trigger microclimates (e.g. Torrential Rain in Bogor Tengah, Sunny in Bogor Utara) and see the entire system sync live.
*   **iPhone 16 Pro Simulator**: Emulates the Pluvia iOS app. Features an expandable **Dynamic Island** alert system, a real-time responsive CSS rain droplet overlay (adjusting to drizzle, downpour, or thunderstorm flashes), and a live WeatherKit precipitation graph.
*   **Apple Watch Ultra Simulator**: Emulates the watchOS companion app. Includes a reactive complication ring dial and a **🚨 Synthetic Haptic Alarm Demo** that physically shakes the watch screen and plays a browser-synthesized notification chime using the *Web Audio API*.
*   **SwiftUI Widget Showroom**: Displays Small and Medium widgets dynamically updating their state, colors, and descriptions depending on the active coordinate.

---

## 🚀 Live Demo & Local Setup

The showcase is designed to be lightweight, responsive, and completely self-contained (zero heavy node-modules or external assets needed).

### Prerequisites
*   [Node.js](https://nodejs.org/) (To run the development server)

### Quick Start
1.  Clone this repository to your local directory:
    ```bash
    git clone https://github.com/yourusername/pluvia.git
    cd pluvia
    ```
2.  Start the local development server:
    ```bash
    npm run dev
    ```
3.  Open your browser and navigate to:
    ```
    http://127.0.0.1:3000
    ```

---

## 🧠 System Architecture & Technical Feasibility

This project goes beyond visual mockup fidelity, addressing key architectural challenges of real-world implementation:

### 1. The Hybrid Data Engine (Augmenting WeatherKit)
To address the density limitations of macro-radar networks in tropical zones, Pluvia's production concept utilizes a **Hybrid Data Engine**. It blends macro WeatherKit APIs with two real-time local telemetry inputs:
*   **Crowdsourced Consensuses**: Rapid "Rain Alert" reports submitted by active commuters, verified through localized geofencing.
*   **Opportunistic IoT**: Micro rain sensors installed on transit terminals and active vehicle routes transmitting real-time rainfall data.

### 2. Spatially Aware Sheltered Router (A* Pathfinding Modification)
Rather than calculating distance weights raw, Pluvia pulls sidewalk structural metadata from **OpenStreetMap (OSM)** tags:
*   `covered = yes` (for canopied pedestrian walks)
*   `shelter = yes` (for covered transit stops)
*   `tunnel = yes` (underpasses / pedestrian tunnels)

During rainfall, the router applies a **wetness penalty** multiplier to exposed paths, shifting the search path in the Dijkstra/A* solver to prioritize covered transit nodes, keeping commuters dry.

### 3. Haptic Signatures for Stress UX
Under weather stress (holding bags, holding umbrellas, walking in crowds), user cognitive load is extremely high. Pluvia implements **Zero-Interaction UX**:
*   **iOS Lock Screen Live Activities**: High-contrast, single-sentence instructions indicating immediate actions (e.g., *"Angkot 02 arriving in 3 mins. Walk 20m under storefront canopy."*).
*   **Haptic Vibrations**: Specific vibration patterns pushed to the Apple Watch so users can perceive urgent storm alerts through tactile feedback without looking at screens.

---

## 🛠️ Built With

*   **HTML5** — Structured semantic layout.
*   **Vanilla CSS3** — Dark mode iOS styling, glassmorphic filters, Apple watch titanium finishes, custom grid lines, responsive device scaling, and animated rain scrolling particles.
*   **Vanilla ES6 JavaScript** — Environment state machine, route solvers, SVG maps, UI synchronization, and high-fidelity chimes synthesized using **Web Audio API Oscillators**.

---

## 🍏 Apple Developer Academy Portfolio
This project is built as a work-in-progress conceptual showcase demonstrating **Human-Centered Design (HCD)** principles, ecosystem integration, and architectural thinking for the Apple platform.

Created with ☔ in Bogor.
