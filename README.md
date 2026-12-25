<!-- I have nothing but my burger and I want nothing more -->
<div align="center">

<h1><picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/banner-light.svg">
  <img src="docs/banner-dark.svg" width="100%" alt="GulaTools: developer tools, right in your browser">
</picture></h1>

A collection of developer tools that run entirely in the browser.<br>
Nothing you paste, type, or upload is sent to a server.

[![CI](https://img.shields.io/github/actions/workflow/status/Yunnie-pin/gulatools/ci.yml?branch=main&label=CI&style=flat-square&labelColor=17342a)](https://github.com/Yunnie-pin/gulatools/actions/workflows/ci.yml)
[![Security](https://img.shields.io/github/actions/workflow/status/Yunnie-pin/gulatools/security.yml?branch=main&label=Security&style=flat-square&labelColor=17342a)](https://github.com/Yunnie-pin/gulatools/actions/workflows/security.yml)
[![Deploy](https://img.shields.io/github/actions/workflow/status/Yunnie-pin/gulatools/deploy.yml?branch=main&label=Deploy&style=flat-square&labelColor=17342a)](https://github.com/Yunnie-pin/gulatools/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-47cd89?style=flat-square&labelColor=17342a)](LICENSE)

**[Open GulaTools](https://devtools.gulagulali.tech/en/)** · [Tools](#tools) · [Getting started](#getting-started) · [Docker](#docker) · [Adding a tool](#adding-a-tool)

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/home-light.webp">
  <img src="docs/home-dark.webp" width="100%" alt="GulaTools home page with tool categories shown as glass folders">
</picture>

</div>

## Features

- **54 tools** for formatting, conversion, encoding, cryptography, generation, and text processing
- **Installable and offline**: works as a PWA without a connection
- **Command palette**: press `Ctrl+K` / `Cmd+K` to jump between tools
- **Favorites and recent tools**, stored in the browser
- **Shareable links**: tool input is compressed into the URL fragment, which browsers never send to the server
- **Three languages**: English, Bahasa Indonesia, and Japanese
- **Light and dark glass themes** with selectable character backgrounds; the rotating orbits pause when the system asks for reduced motion

<table>
<tr>
<td width="50%"><picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/json-formatter-light.webp">
  <img src="docs/json-formatter-dark.webp" width="100%" alt="JSON Formatter with sample input and formatted output">
</picture></td>
<td width="50%"><picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/jwt-light.webp">
  <img src="docs/jwt-dark.webp" width="100%" alt="JWT decoder showing the header, payload, and a valid signature">
</picture></td>
</tr>
<tr>
<td align="center"><sub><b>JSON Formatter</b>: format, minify, and validate</sub></td>
<td align="center"><sub><b>JWT</b>: decode, verify, and sign</sub></td>
</tr>
</table>

## Private by design

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/privacy-light.svg">
  <img src="docs/privacy-dark.svg" width="100%" alt="Input is processed in the browser tab and the result stays on your device; no server receives it">
</picture>

- Hashing, encryption, key generation, and parsing all happen locally.
- No network requests leave the origin, and external images in Markdown are blocked.
- The Docker image ships a strict Content Security Policy.

## Tools

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/categories-light.svg">
  <img src="docs/categories-dark.svg" width="100%" alt="Six categories: Formatter 7 tools, Converter 13, Encoder 8, Crypto 9, Generator 6, Text 11">
</picture>

Expand a category to see its tools. Each name opens the live tool.

<details>
<summary><b>Formatter</b> · 7 tools</summary>

| Tool                                                                     | Description                                                                              |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| [JSON Formatter](https://devtools.gulagulali.tech/en/json-formatter)     | Format, minify, and validate JSON                                                        |
| [Code Formatter](https://devtools.gulagulali.tech/en/code-formatter)     | Format JavaScript, TypeScript, CSS, HTML, Markdown, GraphQL, YAML, and XML with Prettier |
| [JS & CSS Minifier](https://devtools.gulagulali.tech/en/minifier)        | Minify JavaScript with Terser and CSS with CSSO, with size savings                       |
| [SQL Formatter](https://devtools.gulagulali.tech/en/sql-formatter)       | Format SQL for PostgreSQL, MySQL, SQLite, SQL Server, and more                           |
| [Markdown Preview](https://devtools.gulagulali.tech/en/markdown)         | Live GitHub Flavored Markdown preview with sanitized HTML output                         |
| [SVG Optimizer](https://devtools.gulagulali.tech/en/svg-optimizer)       | Shrink SVGs with SVGO, with precision control and a preview                              |
| [JSON Schema Validator](https://devtools.gulagulali.tech/en/json-schema) | Validate JSON against draft-07, 2019-09, or 2020-12 schemas and list every error         |

</details>

<details>
<summary><b>Converter</b> · 13 tools</summary>

| Tool                                                                       | Description                                                                                          |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| [Data Converter](https://devtools.gulagulali.tech/en/data-converter)       | Convert between JSON, YAML, TOML, XML, and CSV                                                       |
| [JSON to TypeScript](https://devtools.gulagulali.tech/en/json-to-ts)       | Generate TypeScript interfaces or Zod schemas from sample JSON                                       |
| [cURL Converter](https://devtools.gulagulali.tech/en/curl)                 | Convert curl commands to JavaScript fetch, Python requests, or Go net/http                           |
| [Docker run → Compose](https://devtools.gulagulali.tech/en/docker-compose) | Turn docker run commands into a compose.yaml, reporting flags it cannot convert                      |
| [JSONPath](https://devtools.gulagulali.tech/en/jsonpath)                   | Query JSON with JSONPath expressions                                                                 |
| [Timestamp](https://devtools.gulagulali.tech/en/timestamp)                 | Convert Unix timestamps to dates and back, compare time zones, and measure the gap between two dates |
| [Number Base](https://devtools.gulagulali.tech/en/number-base)             | Convert between binary, octal, decimal, and hex with BigInt precision and two's complement           |
| [Chmod Calculator](https://devtools.gulagulali.tech/en/chmod)              | Unix permissions in octal and symbolic form, including setuid, setgid, and sticky                    |
| [Subnet Calculator](https://devtools.gulagulali.tech/en/cidr)              | IPv4 and IPv6 network, range, and host count from CIDR or a netmask, with IPv6 type and reverse DNS  |
| [Cron Parser](https://devtools.gulagulali.tech/en/cron)                    | Explain cron expressions in plain language and list the next runs                                    |
| [Color Converter](https://devtools.gulagulali.tech/en/color)               | Convert between HEX, RGB, HSL, and OKLCH, with a WCAG contrast check                                 |
| [Contrast Checker](https://devtools.gulagulali.tech/en/contrast)           | WCAG AA/AAA contrast between any text and background color, with a preview                           |
| [Image Compressor](https://devtools.gulagulali.tech/en/image-tools)        | Resize, compress, and convert images to WebP, JPEG, or PNG                                           |

</details>

<details>
<summary><b>Encoder</b> · 8 tools</summary>

| Tool                                                               | Description                                                                                   |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| [Base64](https://devtools.gulagulali.tech/en/base64)               | Encode and decode Base64 (including URL-safe), Base32, Base58, and Hex                        |
| [Gzip / Deflate](https://devtools.gulagulali.tech/en/gzip)         | Compress text to Base64 with gzip, zlib, or raw deflate, and decompress with format detection |
| [URL Encoder](https://devtools.gulagulali.tech/en/url-encoder)     | Percent-encode and decode URLs and query strings                                              |
| [URL Parser](https://devtools.gulagulali.tech/en/url-parser)       | Split a URL into decoded parts and edit its query params as a table                           |
| [HTML Entity](https://devtools.gulagulali.tech/en/html-entity)     | Escape HTML special characters and decode named or numeric entities                           |
| [Text Escape](https://devtools.gulagulali.tech/en/text-escape)     | Escape text for JSON strings, regex patterns, shell arguments, or SQL literals                |
| [Image & Base64](https://devtools.gulagulali.tech/en/image-base64) | Convert images to data URIs, or preview Base64 as an image                                    |
| [QR Code](https://devtools.gulagulali.tech/en/qr)                  | Create QR codes (PNG/SVG) or read one from an image                                           |

</details>

<details>
<summary><b>Crypto</b> · 9 tools</summary>

| Tool                                                          | Description                                                                                |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| [JWT](https://devtools.gulagulali.tech/en/jwt)                | Decode, verify, and sign JWTs with HMAC, RSA, ECDSA, or EdDSA                              |
| [Bcrypt](https://devtools.gulagulali.tech/en/bcrypt)          | Create bcrypt hashes and check passwords against them                                      |
| [Argon2 & scrypt](https://devtools.gulagulali.tech/en/argon2) | Hash passwords with Argon2id/i/d or scrypt, and verify Argon2 hashes                       |
| [Hash Generator](https://devtools.gulagulali.tech/en/hash)    | MD5, SHA-1, SHA-256, SHA-384, and SHA-512 of text or files                                 |
| [HMAC Generator](https://devtools.gulagulali.tech/en/hmac)    | HMAC with SHA-1, SHA-256, SHA-384, or SHA-512                                              |
| [AES Encrypt](https://devtools.gulagulali.tech/en/aes)        | AES-256-GCM encryption with a PBKDF2-derived key                                           |
| [Key Generator](https://devtools.gulagulali.tech/en/keygen)   | RSA, ECDSA, or Ed25519 key pairs in PEM and JWK, and PEM ↔ JWK conversion with thumbprints |
| [X.509 Decoder](https://devtools.gulagulali.tech/en/x509)     | Inspect PEM/DER certificates and chains: subject, validity, SAN, key usage, fingerprints   |
| [TOTP / 2FA](https://devtools.gulagulali.tech/en/totp)        | RFC 6238 one-time codes from a Base32 secret or otpauth:// URI, with a QR code             |

</details>

<details>
<summary><b>Generator</b> · 6 tools</summary>

| Tool                                                                   | Description                                                                              |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| [Password Generator](https://devtools.gulagulali.tech/en/password)     | Strong random passwords with an entropy estimate                                         |
| [UUID / ULID](https://devtools.gulagulali.tech/en/uuid)                | Bulk UUID v4, UUID v7, or ULID                                                           |
| [Lorem Ipsum](https://devtools.gulagulali.tech/en/lorem)               | Placeholder text by paragraphs, sentences, or words                                      |
| [CSS Generator](https://devtools.gulagulali.tech/en/css-generator)     | Gradients, layered box-shadows, and glassmorphism with a live preview                    |
| [Basic Auth Generator](https://devtools.gulagulali.tech/en/basic-auth) | Authorization: Basic header, Base64 token, and curl example from a username and password |
| [Wi-Fi QR Code](https://devtools.gulagulali.tech/en/wifi-qr)           | QR code (PNG/SVG) that joins a Wi-Fi network when scanned with a phone camera            |

</details>

<details>
<summary><b>Text</b> · 11 tools</summary>

| Tool                                                                  | Description                                                                                                      |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| [Regex Tester](https://devtools.gulagulali.tech/en/regex)             | Test JavaScript regular expressions with live matches and replacements                                           |
| [Text Diff](https://devtools.gulagulali.tech/en/diff)                 | Compare two texts and copy the result as a unified patch                                                         |
| [JSON Diff](https://devtools.gulagulali.tech/en/json-diff)            | Structural JSON comparison with paths, ignoring key order and formatting                                         |
| [Case Converter](https://devtools.gulagulali.tech/en/case-converter)  | camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, and more                                           |
| [Slug Generator](https://devtools.gulagulali.tech/en/slug)            | Turn titles into URL slugs, transliterating accented letters                                                     |
| [Text Stats](https://devtools.gulagulali.tech/en/text-stats)          | Count characters, words, lines, and bytes, and find hidden characters such as zero-width spaces or bidi controls |
| [Sort & Dedupe Lines](https://devtools.gulagulali.tech/en/sort-lines) | Natural sort, remove duplicates, reverse, or shuffle lines                                                       |
| [SemVer Checker](https://devtools.gulagulali.tech/en/semver)          | Check which versions satisfy an npm-style semver range                                                           |
| [Glob Tester](https://devtools.gulagulali.tech/en/glob)               | Test glob patterns with ! exclusions against a list of paths                                                     |
| [User-Agent Parser](https://devtools.gulagulali.tech/en/user-agent)   | Browser, engine, OS, device type, and CPU from a User-Agent string                                               |
| [Device Information](https://devtools.gulagulali.tech/en/device-info) | Screen, viewport, pixel ratio, CPU, RAM, GPU, browser, OS, languages, and time zone of this device               |

</details>

## Tech stack

- React 19, React Router, TypeScript
- Vite with `vite-plugin-pwa`
- Tailwind CSS 4
- CodeMirror for code inputs
- Web Workers (via Comlink) for slow operations such as bcrypt and Argon2
- marked and DOMPurify for Markdown, Ajv for JSON Schema, SVGO for SVG optimization; heavy libraries load only on the page that uses them
- Biome for linting and formatting
- Vitest for unit tests, Playwright with axe-core for end-to-end and accessibility tests
- Prerendered pages with per-tool titles, descriptions, canonical URLs, and a sitemap

## Getting started

Requires Node.js 24 or newer.

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:5173.

## Scripts

| Command             | Description                                             |
| ------------------- | ------------------------------------------------------- |
| `npm run dev`       | Start the development server                            |
| `npm run build`     | Type-check, build, and prerender all pages into `dist/` |
| `npm run preview`   | Serve the production build locally                      |
| `npm run lint`      | Check code with Biome                                   |
| `npm run format`    | Fix lint and formatting issues with Biome               |
| `npm run typecheck` | Run the TypeScript compiler without emitting            |
| `npm test`          | Run unit tests with Vitest                              |
| `npm run e2e`       | Run end-to-end tests with Playwright                    |

Before running end-to-end tests for the first time, install the browser:

```bash
npx playwright install chromium
```

## Adding a tool

1. Create a folder under `src/tools/` following the layout above.
2. Export a `Tool` object from its `index.ts`. The `id` becomes the URL path, for example `/my-tool`.
3. Add it to the `tools` array in `src/tools/registry.ts`.

The route, sidebar entry, command palette entry, prerendered page, and sitemap entry are all generated from the registry.

<details>
<summary><b>Project structure</b></summary>

```
src/
  app/         Layout, routing pages, sidebar, command palette
  components/  Shared UI components
  i18n/        Locale handling and interface strings
  lib/         Shared utilities (storage, sharing, theme, formatting)
  tools/       One folder per tool
    registry.ts  List of all tools
scripts/
  prerender.ts Generates static HTML, robots.txt, and sitemap.xml after the build
e2e/           Playwright tests
```

Each tool folder usually contains:

- `index.ts`: metadata (id, name, localized description, category, keywords, icon) and a lazily loaded component
- `Tool.tsx`: the user interface
- `logic.ts` and `logic.test.ts`: pure logic and its unit tests
- `messages.ts`: localized strings specific to the tool

</details>

## Docker

The `Dockerfile` builds the site with Node and serves `dist/` from an unprivileged nginx image. `docker/nginx.conf` serves the prerendered pages, falls back to the app for unknown paths, caches hashed assets for a year, gzips text assets, and sends security headers (CSP, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and more).

```bash
docker compose up -d --build                                            # http://localhost:8080
PORT=3000 docker compose up -d --build                                  # different port
SITE_URL=https://example.com docker compose up -d --build               # canonical URLs and sitemap
docker compose down
```

`compose.yaml` runs the container with a read-only filesystem, all Linux capabilities dropped, `no-new-privileges`, and a health check.

## Deployment

The site is deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`. The workflow:

1. Builds with `SITE_URL` set, which enables canonical URLs and `sitemap.xml` in the prerender step.
2. Copies `index.html` to `404.html` so unknown paths fall back to the app.
3. Publishes `dist/` to GitHub Pages.

The custom domain is set in `public/CNAME`. DNS is managed in Cloudflare with a `CNAME` record pointing `devtools` to `<github-username>.github.io`.

To build for a different domain:

```bash
SITE_URL=https://example.com npm run build
```

## Security and dependencies

- `.github/workflows/security.yml` runs on every push to `main`, on pull requests, and weekly:
  - `npm audit` fails on vulnerabilities of moderate severity or higher, and `npm audit signatures` verifies package provenance
  - CodeQL scans the code with the `security-extended` query suite; findings appear under the repository's Security tab
  - Dependency review blocks pull requests that add vulnerable dependencies
- Dependabot (`.github/dependabot.yml`) opens weekly update pull requests for npm packages, GitHub Actions, and Docker base images. A 14-day cooldown means a version is only proposed after it has been public for two weeks, which lowers the risk of pulling in a compromised release. Minor and patch npm updates are grouped into one pull request for runtime and one for development dependencies.

## License

[MIT](LICENSE)
