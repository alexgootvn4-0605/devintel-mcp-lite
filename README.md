# DevIntel MCP Lite — Zero-Dependency Cloudflare Workers + Stdio MCP Server (TypeScript)

Minimal, zero-runtime-dependency Model Context Protocol (`2025-03-26`) server written in TypeScript that runs both as a **Cloudflare Worker (Streamable HTTP)** and as a **local `stdio` server** for Claude Desktop, Cursor, Windsurf, and Claude Code.

Exposes a live, zero-API-key cybersecurity intelligence tool backed by the official CISA Known Exploited Vulnerabilities (KEV) catalog.

## Tool Reference

### `search_cisa_kev`
Search live CISA Known Exploited Vulnerabilities (KEV) by CVE ID, vendor, product, or known ransomware campaign flag (sorted newest first).

| Parameter | Type | Description |
|---|---|---|
| `query` | `string` | Optional keyword, vendor, product, or CVE ID (e.g. `"fortinet"`, `"CVE-2024"`) |
| `ransomwareOnly` | `boolean` | If `true`, return only CVEs with `knownRansomwareCampaignUse === "Known"` |
| `limit` | `number` | Maximum items returned (default `15`, max `50`) |

## Installation & Quick Start

```bash
git clone https://github.com/alexgootvn4-0605/devintel-mcp-lite.git
cd devintel-mcp-lite
npm install
npm run build
```

Verify `stdio` JSON-RPC output locally:
```bash
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | node dist/src/stdio.js
```

Run a live CISA KEV query over `stdio`:
```bash
echo '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"search_cisa_kev","arguments":{"ransomwareOnly":true,"limit":3}}}' | node dist/src/stdio.js
```

## Client Configuration (Claude Desktop / Cursor / Windsurf)

Add to `claude_desktop_config.json`, `.cursor/mcp.json`, or Windsurf `mcp_config.json`:

```json
{
  "mcpServers": {
    "devintel-mcp-lite": {
      "command": "node",
      "args": ["/ABS/PATH/TO/devintel-mcp-lite/dist/src/stdio.js"]
    }
  }
}
```

### Cloudflare Workers (Streamable HTTP)

`src/worker.ts` exports a standard Fetch handler (`GET` health check + `POST` JSON-RPC 2.0 MCP handler) ready to deploy with Wrangler:
```bash
npx wrangler deploy dist/src/worker.js --name devintel-mcp-lite
```

## Browse & Inspect on Glama MCP Directory

Listed for discovery in the [Glama MCP Servers Directory](https://glama.ai/mcp/servers) ([project listing](https://glama.ai/mcp/servers/alexgootvn4-0605/devintel-mcp-lite)), where developers can:
- Browse the server's tool schema and quality score
- Test MCP servers online using [Glama MCP Inspector](https://glama.ai/mcp/inspector)

## Ecosystem, Live Data Actors & Hosted APIs

- **Interactive Actor Hub & Live JSON Preview**: https://alexgootvn4-0605.github.io/dev-intel-hub/
- **Open-Source Proxy-Free Data & MCP Catalog**: https://github.com/alexgootvn4-0605/proxy-free-data-extractors-and-mcp-catalog
- **Public Apify Store Actors (256MB RAM, Proxy-Free)**: https://apify.com/thoughtful_jujube_nf1
- **6 Free Zero-Login Browser Data Tools (CSV/JSON)**: https://alexgootvn4-0605.github.io/devintel-free-tools/
- **RapidAPI Hub Profile (14 Public APIs, Free Basic Tier)**: https://rapidapi.com/user/NguyenHuy-4D7dNhNGk
  - CISA KEV Vulnerability Catalog API: https://rapidapi.com/NguyenHuy-4D7dNhNGk/api/cisa-kev-vulnerability-catalog-api
  - SEC EDGAR Company Filings API: https://rapidapi.com/NguyenHuy-4D7dNhNGk/api/sec-edgar-company-filings-api2
  - YouTube Video Transcript Extractor API: https://rapidapi.com/NguyenHuy-4D7dNhNGk/api/youtube-video-transcript-extractor-api
  - Google Ads Transparency Scraper API: https://rapidapi.com/NguyenHuy-4D7dNhNGk/api/google-ads-transparency-scraper-api1
  - YC Startups Directory API: https://rapidapi.com/NguyenHuy-4D7dNhNGk/api/yc-startups-directory-api
  - Clinical Trials Research API: https://rapidapi.com/NguyenHuy-4D7dNhNGk/api/clinical-trials-research-api
  - FDA Recalls Enforcement API: https://rapidapi.com/NguyenHuy-4D7dNhNGk/api/fda-recalls-enforcement-api1
  - Remote Tech Jobs API: https://rapidapi.com/NguyenHuy-4D7dNhNGk/api/remote-tech-jobs-api
  - Product Hunt Daily Launches API: https://rapidapi.com/NguyenHuy-4D7dNhNGk/api/product-hunt-daily-launches-api
  - Chrome Web Store Extensions API: https://rapidapi.com/NguyenHuy-4D7dNhNGk/api/chrome-web-store-extensions-api

## Full Commercial Edition, Starter Kits & B2B Consulting

Need all **5 live MCP tools** (CISA KEV, Greenhouse/Lever ATS Jobs, DefiLlama Yields, NIH ClinicalTrials, Breakout GitHub Velocity) + constant-time Bearer / RapidAPI auth gate + automated test suite + drop-in Claude/Cursor configs?
- **Full 5-Tool Production MCP + Cloudflare Workers Kit ($49)**: https://gootventure.gumroad.com/l/owcryh
- **All Starter Kits & Datasets Store ($19–$79)**: https://gootventure.gumroad.com
- **Custom Enterprise Data / MCP / Voice AI Builds (48h Delivery)**: https://alexgootvn4-0605.github.io/devintel-studio/ · Contact: `alexgootvn4@gmail.com`

## License

MIT — see [LICENSE](LICENSE).
