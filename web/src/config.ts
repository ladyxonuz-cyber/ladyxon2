// Tek kur sabiti: 1 USD = 11 850 UZS
export const USD_RATE = 11850;
export const LINKS = {telegram:'https://t.me/', instagram:'https://instagram.com/', facebook:'https://facebook.com/'};
// Yer tutucu görsel üretir. Gerçek foto gelince products.ts içindeki img() yerine dosya yolu yazın.
export const img = (label:string, hue=0) => 'data:image/svg+xml;utf8,'+encodeURIComponent(
`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800"><rect width="600" height="800" fill="hsl(${hue},45%,88%)"/><text x="300" y="400" text-anchor="middle" font-family="Inter" font-size="28" fill="#A80B0B">${label}</text></svg>`);
