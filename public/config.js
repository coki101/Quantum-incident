// Edit these PUBLIC settings after the token is launched. Never add private keys.
window.QINC_CONFIG = Object.freeze({
  tokenMint: '',
  pumpfunUrl: '', // Optional explicit https://pump.fun/coin/... URL
  twitterUrl: '', // Optional https://x.com/... URL
  // Optional verified API returning JSON { holders: number }. Leave blank otherwise.
  holdersApi: '',
  refreshMs: 60000,
});
