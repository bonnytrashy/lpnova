# Design System Document: The Brutalist Editorial

## 1. Overview & Creative North Star
**Creative North Star: "The Architectural Curator"**

This design system is engineered for João Emílio to bridge the gap between high-velocity operations and high-end aesthetic authority. We are moving away from the "friendly SaaS" look toward a "High-End Magazine" experience. The goal is visual gravitas: the layout should feel like a custom-printed monograph.

By leveraging **intentional asymmetry**, we challenge the user's eye to move across the page in a non-linear, discovery-led fashion. We reject the "template" look by utilizing wide gutters, overlapping typography, and a "monolithic" approach to depth. Every element must feel heavy, permanent, and precision-engineered.

---

## 2. Colors

The palette is rooted in absolute blacks and tactical greys, punctuated by a high-visibility accent that signals "Operational Intelligence."

### The Palette
- **Background (`#080808`):** Use as the base for the entire canvas.
- **Surface (`#111111`):** Use for primary content containers.
- **Accent (`#c8ff00`):** Use parsimoniously. Only for "hard" actions, status indicators, or singular emphasizes.
- **On-Surface (`#f5f5f3`):** Primary reading text.
- **On-Surface Variant (`#888888`):** Metadata, labels, and secondary context.

### The "No-Line" Rule
Prohibit the use of 1px solid borders for sectioning. Structural boundaries must be defined solely through background shifts:
*   A **Surface-Container-Low** section sitting directly on a **Surface** background.
*   **Surface-Container-Highest** used only for floating, tactical UI elements.

### Signature Textures
To escape the flatness of digital hex codes:
*   **Noise Grain Overlay:** A global `mix-blend-mode: overlay` grain (5-8% opacity) must be applied to the entire viewport to give the dark surfaces a physical, paper-like texture.
*   **The "Vanta" Gradient:** Use subtle linear gradients transitioning from `Surface` to `Surface-Container-Lowest` for deep-hero backgrounds, providing a "void-like" depth.

---

## 3. Typography

The typographic system is a clash of four distinct personalities, working in a brutalist hierarchy.

*   **Display (Bebas Neue):** The "Architect." Use for massive, all-caps headlines. It represents strength and structural integrity.
*   **Editorial (DM Serif Display):** The "Poet." Use exclusively for sub-headlines, pull-quotes, or italics. This breaks the rigidity of the operational brand with a touch of classical sophistication.
*   **Body (Syne):** The "Modernist." A wide, geometric sans-serif that feels avant-garde but remains legible. Used for all core descriptions.
*   **Labels (Space Mono):** The "Engineer." Monospaced and precise. Used for tags, technical specs, and UI data points.

---

## 4. Elevation & Depth

In this system, depth is **Tonal**, not structural. We do not "lift" objects with light; we "layer" them with density.

### The Layering Principle
Stack containers using the Tonal Scale:
1.  **Level 0 (Base):** `surface`
2.  **Level 1 (Card/Section):** `surface-container-low`
3.  **Level 2 (Active Element):** `surface-container-high`

### The "Ghost Border" Fallback
If an element requires a container but background shifts aren't sufficient, use a **Ghost Border**:
*   `1px solid` using `#2a2a2a`.
*   **Constraint:** Corners must remain `0px` (Sharp). No rounding is permitted, reinforcing the architectural magazine aesthetic.

### Ambient Shadows
Shadows are strictly forbidden for most elements. The only exception is for "Floating Modals," which should use:
*   **Color:** `rgba(0,0,0,0.6)`
*   **Blur:** `120px` (Extra-diffused)
*   **Spread:** `-20px`

### Glassmorphism
For the navigation bar or custom cursor, use a `backdrop-blur(12px)` combined with a semi-transparent `surface-variant` (30% opacity). This creates a "frosted lens" effect that integrates the UI with the background grain.

---

## 5. Components

### Buttons
*   **Primary:** Background `#c8ff00`, Text `#080808`. Sharp corners. Space Mono caps.
*   **Secondary:** Ghost Border (`1px #2a2a2a`). Text `#f5f5f3`. On hover: Background `#f5f5f3`, Text `#080808`.
*   **Tertiary:** Underlined Syne text. No background.

### Photo Integration
Photos (like the portrait of João) must be treated as editorial assets:
*   **CSS Filters:** `grayscale(0.2) contrast(1.1)`.
*   **Masking:** Use asymmetrical cropping or let the photo "break" the container grid to overlap into the next section.

### Input Fields
*   **Style:** Bottom-border only (`1px #2a2a2a`).
*   **Focus State:** Border changes to `#c8ff00`. Label (Space Mono) moves to `label-sm` above the line.

### Cards & Lists
*   **Rule:** No divider lines between list items. Use vertical white space (Spacing `8` or `10`) to separate items.
*   **Hover:** Entire background shifts to `surface-container-low`.

---

## 6. Do's and Don'ts

### Do
*   **Do** lean into white space. If a section feels crowded, double the spacing token.
*   **Do** use asymmetrical grids. A column of text on the left can be offset by a large image that starts at the center-line.
*   **Do** use the custom cursor (a small, `#c8ff00` dot with a larger `outline` ring) to guide the user through the dark space.

### Don't
*   **Don't** use border-radius. Ever. Everything must be 90-degree angles.
*   **Don't** use the accent color (`#c8ff00`) for large blocks of text. It is a "laser pointer," not a "floodlight."
*   **Don't** use traditional "Drop Shadows" to create depth. Use background color hierarchy.
*   **Don't** use standard icons. Use bespoke, thin-stroke (1px) icons that match the `outline` token color.