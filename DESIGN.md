# Design System: PulsePitch Live
**Project ID:** `17895316891728603455` (Google Stitch)
**Design System Asset:** `assets/e4b376216209459aad018c7a62abf3f4`

## 1. Visual Theme & Atmosphere
PulsePitch Live evokes the atmosphere of a floodlit midnight stadium—deep, focused, and electric. Built with ultra-refined **Liquid Glass Morphism**, translucent frosted surfaces float over a deep obsidian canvas illuminated by subtle, slowly drifting refractive light orbs in emerald, cyan, cobalt, and violet. Every surface balances cinematic visual drama with instant scannability for fast-moving Cricket and Football live scores, scorecards, tactical formations, analytics graphs, and commentary feeds.

## 2. Color Palette & Roles
* **Midnight Stadium Obsidian (`#050914`):** Global canvas background providing maximal contrast for luminous glass layers.
* **Deep Pitch Slate (`#0E131F`):** Secondary base tone and recessed table/chart wells.
* **Frosted Glass Fill (`rgba(15, 23, 42, 0.56)`):** Primary panel surface paired with `backdrop-filter: blur(22px) saturate(180%)`.
* **Specular Inner Edge (`rgba(255, 255, 255, 0.14)`):** Crisp 1px top/inner highlight wrapping rounded glass panels to catch ambient orb color.
* **Floodlight Emerald (`#10B981` / `#4EDEA3`):** Primary brand accent, active sport/tab states, winning team momentum, boundaries (4/6), and primary call-to-action gradients.
* **Electric Cyan (`#06B6D4` / `#4CD7F6`):** Secondary refractive accent, required run rate, away team comparison tracks, focus rings, and AI analyst highlights.
* **Stadium Cobalt (`#3B82F6`):** Dual-bar stat comparisons and Football away/possession bars.
* **Prism Violet (`#8B5CF6` / `#D0BCFF`):** Ambient liquid-glass orb accent, AI chat glow edge, and tertiary telemetry markers.
* **Live Pulse Crimson (`#EF4444`):** Strictly reserved for live pulsing indicators, wickets, red cards, and urgent match alerts.
* **Amber Trophy (`#F59E0B`):** Yellow cards, milestones (50/100), MVP badges, and toss/pitch highlights.
* **Crisp Floodlight White (`#F8FAFC`):** Primary headlines, team codes, and large tabular live scores.
* **Cool Broadcast Slate (`#94A3B8` / `#64748B`):** Secondary labels, metadata chips, timestamps, and axis ticks.

## 3. Typography Rules
* **Headlines (`Plus Jakarta Sans`):** Geometric, expressive headings for brand mark, match titles, and section anchors with tight negative tracking (`-0.02em` to `-0.01em`).
* **Interface & Commentary (`Inter`):** Neutral, high-legibility body copy for commentary, tables, player bios, and AI chat responses.
* **Numerical Telemetry (`JetBrains Mono`):** All scores, overs, strike rates, economies, xG, minutes, countdown clocks, and win percentages use `font-variant-numeric: tabular-nums` to prevent horizontal jitter during live updates.

## 4. Component Stylings
* **Hero Scoreboard:** Wide luminous liquid-glass panel inspired by Google Sports knowledge panel metadata—animated crimson `LIVE` badge, team crests, `score-lg` tabular scores, status/equation pill, glowing Win Probability split bar, Toss/Pitch/Weather/Referee metadata chips, 5-match form badges (`W/L/D`), and Head-to-Head bar.
* **Scorecards & Lineups:** Full dual-team Batting/Bowling scorecards (Cricket) and interactive pitch formation + player rating tables (Football) with hairline `rgba(255,255,255,0.08)` dividers and hover illumination.
* **Analytics Graphs:** Interactive Manhattan bar chart with wicket dots, Cumulative Worm line comparison, Win Probability timeline, Phase/Momentum bars, and Shot/Zone visualizations.
* **Commentary & AI Chat:** Lower-left filterable live commentary feed with circular outcome orbs (`6`, `4`, `W`, `⚽`, `YC`) paired with a bottom-right prismatic glowing **Ask Gemini AI** button opening a translucent analyst drawer.
* **Floating Glowing Capsule Bubble:** Draggable, edge-snapping pill capsule with an animated glowing emerald-to-cyan/violet rim that remains visible in minimized/background mode (and supports real OS-level floating via browser Document Picture-in-Picture). Tapping expands a compact mini-scoreboard underneath with spring-bounce physics; clicking outside collapses it with an elastic squish.

## 5. Layout Principles
* **12-Column Fluid Grid:** Generous `1.5rem` margins on desktop (`1rem` on mobile), sticky hero scoreboard, lower-left commentary anchor, full-width analytics band, and safe bottom padding so the floating capsule and AI button never obscure footer links.
* **Gravitational Scroll Physics:** Scroll velocity drives subtle spring-damped parallax depth across background refractive orbs, elastic tilt/lag on cards, and smooth buoyant settle when scrolling halts (with user toggle + `prefers-reduced-motion` support).
