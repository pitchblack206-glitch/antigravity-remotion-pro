# RemotionVisualizerPro

Professional-grade programmatic video dashboard built with **AntiGravity** and **Remotion**.

## 🚀 Quick Start

```powershell
# 1. Start the development server
npm run dev

# 2. Render the final video
npm run build
```

## 🏗️ Project Architecture

This project follows the **AntiGravity Kit 2.0** standard for professional development:

- **Frontend**: Next.js + Tailwind 4 + TypeScript.
- **Motion Engine**: Remotion (Spring-based animations).
- **Agents**: 16+ Specialist Agents located in `.agent/agents`.
- **Standards**: Defined in `.agent/rules/professional-standards.md`.

## 🎨 Design System

We use an **8px grid system** and curated brand colors. All animations are governed by spring physics.
Refer to the [Design System Guide](.agent/docs/design-system.md) for detailed specs.

## 🛠️ Asset Armory

- **Assets**: Drop raw videos and images in `public/assets`.
- **Design Inspo**: Place UI screenshots in `design_inspo` for brand extraction.
- **Video Processor**: Use `src/video-processor.ts` for Whisper/Auphonic orchestration.

## 🤖 AI Specialist Roles

- **Design Lead Agent**: Focuses on visual beauty, CSS variables, and layout elegance.
- **Builder Agent**: Focuses on core logic, data integration, and performance.
- **Auditor Agent**: Runs self-healing checks on accessibility and semantic HTML.

---
*Created with Google AntiGravity Pro Tools*
