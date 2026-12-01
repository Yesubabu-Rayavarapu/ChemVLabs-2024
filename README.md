# ChemVLabs 2024

A dependency-free, responsive Chemistry Virtual Labs website for guided practical learning.

## Open it directly

The simplest option is to double-click index.html in this folder. It opens in a normal browser and works without an internet connection or a local server. Developer Contact opens developer.html as a separate page.

## Optional local server

If you prefer a local web address, run the following from this folder:

    python -m http.server 4173

Then open http://localhost:4173. No package installation or build step is required.

## Included pages

- Home, About, Explore Learning, Chemical Equipments, and Developer Contact navigation.
- A four-step learning path: Observe, Predict, Reason, and Reflect.
- External equipment reference and practical starter guide.
- Developer Contact page with the Unity Seven Crew.

## Optional home video

- The home page is ready for an optional silent loop at `assets/media/new gif.mp4`.
- If the MP4 is not present, the page displays its poster image instead. The site remains fully usable without a video gallery.
- The video is configured to autoplay, loop, stay muted, play inline on mobile, and show no controls.

## Project files

- index.html — semantic content and recovered-page structure.
- styles.css — responsive visual system and keyboard-focus styles.
- script.js — lightweight mobile-navigation behaviour.
