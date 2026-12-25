# Wasl | وصل

An Arabic and English help desk for people who use TensorPass, AI Wallet and sites built with AI Connect.

Independent project by [Imadel20](https://github.com/Imadel20), not affiliated with TensorPass.

![The Arabic home page of Wasl](assets/screenshot.png)

## Why

A visitor who meets `site_daily_limit` or an approval window that never opens needs one clear answer, in their own language. Wasl gives that answer in Arabic and English, without an account.

## What it does

| Tool | What the visitor gets |
| --- | --- |
| Guides | 16 short guides in steps, each linked to its official source and with a link of its own to share |
| Search | Arabic search that accepts text with or without hamza, diacritics or the article |
| Fix it step by step | Two questions lead to the right guide |
| Understand an error | A pasted message or code, in Arabic or English, explained with its fix. All 35 failure codes of AI Connect 0.1.27 are covered |
| Contact support | A structured message in English, blocked while it seems to hold a key or a password. Nothing is sent automatically |
| Assistant | Answers from the guides, free at first and then on the visitor's own AI account, through AI Connect |

It also has a dark theme, keyboard access and a phone layout.

## How it uses AI Connect

`js/assistant.js` holds the whole integration:

- `AiConnect` with every connection state, including TensorPass's free answers and the web account sign-in for visitors without the wallet
- `runConversation` with a streamed answer, a Stop button and the last messages as context
- `failureCodeOf`, so a failed answer shows its cause and its fix instead of a generic error

## Try it

Live: https://imadel20.github.io/wasl/

Open `index.html`. Everything except the assistant works without a server or an installation.

To run the assistant on your machine:

1. Run `npm install`, then `npm run build`.
2. Run `npm start` and open http://localhost:8080.

`js/config.js` holds the public site key of imadel20.github.io, which also works on localhost. For another domain, get a key with `npx @tensorpass/aiconnect site-key YOUR_DOMAIN`. Never put a provider API key in that file.

## Publish

The workflow in `.github/workflows/pages.yml` tests, builds and publishes the site. In the repository settings, set Pages to deploy from GitHub Actions.

## Tests

`npm test` checks that every text exists in both languages, that no link inside the content is broken, the Arabic search, the error finder, the secret check, and that every failure code of the installed SDK is covered. It does not test a real sign-in or the answers of a model.

## AI assistance

Built with AI assistance. Claude Opus 5.6 wrote the code, the tests and the text of version 2.

Facts were checked on 25 December 2026 against [help](https://tensorpass.app/help), [download](https://tensorpass.app/download), [security](https://tensorpass.app/docs/security) and the [wallet protocol](https://tensorpass.app/docs/protocol/wallet-provider).
