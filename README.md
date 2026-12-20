# Please Hold · $PLSHOLD

[Please Hold](https://saladguy.github.io/please-hold/) is a Solana meme project for anyone who’s been told their call is important.

Enter a wait or start the timer. Save a 1200 × 1500 PNG Time Receipt and copy a caption, or use the share sheet on supported devices. The hourly rate is optional and appears on the receipt if supplied. All calculations, graphics and hold music run locally. Reloading resets the timer.

- [X](https://x.com/ChefMissclick)
- [Telegram](https://t.me/ChefMissclick)
- [Pump.fun homepage](https://pump.fun/)

A name, ticker or logo alone cannot identify a token. Check the full mint against the launch announcement. This website never needs a wallet or a signature. Time Receipts are for fun and have no cash value. Meme coins can lose all their value.

## Maintaining the site

The website uses static HTML, CSS and JavaScript with no build system or API credentials. GitHub Pages serves the root of the main branch over HTTPS. Keep the public path at `/please-hold/` for the canonical link, link previews, sitemap and error page.

Leave `data-mint` empty until the project owner confirms the exact public Solana mint and verifies it on-chain. The copy button stays disabled while pending. The client only checks the format. After confirmation, set that attribute in `index.html`, update the launchpad link and its label, and check the full copied text against the verified address.

The styles and scripts have integrity checks. After editing a file, run the following command with its filename and replace the corresponding integrity value in the HTML, keeping the `sha384-` prefix. The stylesheet is referenced in both HTML pages. Preserve LF line endings.

```sh
openssl dgst -sha384 -binary style.css | openssl base64 -A
```

DM Sans and DM Mono are bundled under the [DM Sans license](sans-license.txt) and [DM Mono license](mono-license.txt).
