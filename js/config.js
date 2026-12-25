// The public site key turns the assistant on. Get one with: npx @tensorpass/aiconnect site-key YOUR_DOMAIN
// It is public by design. Never put a provider API key in this file.
globalThis.WASL_CONFIG = {
  siteKey: '',
  sdkPath: '../vendor/aiconnect.js',
};
