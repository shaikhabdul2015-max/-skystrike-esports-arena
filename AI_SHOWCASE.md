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
---

## 🐛 Real Bugs Caught & Fixed During Mobile Development (Before vs. After)

### 1. Broken Mobile Camera & Hidden `Ask AI` UI (V10)
- **The Issue:** Stage View CSS accidentally hid our `Ask AI` chat box, and strict `facingMode: "environment"` constraints failed on mobile browsers.
- **❌ Before (Broken Code):**
```css
body.stage-mode .chat-box { display: none !important; }
```
```javascript
camStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
```
- **✅ After (Fixed Code with Multi-Tier Fallback):**
```css
.chat-box { display: block !important; visibility: visible !important; opacity: 1 !important; }
```
```javascript
try {
  camStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
} catch (err) {
  camStream = await navigator.mediaDevices.getUserMedia({ video: true });
}
```

### 2. Cramped 7-Button Analyst Toolbar on Mobile (V12)
- **What We Rejected & Why:** Packing 7 action buttons into a single horizontal flex row broke alignment on narrow mobile viewports.
- **❌ Before (Cramped Single Row):**
```html
<div class="turn">
  <button onclick="auto()">AI AUTO</button>
  <button onclick="undoPick()">UNDO</button>
  <button onclick="shareDraft()">SHARE URL</button>
  <button onclick="runAutopsy()">AUTOPSY</button>
</div>
```
- **✅ After (Balanced 3 + 4 CSS Grid):**
```css
.btn-row-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; }
.btn-row-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; }
```
