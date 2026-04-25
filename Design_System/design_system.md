# Design System Strategy: The Tactical Observer

## 1. Overview & Creative North Star
This design system is built to transform a standard monitoring interface into a high-precision medical instrument. Our Creative North Star is **"The Tactical Observer."** 

Unlike generic dashboards that rely on cluttered grids and heavy borders, this system utilizes clinical precision through aggressive minimalism and tonal depth. We are moving away from "webpage" aesthetics toward a "heads-up display" (HUD) feel. The experience must feel authoritative, silent, and instantaneous. By utilizing intentional asymmetry—where data visualizations take center stage and navigation recedes into the periphery—we create a focused environment that mimics the focus required in ophthalmic science.

## 2. Colors & Surface Logic
The palette is anchored in deep, atmospheric blues and slate grays, punctuated by high-signal reds for critical alerts. 

### Surface Hierarchy & Nesting
Depth is not created with shadows, but through **Tonal Nesting**. We treat the UI as a series of physical layers.
*   **The Foundation:** `background` (#0b1326) acts as the infinite void.
*   **The Base Layer:** Primary content blocks use `surface_container_low` (#131b2e).
*   **The Component Layer:** Active cards or focused data modules use `surface_container_high` (#222a3d) or `surface_container_highest` (#2d3449).

### The "No-Line" Rule
Explicitly prohibited: 1px solid borders for sectioning content. Boundaries must be defined solely through color shifts between surface tiers. For example, a `surface_container_highest` widget should sit directly on a `surface_container_low` background. The contrast in value defines the edge, creating a cleaner, more sophisticated technical look.

### The "Glass & Gradient" Rule
To elevate the \"monitoring tool\" aesthetic, floating panels (like real-time alerts or settings overlays) must use **Glassmorphism**:
*   **Background:** `surface_variant` (#2d3449) at 60% opacity.
*   **Effect:** `backdrop-blur: 12px`.
*   **Signature Textures:** For primary action states or fatigue \"Hot Zones,\" use a subtle linear gradient from `primary` (#b4c5ff) to `primary_container` (#0051d6) at a 45-degree angle. This adds \"soul\" to the data, making it feel energized and live.

## 3. Typography: The Language of Precision
We use **Inter** exclusively for its neutral, high-legibility \"Technical Sans\" characteristics. 

*   **Display & Headline (The Status):** Use `display-md` (2.75rem) for high-level metrics (e.g., Fatigue Score). It should feel like an unmistakable readout.
*   **Title & Label (The Metadata):** Use `label-md` (0.75rem) in all-caps with a `letter-spacing: 0.05rem` for data headers. This mimics the labeling found in laboratory equipment.
*   **Body (The Analysis):** Use `body-md` (0.875rem) for descriptive insights. 

**Editorial Note:** Use `on_surface_variant` (#c4c5d7) for secondary labels to create a clear visual hierarchy against the `on_surface` (#dae2fd) primary data points.

## 4. Elevation & Depth
Hierarchy is achieved through **Tonal Layering** and ambient environmental light rather than structural lines.

*   **The Layering Principle:** Place a `surface_container_lowest` (#060e20) card inside a `surface_container_low` section to create a \"sunken\" well for data entry. Place a `surface_bright` (#31394d) element to suggest a \"raised\" interactive surface.
*   **Ambient Shadows:** For \"floating\" elements only (modals/tooltips), use an extra-diffused shadow: `box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4)`. The shadow must never be pure black; it should feel like an occlusion of the deep blue background.
*   **The \"Ghost Border\" Fallback:** If accessibility requires a border, use the `outline_variant` (#434655) at 15% opacity. It should be felt, not seen.

## 5. Components

### Buttons: The Optical Trigger
*   **Primary:** Solid `primary` (#b4c5ff) with `on_primary` (#002a78) text. Use `rounded-md` (0.375rem).
*   **Secondary:** Ghost style. No background, `outline` (#8e90a0) ghost border at 20% opacity.
*   **Alert State:** For \"Stop Monitoring,\" use `tertiary_container` (#b61722) with `on_tertiary_container` (#ffc8c3).

### Monitoring Indicators (Specialty)
*   **Real-time Waveforms:** Use `primary` (#b4c5ff) for active eye-tracking paths. Use `tertiary` (#ffb3ad) for detected \"micro-sleep\" or fatigue spikes.
*   **Status Chips:** Use `secondary_container` (#3a4a5f) with `on_secondary_container` (#a9bad3). No borders. Use `rounded-full` (9999px) for a \"pill\" aesthetic that softens the technical grid.

### Input Fields & Cards
*   **Cards:** Forbid divider lines. Separate content using `spacing-lg` (vertical white space) or by nesting a `surface_container_highest` block inside a `surface_container`.
*   **Inputs:** Use `surface_container_lowest` for the field background to create a \"hollowed-out\" interactive area. Focus states should trigger a 1px `primary` ghost border.

## 6. Do’s and Don'ts

### Do:
*   **Use Asymmetry:** Place the primary gaze-tracking visualization off-center to create a dynamic, modern layout.
*   **Embrace High-Contrast Status:** When fatigue is detected, the transition to `error_container` (#93000a) should be bold and occupy significant screen real estate.
*   **Use Letter Spacing:** Apply tracking to labels to increase \"technical\" readability.

### Don’t:
*   **Don't Use Pure Black:** It kills the chromatic depth of the deep blues. Always use `surface_container_lowest`.
*   **Don't Use Default Borders:** Avoid the \"Bootstrap look.\" If you see a hard 1px line, delete it and use a background color shift instead.
*   **Don't Crowd the Data:** Technical tools require \"breathing room\" to prevent cognitive overload. Use the Spacing Scale generously.

### Accessibility Note
Ensure that all `on_surface` text against `surface_container` variants maintains a contrast ratio of at least 4.5:1. Use `error` (#ffb4ab) specifically for text labels on dark backgrounds to ensure fatigue warnings are legible for all users.
