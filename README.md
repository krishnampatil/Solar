# ORBITALIS 🌌
### Interactive Cosmic Simulator

Orbitalis is a premium, high-fidelity astronomical dashboard and interactive 3D-like solar system simulator built entirely with **Vanilla HTML, CSS, and pure JavaScript**. It utilizes advanced CSS 3D projections, custom canvas rendering, and dynamic state management to deliver an immersive orbital visualization experience.

---

## 🌟 Key Features

*   **Dual-Perspective Visualization**: Toggle seamlessly between a simulated **3D perspective angle view** and a **2D flat projection view**.
*   **Custom Dynamic Canvas Starfield**: A background HTML5 Canvas rendering a real-time field of stars, creating a deep sense of cosmic immersion.
*   **Interactive Orbit Controller**: 
    *   Play/Pause animations to stop or resume orbits.
    *   Adjust simulation speed dynamically (slower/faster readout multipliers).
    *   Reset orbital progress instantly back to their alignment point.
*   **Planet Explorer Dock (Navigator)**: A bottom dock navigation panel for selecting and highlighting individual planets.
*   **Holographic Planetary Detail Sidebar**: Selecting a planet triggers an elegant sidebar containing:
    *   A rotating holographic 3D-like preview within a dedicated stage environment.
    *   Detailed scientific metrics (Classification, Distance from Sun in AU, Orbital Period, Equatorial Radius, Temperature range, and Moon counts).
    *   An educational background description.
*   **Detailed Orbital Modeling**: Incorporates visual cues like orbit paths, planet-specific atmospheres and glows, Saturn's/Uranus's ring offsets, Earth's orbiting moon system, and a simulated asteroid belt between Mars and Jupiter.

---

## 🛠️ Tech Stack & Design System

*   **Structure**: Semantic HTML5 markup designed for accessibility (`aria-labels`, roles, landmarks).
*   **Styling & 3D Projections**: Custom Vanilla CSS featuring:
    *   **Glassmorphism**: Elegant semi-transparent backdrops using `backdrop-filter` and fine borders.
    *   **3D CSS Transforms**: Rendering the orbit plane with custom rotations, scaling, and tilt angles (e.g., `rotateX` and `translate3d`).
    *   **Premium Color Palette**: CSS variables configured with astronomical highlights, planetary neon glows, and a dark space-themed dashboard color scheme.
*   **Fonts**: Google Fonts Integration:
    *   **Outfit**: Used for sleek, modern headers and display elements.
    *   **Share Tech Mono**: Used for real-time statistical readouts and technical labels.
*   **JavaScript Engine**: Pure ES6 JavaScript handling:
    *   Starfield particle vectors and animation loops.
    *   Orbital state updates (dynamic animation durations mapped to speed factors).
    *   Interactive DOM state changes, active state toggles, and detail sidebar bindings.

---

## 📂 Project Structure

```bash
solar/
├── index.html   # Main application structure, widgets, and orbital panels
├── styles.css   # 3D transitions, glassmorphic variables, and keyframe animations
├── script.js    # Canvas engine, orbital simulator state logic, and UI bindings
└── README.md    # Project documentation and guide
```

*   **[index.html](file:///c:/Users/KRISHNAM/OneDrive/Desktop/solar/index.html)**: Sets up the canvas space, orbital container structures for the Sun, 8 major planets, Earth's moon system, asteroid rings, dashboard controllers, dock nav buttons, and detail card wrappers.
*   **[styles.css](file:///c:/Users/KRISHNAM/OneDrive/Desktop/solar/styles.css)**: Implements planetary radial gradients, orbital ring pathways, custom rotational tilts, active glowing atmospheres, and responsive mobile-friendly layouts.
*   **[script.js](file:///c:/Users/KRISHNAM/OneDrive/Desktop/solar/script.js)**: Runs the JavaScript simulation. Configures the astronomy database, listens for keyboard/click interactions, adjusts speeds, renders stars on resize, and switches perspective views.

---

## 🚀 How to Run Locally

Since Orbitalis uses pure front-end web technologies with zero build dependencies, you do not need to install any package managers or compiler suites.

### Method 1: Direct File Launch
1. Open the project folder.
2. Double-click **`index.html`** or open it using any modern web browser (Chrome, Firefox, Safari, Edge).

### Method 2: Local Development Server (Recommended)
To run in a live-reloading server environment:
*   **VS Code**: Right-click `index.html` and select **Open with Live Server**.
*   **Node.js / npm**: Run `npx serve .` inside the project root folder.
*   **Python**: Run `python -m http.server` in the directory, then navigate to `http://localhost:8000`.

---

## 🎮 Interface & Navigation Guide

1.  **Orbits Controller**: Use the bottom-left controls to play/pause the orbits. Use the fast-forward (`>>`) and rewind (`<<`) buttons to accelerate or slow down orbital speeds. Use the **Reset** button to realign the planets.
2.  **View Projections**: Toggle between **3D Angle** view (tilted plane for perspective depth) and **2D Flat** view (top-down view of orbits).
3.  **Astronomy Information**: 
    *   Click directly on any planet inside the viewport to view details.
    *   Alternatively, click any planet button in the **NAVIGATOR** dock at the bottom of the screen.
    *   Click the `X` button on the top right of the sidebar card to close the detail panel and return to the main viewport.
