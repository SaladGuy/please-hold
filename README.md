# Please Hold · $PLSHOLD

[Please Hold](https://saladguy.github.io/please-hold/) is a Solana meme project for anyone who’s been told their call is important.

## Solana mint under review

The previously published address was incorrect. Please disregard the old address and its token links. A matching name, ticker, artwork or website does not establish who created a token.

## Time Receipts

Enter a wait or start the timer. Save a 1200 × 1500 PNG Time Receipt and copy a caption, or use the share sheet on supported devices. The hourly rate is optional and appears on the receipt if supplied. All calculations, graphics and hold music run locally. Reloading resets the timer.

- [X](https://x.com/ChefMissclick)
- [Telegram](https://t.me/ChefMissclick)

This website never needs a wallet or a signature. Time Receipts are for fun and have no cash value. Meme coins can lose all their value.

## Maintaining the site

The website uses static HTML, CSS and JavaScript with no build system or API credentials. GitHub Pages serves the root of the main branch over HTTPS. Keep the public path at `/please-hold/` for the canonical link, link previews, sitemap and error page.

The styles and scripts have integrity checks. After editing an asset, refresh its integrity value in the HTML, keeping the `sha384-` prefix. Use the first ten hex characters of the digest for the `?v=` cache key. The stylesheet is referenced in both HTML pages. Preserve LF line endings.

```sh
openssl dgst -sha384 -binary style.css | openssl base64 -A
openssl dgst -sha384 style.css
```

DM Sans and DM Mono are bundled under the [DM Sans license](sans-license.txt) and [DM Mono license](mono-license.txt).
