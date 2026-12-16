# DevIntel MCP Lite — Zero-Dependency Cloudflare Workers + Stdio MCP Server (TypeScript)

Minimal, production-clean Model Context Protocol (`2025-03-26`) server that runs both as a **Cloudflare Worker (Streamable HTTP)** and as a **local `stdio` server** for Claude Desktop, Cursor, and Windsurf.

Includes 1 live zero-API-key cybersecurity tool (`search_cisa_kev` — CISA Known Exploited Vulnerabilities catalog).

## Quick Start
```bash
npm install
npm run build
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | node dist/src/stdio.js
```

## Free Browser Tools & Hosted APIs
- **6 Free Zero-Login Browser Data Tools (CSV/JSON)**: https://alexgootvn4-0605.github.io/devintel-free-tools/
- **20 Proxy-Free Apify Data & MCP Actors**: https://alexgootvn4-0605.github.io/dev-intel-hub/
- **Hosted RapidAPI Gateways**:
  - Cyber / ClinicalTrials / Federal Register / openFDA: https://rapidapi.com/NguyenHuy-4D7dNhNGk/api/devintel-cybersec-clinical-trials-fda-regtech-api
  - Startup / DeFi / Hiring / SEC EDGAR: https://rapidapi.com/NguyenHuy-4D7dNhNGk/api/devintel-startup-defi-hiring-sec-api
  - OSS / AI Papers / WordPress / Remote Jobs: https://rapidapi.com/NguyenHuy-4D7dNhNGk/api/devintel-oss-ai-papers-wordpress-remote-jobs-api

## Full Commercial Edition & Starter Kits
Need all **5 live MCP tools** (CISA KEV, Greenhouse/Lever ATS Jobs, DefiLlama Yields, NIH ClinicalTrials, Breakout GitHub Velocity) + constant-time Bearer / RapidAPI auth gate + automated test suite + drop-in Claude/Cursor configs?
- **Full 5-Tool Production MCP + Cloudflare Workers Kit ($49)**: https://gootventure.gumroad.com/l/owcryh
- **All Starter Kits Store ($19–$49)**: https://gootventure.gumroad.com
- **Custom Enterprise Data / MCP / Voice AI Builds**: https://alexgootvn4-0605.github.io/devintel-studio/
