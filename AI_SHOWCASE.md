🚀 AI-Powered Workflow Story: Building C9 DraftMind AI V15 with JetBrains Tooling


📌 Overview

C9 DraftMind AI V15 is an omnimodal League of Legends macro scouting, live draft management, and esports broadcast suite built for the Cloud9 x JetBrains: Sky's The Limit Hackathon 2026.
To build a complex, multi-engine web application (index.html, style.css, engine.js, and ai.js) with zero runtime errors and clean architecture, we integrated JetBrains tooling directly into our development and CI/CD workflow.

🛠️ How JetBrains Tooling Accelerated Our Workflow


1. Automated Code Quality & Static Analysis with JetBrains Qodana

• Pipeline Integration: We configured JetBrains Qodana (qodana.yaml) inside our GitHub Actions CI/CD pipeline so every commit was automatically scanned for bugs, dead code, security vulnerabilities, and anti-patterns.
• Zero-Issue Verification: Because engine.js handles real-time Riot Games Data Dragon API fetching, win-probability timelines, and Fearless Draft logic alongside ai.js (Google Gemini Multimodal LLM, WebRTC camera scanning, and Web Audio SFX), Qodana helped us catch subtle asynchronous edge cases and variable scope issues before deployment.

2. Rapid AI-Assisted Development & Refactoring

• Modular Architecture: Using JetBrains' intelligent code navigation and AI-assisted refactoring workflows, we separated our UI (index.html), broadcast styling (style.css), deterministic game math (engine.js), and generative AI features (ai.js) into clean, maintainable modules.
• Faster Debugging: Intelligent inspections and quick-fix suggestions significantly reduced debugging time when integrating the Google Gemini API (BYOK) and Riot Data Dragon API live data feeds.

🎯 Key Impact

• Cleaner Production Code: Automated Qodana quality gates ensured our public repository remained clean, readable, and judge-ready.
• Higher Development Velocity: Integrating JetBrains tooling allowed a solo developer to ship an end-to-end omnimodal esports war-room with live GitHub Pages deployment ahead of schedule.
### ✅ JetBrains Qodana CI/CD Verification

<img width="720" height="961" alt="Screenshot_20261211_224609_Chrome" src="https://github.com/user-attachments/assets/cbd75752-2a69-420f-b63a-67598056754b" />
