# Shop-Floor KPI Wallboard (Andon Display)

A real-time UI transformation script that converts cluttered ERP/MES data tables into a full-screen, high-visibility 2×2 factory wallboard displaying live case and pallet counts across production lines (`Thermo1`, `Thermo2`, `ATS1`, `ATS2`).

## Operational Problem Solved
Standard warehouse and manufacturing software grids display small text surrounded by navigation bars, making metrics impossible to read from across a production floor. This script strips away non-essential UI elements and scales primary KPIs (`Cases` and `Pallets`) using viewport-relative typography so operators and supervisors can monitor throughput at a glance.

## Key Features
* **2×2 Responsive Wallboard Grid:** Isolates target production lines (`Thermo1/2` and `ATS1/2`) into a full-screen grid with dynamic viewport scaling (`min(30vh, 21vw)`).
* **Live Auto-Refresh via `MutationObserver`:** Watches the underlying web application DOM for real-time data updates and automatically reformats new values without page reloads.
* **Multi-Theme & Persistent Preferences:** Includes 9 color themes (Light, Dark, high-contrast status colors) saved via `localStorage` with an auto-hiding corner selector.

## Technologies Used
* JavaScript (ES6+, `MutationObserver`, `localStorage`), CSS Grid, Responsive Viewport Typography
