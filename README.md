# Quantum Incident · $QINC

Responsive Solana memecoin landing/dashboard inspired by the supplied PC and mobile mockups. All seven modules are implemented in English. The Q-001 story is fictional and independent of AI laboratories.

## Local setup (Windows / macOS / Linux)

Install Node.js 20+ and open a terminal in this folder.

```sh
npm ci
npm start
```

Open http://localhost:3000. `npm test` runs the automated unit tests. No external package dependencies are required.

## Token settings

Edit `public/config.js` after the token is minted:

```js
window.QINC_CONFIG = Object.freeze({
  tokenMint: '', // Full Solana mint address (public)
  pumpfunUrl: '', // Optional https://pump.fun/coin/... override
  twitterUrl: '', // Optional X profile URL
  holdersApi: '', // Optional HTTPS endpoint returning {"holders": 123}
  refreshMs: 60000,
});
```

The mint is validated as a 32-byte Base58 public key (not verified on-chain by that check). The token's purchase link is generated from the mint unless a supported Pump.fun link is provided. Full CA wraps if necessary; copy is available in secure contexts. Do not put API secrets or wallet private keys in this file. The website does not submit transactions, handle custody, ask for a seed phrase or implement staking. Phantom connection shows the public address; disconnect is available. Use HTTPS in production.

## Market data

DexScreener's public token endpoint is polled once per minute by default. The highest-liquidity matching Solana pair with the configured mint as base is selected. Price, market cap, liquidity and 24h pair volume reflect the provider response; missing values are not fabricated. Chart ranges show locally collected price samples only, not complete historical candles. Holders require a separately configured HTTPS API that permits browser access. Community milestones indicate threshold attainment based on that source; future story content is not automatically published. Market and wallet integrations require live verification after the token is minted and deployed. The network image is fictional, not live telemetry.

## Render deployment

Upload this directory to a GitHub repository, then create a Render Web Service or import `render.yaml` as a Blueprint. The configuration selects a free plan; availability and pricing are subject to Render. Build command: `npm ci`. Start command: `npm start`. The server uses Render's `PORT` environment variable automatically. No environment variables are mandatory.

## Visual assets

The active dashboard does not use cropped mockups, image atlases or resource sheets. The design-reference directory is for reference only.

Seven new independent procedural 3D renders are stored in `public/img/3d/`: breach, signal and five dossier illustrations. Each is a native 3840×2160 PNG with a transparent background. They are mesh-based, stylized rather than photorealistic. The dossier art is displayed directly using HTML images, not a thumbnail inserted into a CSS paper imitation. The existing hero agent, laboratory, pattern, profile, network and vault illustrations are retained at their original resolution, with their original backgrounds; they still require a separate premium transparent artwork pass. The original logo SVG is retained. No claim of completing all 4K artwork is made.

The reproducible renderer is in `tools/render-assets.cjs`. Run `node tools/render-assets.cjs` to regenerate the seven files. No dependencies are required. The responsive mobile view keeps the existing layout for legibility.

## Validation

Six Node unit tests cover mint validation, trusted URLs, correct pair selection, missing values, chart geometry and terminal commands. The local server returned HTTP 200. Browser navigation was blocked by the testing environment, so Chromium UI tests used the same HTML/CSS/JS with assets inlined for testing. Verified 320, 390, 1024 and 1440 px widths, no horizontal overflow, asset loading, terminal, dossier modal, Phantom fallback dialog, pending purchase state, and mobile menu. Live Phantom extension and external market APIs have not been tested with the final token mint.
