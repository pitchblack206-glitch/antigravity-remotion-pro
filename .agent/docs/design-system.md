# Design System: RemotionVisualizerPro

## Typography
- **Primary Font**: `Inter` (Google Fonts)
- **Secondary Font**: `Fira Code` (for metrics and system status)
- **Hierarchy**:
  - H1: 4xl, Extra Bold, Tracking-tighter
  - H3: Sm, Medium, Uppercase, Tracking-wider
  - Body: Base, Regular

## Color Palette (The DNA)
- **Primary**: `#6366f1` (Indigo 500)
- **Secondary**: `#a855f7` (Purple 500)
- **Background**: `#0f172a` (Slate 950)
- **Surface**: `#1e293b` (Slate 800)
- **Text**: `#f8fafc` (Slate 50)
- **Accents**: 10% white opacity for borders and glassmorphism effects.

## Spacing & Grid
- **System**: 8px (0.5rem) increments.
- **Rules**:
  - Padding: 4 (32px), 8 (64px)
  - Gaps: 2 (16px), 6 (48px)
- **Grid**: 3-column layout for metrics, single column for large charts.

## Motion Guidelines
- **Standard**: Spring-based transitions.
- **Physics**: 
  - Stiffness: 100
  - Damping: 12-20
- **Stagger**: 10-frame delay between related elements (e.g., Metric Cards).
- **Style**: Minimal, purposeful, and "alive".
