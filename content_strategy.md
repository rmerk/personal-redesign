# Content Strategy & Site Structure: The Futurist Interface

## Design Philosophy: "Futurist Interface"
*   **Core Vibe**: High-tech, immersive, confident, "ahead of the curve".
*   **Visual Language**: Dark mode, neon accents (Acid Green/Cyan), glitch effects, broken grids, large typography.
*   **Interaction**: Micro-interactions, kinetic typography, fast cuts.

## Site Structure (Single Page Application)

1.  **Hero Section (The "Entry Point")**
    *   **Visual**: Full-screen immersive background (generated `hero-bg.png`) with a "glitch" reveal effect.
    *   **Content**:
        *   Headline: "Building the Digital Future." (Large, kinetic typography).
        *   Sub-headline: "Senior Software Engineer specializing in scalable architecture and immersive frontends."
        *   CTA: "Initialize Protocol" (Scroll down) or "Contact Uplink".

2.  **About Section (The "Operator")**
    *   **Visual**: Split layout. Left side: `avatar-placeholder.png` with a holographic border effect. Right side: Text with "terminal" styling.
    *   **Content**:
        *   Bio: Brief professional summary focusing on problem-solving and innovation.
        *   Stats: "Years Experience", "Projects Deployed", "Coffee Consumed" (presented as system metrics).

3.  **Tech Stack (The "Arsenal")**
    *   **Visual**: A scrolling marquee or a 3D cloud of tags. Neon glow on hover.
    *   **Content**: React, TypeScript, Node.js, Python, AWS, Docker, WebGL, etc.

4.  **Projects (The "Deployments")**
    *   **Visual**: Horizontal scroll or masonry grid. Each project card looks like a futuristic data file or HUD element.
    *   **Content**:
        *   Project Name (e.g., "Project: NEBULA").
        *   Description: "Real-time data visualization platform."
        *   Tech used.
        *   Links: "Source Code" / "Live Demo".

5.  **Experience (The "Log Files")**
    *   **Visual**: A vertical timeline that looks like a server log or git commit history.
    *   **Content**:
        *   Role, Company, Date.
        *   Key achievements (bullet points).

6.  **Contact (The "Uplink")**
    *   **Visual**: A form that looks like a command line input or a secure transmission terminal.
    *   **Content**: Name, Email, Message. Social links (GitHub, LinkedIn) styled as connection nodes.

## Color Palette (Tailwind Config)
*   **Background**: `#050505` (Deep Black)
*   **Surface**: `#121212` (Dark Gray)
*   **Primary (Neon Green)**: `#39ff14` (Acid Green)
*   **Secondary (Cyan)**: `#00ffff` (Electric Cyan)
*   **Accent (Hot Pink)**: `#ff0099` (Cyber Pink)
*   **Text**: `#e0e0e0` (Off-white) / `#a0a0a0` (Dimmed gray)

## Typography
*   **Headings**: *Syne* or *Clash Display* (Bold, futuristic).
*   **Body**: *Space Grotesk* or *JetBrains Mono* (Tech-focused).

## Asset Usage
*   `hero-bg.png`: Hero section background.
*   `avatar-placeholder.png`: About section image.
*   `project-texture.png`: Background overlay for the Projects section or cards.
