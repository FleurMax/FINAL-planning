# Team Planning Visualization

## Overview
A high-performance React application to visualize sprint planning and task dependencies for the Game, AI, and Web teams. This project replaces the legacy GitLab-integrated version with a cleaner, data-driven architecture.

## Project Type: WEB

## Success Criteria
- [ ] Overview dashboard for Game, AI, and Web teams.
- [ ] Expandable task cards: Short summary visible by default, full detail on click/hover.
- [ ] Full data integrity: All text from `raw-planning-data.md` must be accessible in the UI.
- [ ] Professional aesthetics: Glassmorphism, animated transitions, and distinct color themes for each team.

## Tech Stack
- **Framework**: Vite + React
- **Icons**: `lucide-react`
- **Styling**: Vanilla CSS (Modern dark mode, high contrast, no Tailwind)

## File Structure
- `src/components/`
  - `Timeline/`: Custom Calendar implementation.
  - `Graph/`: React Flow implementation.
  - `Cards/`: Expandable Task Card components.
  - `Layout/`: Sidebar and Dashboard shell.
- `src/data/`: `planningData.js` (The source of truth).
- `src/utils/`: Layout algorithms and text processing.

## Task Breakdown
1. **[P0] Foundation**: Initialize Vite + React project.
2. **[P1] Data Integration**: Convert `raw-planning-data.md` into a structured `src/data/planningData.js`.
3. **[P2] UI - Dashboard Shell**: Build the layout with team filtering and glassmorphism sidebar.
4. **[P2] UI - Expandable Cards**: Implement the card component that handles "short vs full" text.
5. **[P3] Verification**: Run `test-engineer` to verify all raw text is present in the UI and accessibility is met.

## Phase X: Verification
- [ ] Security Scan: `python .agent/skills/vulnerability-scanner/scripts/security_scan.py .`
- [ ] UX Audit: `python .agent/skills/frontend-design/scripts/ux_audit.py .`
- [ ] Build: `npm run build`
