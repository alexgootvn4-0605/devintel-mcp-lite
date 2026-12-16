export interface JsonRpcReq {
  jsonrpc: '2.0';
  id?: string | number | null;
  method: string;
  params?: Record<string, unknown>;
}

const TOOL_SPEC = {
  name: 'search_cisa_kev',
  description: 'Search live CISA Known Exploited Vulnerabilities (KEV) by CVE ID, vendor, product, or ransomware flag.',
  inputSchema: {
    type: 'object',
    properties: {
      query: { type: 'string', description: 'Keyword, vendor, product, or CVE ID' },
      ransomwareOnly: { type: 'boolean', description: 'Only return known ransomware CVEs' },
      limit: { type: 'number', description: 'Max items (default 15, max 50)' }
    }
  }
};

export async function handleMcp(req: JsonRpcReq) {
  const id = req.id ?? null;
  if (req.method?.startsWith('notifications/')) return null;
  if (req.method === 'initialize') {
    return {
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: '2025-03-26',
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: 'devintel-mcp-lite', version: '1.0.0' }
      }
    };
  }
  if (req.method === 'ping') return { jsonrpc: '2.0', id, result: {} };
  if (req.method === 'tools/list') return { jsonrpc: '2.0', id, result: { tools: [TOOL_SPEC] } };
  if (req.method === 'tools/call') {
    if (req.params?.name !== 'search_cisa_kev') {
      return { jsonrpc: '2.0', id, error: { code: -32602, message: `Unknown tool: ${String(req.params?.name)}` } };
    }
    const args = (req.params?.arguments ?? {}) as Record<string, unknown>;
    const q = String(args.query ?? '').trim().toLowerCase();
    const ransom = Boolean(args.ransomwareOnly);
    const limit = Math.min(Math.max(Number(args.limit) || 15, 1), 50);
    const r = await fetch('https://raw.githubusercontent.com/cisagov/kev-data/main/known_exploited_vulnerabilities.json');
    const data = (await r.json()) as { catalogVersion?: string; vulnerabilities?: Array<Record<string, string>> };
    const matched = (data.vulnerabilities ?? [])
      .filter((v) => !ransom || v.knownRansomwareCampaignUse === 'Known')
      .filter((v) => !q || `${v.cveID} ${v.vendorProject} ${v.product} ${v.vulnerabilityName}`.toLowerCase().includes(q))
      .sort((a, b) => (b.dateAdded ?? '').localeCompare(a.dateAdded ?? ''));
    return {
      jsonrpc: '2.0',
      id,
      result: {
        content: [{ type: 'text', text: JSON.stringify({ version: data.catalogVersion, total: matched.length, items: matched.slice(0, limit) }, null, 2) }],
        isError: false
      }
    };
  }
  return { jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${req.method}` } };
}

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method === 'GET') return Response.json({ ok: true, server: 'devintel-mcp-lite', protocol: '2025-03-26' });
    if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405 });
    const body = (await request.json()) as JsonRpcReq;
    const res = await handleMcp(body);
    return res ? Response.json(res) : new Response(null, { status: 202 });
  }
};
