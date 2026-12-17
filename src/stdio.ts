#!/usr/bin/env node
import * as readline from 'node:readline';
import { handleMcp, type JsonRpcReq } from './worker.js';

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', async (line) => {
  const s = line.trim();
  if (!s) return;
  try {
    const res = await handleMcp(JSON.parse(s) as JsonRpcReq);
    if (res) process.stdout.write(JSON.stringify(res) + '\n');
  } catch (e) {
    process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: String(e) } }) + '\n');
  }
});
