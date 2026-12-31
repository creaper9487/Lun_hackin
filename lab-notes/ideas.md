# Frontend lab ideas

Maintained by the scheduled `frontend-lab` run (see `.claude/skills/frontend-lab/SKILL.md`). Feel free to add ideas by hand — the run checks the backlog first.

## Backlog

<!-- - idea — source URL -->

- Ladybird 推出 Windows alpha，可以測試獨立瀏覽器引擎的相容性與渲染差異 — https://ladybird.org/posts/windows-alpha/
- Chrome DevTools 進入 agent 時代一週年的整體架構回顧 — https://developer.chrome.com/blog/chrome-devtools-agentic-era-2026?hl=en
- 16MB 的 WebAssembly 語音辨識，適合做瀏覽器端離線輸入實驗 — https://chuanqisun.github.io/warp-stt/
- view-transitions-mock 1.3.0：跟上 View Transitions Level 2 的非視覺 polyfill，可以測 fallback 邏輯 — https://github.com/GoogleChromeLabs/view-transitions-mock/releases/tag/v1.3.0
- 21ar/open-ui：收集真實 UI 互動與動態模式的資料集，可以測試它對前端產出的影響 — https://github.com/21ar/open-ui
- view-transitions-mock 1.2.0 新增 Element-Scoped View Transitions 的非視覺 polyfill，可以測試 fallback 邏輯 — https://github.com/GoogleChromeLabs/view-transitions-mock/releases/tag/1.2.0
- kalil0321/reverse-api-engineer：把網站反向工程成有型別的 API client，搭配 coding agent 使用 — https://github.com/kalil0321/reverse-api-engineer
- ui-ux-pro-max-skill：給 AI 的 UI/UX 設計知識 skill，可以實測對前端產出的影響 — https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
- antirez/ds4：專攻 DeepSeek V4 Flash 的本機推論引擎，含磁碟 KV cache 與 Claude Code 串接方式 — https://github.com/antirez/ds4
- ag-ui-protocol/ag-ui：把 agent 接進前端應用的 Agent-User Interaction Protocol — https://github.com/ag-ui-protocol/ag-ui
- What's new in WebGPU (Chrome 157-160) — https://developer.chrome.com/blog/new-in-webgpu-157-160?hl=en
- Shopify 在規模化上線 WebMCP 的經驗（origin trial） — https://developer.chrome.com/blog/ai-shopify-webmcp-origin-trial?hl=en
- HeyGen hyperframes：用 HTML 寫影片並交給 Claude Code 或 Codex 剪輯 — https://github.com/heygen-com/hyperframes
- CSS Wrapped 2026 年度回顧 — https://developer.chrome.com/blog/css-wrapped-2026?hl=en
- llmfit：一行指令檢查硬體能跑哪些模型，可以拿來和本機 LLM 工作流對照 — https://github.com/AlexsJones/llmfit
- WebKit 的 spatial CSS developer preview，值得另寫一篇前端實驗 — https://webkit.org/blog/18621/introducing-spatial-css-a-developer-preview/
- Chrome 的 HTML-in-Canvas API 迭代更新 — https://developer.chrome.com/blog/html-in-canvas-ot-changes?hl=en
## Done

<!-- - YYYY-MM-DD [title](/blog/slug/) — source URL -->

- 2026-12-31 [Impeccable：給 coding agent 一套設計指令，再加一個不靠 LLM 的 slop 偵測器](/blog/2026-12-31-impeccable-design-skill-slop-detector/) — https://github.com/pbakaus/impeccable
- 2026-12-28 [Blood Browser：26 MB、沒有 Chromium 的 headless browser，值得拿來跑爬蟲與 agent 嗎](/blog/2026-12-28-blood-browser-chromium-free-headless/) — https://github.com/context-dot-dev/blood-browser
- 2026-12-24 [NVIDIA NOCA：把 computer-use agent 的權限邊界放在模型外面](/blog/2026-12-24-nvidia-noca-computer-use-agent-external-controls/) — https://github.com/NVIDIA/NOCA
- 2026-12-21 [Safari 27.3 的 Threaded Animations：動畫加速範圍變大，程式碼不用改](/blog/2026-12-21-safari-27-3-threaded-animations/) — https://webkit.org/blog/18684/threaded-animations-in-safari-27-3/
- 2026-12-17 [Chrome DevTools 的 agent context comments：在瀏覽器裡直接對 coding agent 下指令](/blog/2026-12-17-devtools-agent-context-comments/) — https://developer.chrome.com/blog/devtools-agents-context-comments
- 2026-12-14 [context-mode：把工具輸出擋在 coding agent 的 context 之外](/blog/2026-12-14-context-mode-agent-context-sandbox/) — https://github.com/mksglu/context-mode
