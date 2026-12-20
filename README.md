# Please Hold · $PLSHOLD

[Please Hold](https://saladguy.github.io/please-hold/) is live on Solana. It’s a meme coin for anyone who’s been told their call is important.

## Launch

**Correction.** The previous address was incorrect. Check the full mint below and the [creator on Solscan](https://solscan.io/account/9FggwLrk6zqMLytzLEYbSu4hFppoYH4GrmWaqpQmYrn5) against the original transaction.

[$PLSHOLD launched on Pump.fun](https://pump.fun/coin/9CrH2ctVkiUEJWkNBTLSi7p3EoAF8Mc4Xp2Rn3tqpump) on 20 December 2026 at 15:28:05 UTC. The [creation transaction](https://solscan.io/tx/66gQ7GWLZaLHSGrRpTRYqDcb3j9p2yxZ4KHNhtFUb8qhP2ce3jutoiLmAZQqpwXc4Nh6fRtesAAKwdJgFkhu5d6s) minted 1,000,000,000 tokens with six decimals.

**Solana mint**

```text
9CrH2ctVkiUEJWkNBTLSi7p3EoAF8Mc4Xp2Rn3tqpump
```

[Solscan](https://solscan.io/token/9CrH2ctVkiUEJWkNBTLSi7p3EoAF8Mc4Xp2Rn3tqpump) · [Pump.fun launch curve on DEX Screener](https://dexscreener.com/solana/ARDGnzgsbxeoiVTZHiG6AmhBdMdrj1LS48sGgTPdkWg7) · [GMGN](https://gmgn.ai/sol/token/9CrH2ctVkiUEJWkNBTLSi7p3EoAF8Mc4Xp2Rn3tqpump)

The public creator `9FggwLrk6zqMLytzLEYbSu4hFppoYH4GrmWaqpQmYrn5` signed the creation transaction. A name, ticker or logo can be copied.

## Time Receipts

Enter a wait or start the timer. Save a 1200 × 1500 PNG Time Receipt and copy a caption, or use the share sheet on supported devices. The hourly rate is optional and appears on the receipt if supplied. All calculations, graphics and hold music run locally. Reloading resets the timer.

- [X](https://x.com/ChefMissclick)
- [Telegram](https://t.me/ChefMissclick)

This website never needs a wallet or a signature. Time Receipts are for fun and have no cash value. Meme coins can lose all their value.

## Maintaining the site

The website uses static HTML, CSS and JavaScript with no build system or API credentials. GitHub Pages serves the root of the main branch over HTTPS. Keep the public path at `/please-hold/` for the canonical link, link previews, sitemap and error page.

The full mint is visible without JavaScript. The copy button appears only when the static `data-mint` matches the address shown in `#address` and decodes to 32 bytes. Check the mint, creator and creation transaction together before changing any links. The DEX Screener link identifies the original bonding curve. If migration occurs, verify the new pool against the mint and label it separately.

The styles and scripts have integrity checks. After editing an asset, refresh its integrity value in the HTML, keeping the `sha384-` prefix. Use the first ten hex characters of the digest for the `?v=` cache key. The stylesheet is referenced in both HTML pages. Preserve LF line endings.

```sh
openssl dgst -sha384 -binary style.css | openssl base64 -A
openssl dgst -sha384 style.css
```

DM Sans and DM Mono are bundled under the [DM Sans license](sans-license.txt) and [DM Mono license](mono-license.txt).
