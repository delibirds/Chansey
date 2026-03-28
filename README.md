# Chansey — Multi-File React App

## Project Structure

```
chansey-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AuctionDetail.jsx    — Card detail page with egg grid + purchase panel
│   │   ├── AuctionGrid.jsx      — 99-egg SVG grid with selection
│   │   ├── CardTile.jsx         — Card preview tile for the home grid
│   │   ├── CountdownBadge.jsx   — Live countdown timer badge
│   │   ├── CreateAuction.jsx    — 3-step auction creation form
│   │   ├── HeroBanner.jsx       — Hero section with CTA buttons
│   │   ├── HeroCanvas.jsx       — Animated 99-egg elimination canvas
│   │   ├── MyAuctions.jsx       — "My Eggs" view (participated auctions)
│   │   ├── MyWallet.jsx         — Wallet NFT cards view
│   │   ├── ProgressBar.jsx      — Animated progress bar with flash
│   │   ├── WalletButton.jsx     — Connect/disconnect wallet button
│   │   └── WinnerDraw.jsx       — Full-screen winner draw animation
│   ├── data/
│   │   ├── images.js            — Base64 encoded card images
│   │   └── mockData.js          — Mock auction cards + filter options
│   ├── styles/
│   │   └── main.css             — All styles
│   ├── utils/
│   │   └── helpers.js           — formatTime, formatETH, spotPrice, etc.
│   ├── App.jsx                  — Main app with routing + state
│   └── index.js                 — React entry point
└── package.json
```

## Setup

```bash
cd chansey-app
npm install
npm start
```

Opens at http://localhost:3000

## Notes

- The single-file `pokemon-nft-auction.jsx` artifact still works in Claude's preview
- This multi-file version is the same code, split into proper modules
- To add real wallet integration, install `@solana/wallet-adapter-react`
  and replace the mock wallet state in App.jsx
