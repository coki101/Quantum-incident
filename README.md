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

## Visual assets (v2)

All ten website illustrations are independent newly generated transparent RGBA assets, converted to WebP with a 3840-pixel long edge. The source art is 1086×1448, 1672×941 or 1254×1254; the published files are upscaled, not native 4K renders. Aspect ratios are preserved. No source-image crops, atlas slices, or CSS cover scaling are used. The dossier buttons reuse relevant independent illustrations and retain their lock states. The mockups in design-reference are not served as website graphics.

## Validation

Six Node unit tests cover mint validation, trusted URLs, correct pair selection, missing values, chart geometry and terminal commands. The local server returned HTTP 200. Browser navigation was blocked by the testing environment, so Chromium UI tests used the same HTML/CSS/JS with assets inlined for testing. Verified 320, 390, 1024 and 1440 px widths, no horizontal overflow, asset loading, terminal, dossier modal, Phantom fallback dialog, pending purchase state, and mobile menu. Live Phantom extension and external market APIs have not been tested with the final token mint.
