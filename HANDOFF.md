# Project handoff — 2026-11-27

## User intent
Continue developing this standalone NFT landing page. A separate choose-your-trip train project exists on the original computer; never change that project as part of this work.

## Current design
Brand: AKATSUKI (dawn). Character: Rei / 零 (zero), the last crimson ronin. Machines erased the world's names; Rei kept his own and carries the promise of a returning dawn. Fictional NFT art concept, no live mint or wallet integration.

Three sections: cinematic hero, light rounded story panel with character portrait and four features, dark Genesis cards. Reference direction: large red/white typography, black cinematic samurai background, rounded ivory story section and dark bordered statistics cards.

## Files
- src/main.tsx imports src/Nft.tsx (active page).
- src/Nft.tsx contains the three sections and mouse-controlled video seeking, sensitivity 0.8.
- src/index.css contains NFT layout and mobile styles alongside legacy agency styles.
- src/App.tsx is the previous Mainframe agency page, currently unused.
- index.html loads Helvetica Now heading/body fonts from onlinewebfonts.
- public/assets contains the original 3-second MP4. It is included in this package.

## Important behavior
The hero video is paused and scrubs on horizontal mouse movement. Seek requests are queued to avoid flooding. Never place an opaque fallback above a successfully loaded video: that previously hid the video.

## Verification and remaining work
Latest npm run build passed. The latest NFT layout has not yet been visually reviewed across desktop/mobile in the browser. Mint supply and release date are intentionally TBA; no invented trading volume or owners. Original video includes a Kling watermark.

## Conversation continuity
This is a concise project handoff, not a full chat export. The chat itself remains associated with the user's ChatGPT/Codex account; availability in another client should be checked there. Open this folder on the next computer and ask the assistant to read this file before continuing.
