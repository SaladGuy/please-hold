# Please Hold · $PLSHOLD

[Please Hold](https://saladguy.github.io/please-hold/) is live on Solana. It’s a meme coin for anyone who’s been told their call is important.

## Launch

[$PLSHOLD launched on Pump.fun](https://pump.fun/coin/9pNnnpZvXMe7mLqgmbzQhbVYsE7FLxc3kgjoiLkvpump) on 20 December 2026 at 15:28:14 UTC. The [creation transaction](https://solscan.io/tx/2ywrYM9ErG3fLBTp4sdQeRp3AvsaSpZx751NY4uvpAEqBmkfcymhjnzHN4Sxsx5oyWcKjmPx5xMmGyAZfeWR3H88) minted 1,000,000,000 tokens with six decimals.

**Solana mint**

```text
9pNnnpZvXMe7mLqgmbzQhbVYsE7FLxc3kgjoiLkvpump
```

[Solscan](https://solscan.io/token/9pNnnpZvXMe7mLqgmbzQhbVYsE7FLxc3kgjoiLkvpump) · [Pump.fun launch curve on DEX Screener](https://dexscreener.com/solana/DRnRPN6aJU5AzzkL4RWpQUJrr2w2mWXGygU1D5XbVaQ1) · [GMGN](https://gmgn.ai/sol/token/9pNnnpZvXMe7mLqgmbzQhbVYsE7FLxc3kgjoiLkvpump)

Compare the entire mint before relying on any listing. Anyone can reuse a name, ticker or logo.

## Time Receipts

Enter a wait or start the timer. Save a 1200 × 1500 PNG Time Receipt and copy a caption, or use the share sheet on supported devices. The hourly rate is optional and appears on the receipt if supplied. All calculations, graphics and hold music run locally. Reloading resets the timer.

- [X](https://x.com/ChefMissclick)
- [Telegram](https://t.me/ChefMissclick)

This website never needs a wallet or a signature. Time Receipts are for fun and have no cash value. Meme coins can lose all their value.

## Maintaining the site

The website uses static HTML, CSS and JavaScript with no build system or API credentials. GitHub Pages serves the root of the main branch over HTTPS. Keep the public path at `/please-hold/` for the canonical link, link previews, sitemap and error page.

The full mint is visible without JavaScript. The copy button appears only when the static `data-mint` matches the address shown in `#address` and decodes to 32 bytes. Keep links pinned to this mint. The DEX Screener link identifies the original bonding curve. If migration occurs, verify the new pool against the mint and label it separately.

The styles and scripts have integrity checks. After editing an asset, refresh its integrity value in the HTML, keeping the `sha384-` prefix. Use the first ten hex characters of the digest for the `?v=` cache key. The stylesheet is referenced in both HTML pages. Preserve LF line endings.

```sh
openssl dgst -sha384 -binary style.css | openssl base64 -A
openssl dgst -sha384 style.css
```

DM Sans and DM Mono are bundled under the [DM Sans license](sans-license.txt) and [DM Mono license](mono-license.txt).
