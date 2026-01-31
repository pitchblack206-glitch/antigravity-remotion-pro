# Product Design Document: RemotionVisualizerPro

## Overview
RemotionVisualizerPro is a professional-grade platform designed to merge high-end web UI with programmatic video generation. The core feature is an interactive dashboard that visualizes real-time data using Remotion-powered motion graphics, allowing users to export broadcast-quality video insights instantaneously.

## Core Features
1. **Interactive Real-time Dashboard**: A Next.js-based frontend that displays live data visualizations.
2. **Remotion Engine Integration**: Every visualization on the dashboard is built as a Remotion composition, enabling both smooth web playback and high-fidelity video rendering.
3. **Data-to-Motion Pipeline**: Integration with Supabase (via MCP) to fetch real-time metrics and trigger visual updates in the Remotion frames.
4. **Professional Asset Armory**: Structured storage for raw video, images, and brand design inspiration.

## Technical Architecture
- **Frontend**: Next.js (App Router), Tailwind CSS, TypeScript.
- **Video Engine**: Remotion (for programmatic animations and rendering).
- **Backend/Database**: Supabase (Real-time subscriptions).
- **AI Integration**: Whisper API (for manual transcription tasks in Phase 5).
- **Design System**: 8px grid, CSS variables for brand identity, spring-like motion.

## Roadmap: Programmatic UI Implementation
### Milestone 1: Foundation (Current)
- [x] Environment setup (Next.js + Remotion + Tailwind).
- [x] Specialist Agent toolkit initialization.
- [x] Asset folder structure and professional standards.

### Milestone 2: Dashboard Skeleton
- Build a responsive layout with 3 main visualization widgets.
- Implement mock data connectors for initial prototyping.

### Milestone 3: Remotion Dashboard Integration
- Convert dashboard widgets into Remotion compositions.
- Implement "Spring" motion standard for all transitions.

### Milestone 4: Real-time Data Sync
- Connect Supabase MCP to the metrics table.
- Implement real-time observers that update Remotion properties (e.g., bar heights, line graph points) as data changes.

### Milestone 5: Export & Enhancement
- Add "Export as Video" functionality for any dashboard state.
- Integrate Whisper/Auphonic for automated video cleanup and captioning.
