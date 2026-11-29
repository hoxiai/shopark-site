import { gu as getShoparkPartnerConnection, gv as resolveShoparkEntitlement, gw as listShoparkStores, gx as resolveStoreAdminSession } from '../nitro/nitro.mjs';
import 'drizzle-orm';
import 'node:crypto';
import 'node:http2';
import 'node:fs';
import 'zod';
import 'crypto';
import 'node:path';
import '@nuxthub/blob';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:async_hooks';
import 'postgres';
import 'drizzle-orm/postgres-js';
import 'drizzle-orm/d1';
import 'node:module';
import 'mysql2/promise';
import 'drizzle-orm/mysql2';
import 'drizzle-orm/pg-core';
import 'drizzle-orm/sqlite-core';
import 'drizzle-orm/mysql-core';
import 'maxmind';
import 'node:os';
import 'node:fs/promises';
import 'fs';
import 'path';
import 'node:url';
import '@iconify/utils';
import 'consola';
import '@adonisjs/hash';
import '@adonisjs/hash/drivers/scrypt';

const SCOPED_TOKEN_CACHE_MAX = 600;
const scopedTokenCache = /* @__PURE__ */ new Map();
function pruneScopedTokenCache() {
  const now = Date.now();
  for (const [key, entry] of scopedTokenCache.entries()) {
    if (entry.expiresAt <= now) scopedTokenCache.delete(key);
  }
  while (scopedTokenCache.size >= SCOPED_TOKEN_CACHE_MAX) {
    const oldest = scopedTokenCache.keys().next().value;
    if (!oldest) break;
    scopedTokenCache.delete(oldest);
  }
}
function isLiveShoparkConfigured() {
  try {
    return Boolean(getShoparkPartnerConnection());
  } catch {
    return false;
  }
}
function scopeBucketFor(requiredScope) {
  return requiredScope === "publish" ? "read_draft_publish" : "read_draft";
}
async function mintScopedAgentToken(user, storeId, client, requiredScope, forceRefresh = false) {
  var _a, _b;
  pruneScopedTokenCache();
  const bucket = scopeBucketFor(requiredScope);
  const cacheKey = `${user.id}:${storeId}:${bucket}`;
  const existingEntry = scopedTokenCache.get(cacheKey);
  if (!forceRefresh && existingEntry && existingEntry.expiresAt > Date.now()) {
    return existingEntry;
  }
  if ((existingEntry == null ? void 0 : existingEntry.refreshToken) && existingEntry.sharedOrigin) {
    try {
      const refRes = await fetch(`${existingEntry.sharedOrigin}/api/oauth/token`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          grant_type: "refresh_token",
          refresh_token: existingEntry.refreshToken
        }),
        signal: AbortSignal.timeout(15e3)
      });
      const refJson = await refRes.json().catch(() => null);
      const nextAccess = typeof (refJson == null ? void 0 : refJson.access_token) === "string" ? refJson.access_token.trim() : "";
      if (refRes.ok && nextAccess.startsWith("sk_agent_")) {
        const rotated = {
          ...existingEntry,
          token: nextAccess,
          refreshToken: typeof (refJson == null ? void 0 : refJson.refresh_token) === "string" && refJson.refresh_token.trim() ? refJson.refresh_token.trim() : existingEntry.refreshToken,
          expiresAt: Date.now() + 20 * 60 * 1e3
        };
        scopedTokenCache.set(cacheKey, rotated);
        return rotated;
      }
    } catch {
    }
  }
  scopedTokenCache.delete(cacheKey);
  const session = await resolveStoreAdminSession(user, storeId, client);
  const scopes = bucket === "read_draft_publish" ? ["read", "draft", "publish"] : ["read", "draft"];
  const tokenName = bucket === "read_draft_publish" ? "Hoxi-ShopArk-MCP-Publish" : "Hoxi-ShopArk-MCP";
  const res = await fetch(`${session.sharedOrigin}/api/admin/ai/agent.token/create`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-Store-Id": String(storeId),
      "x-auth": session.xAuth
    },
    body: JSON.stringify({
      name: tokenName,
      scopes,
      expiresInDays: 7,
      replaceByName: true
    }),
    signal: AbortSignal.timeout(2e4)
  });
  const payload = await res.json().catch(() => null);
  const token = typeof ((_a = payload == null ? void 0 : payload.data) == null ? void 0 : _a.token) === "string" ? payload.data.token.trim() : "";
  const refreshToken = typeof ((_b = payload == null ? void 0 : payload.data) == null ? void 0 : _b.refreshToken) === "string" ? payload.data.refreshToken.trim() : "";
  if (!res.ok || !token.startsWith("sk_agent_")) {
    throw new Error((payload == null ? void 0 : payload.msg) || `Failed to mint ShopArk MCP agent token for store #${storeId} (HTTP ${res.status})`);
  }
  const entry = {
    token,
    refreshToken,
    sharedOrigin: session.sharedOrigin,
    previewBaseUrl: session.previewBaseUrl,
    storeDomain: session.storeDomain,
    expiresAt: Date.now() + 20 * 60 * 1e3
  };
  scopedTokenCache.set(cacheKey, entry);
  return entry;
}
async function callRealStoreMcpTool(user, storeId, client, toolName, args = {}, options = {}) {
  var _a, _b, _c, _d, _e, _f, _g;
  const requiredScope = options.requiredScope || "draft";
  const timeoutMs = options.timeoutMs || 3e4;
  const sanitizedArgs = { ...args };
  delete sanitizedArgs.storeId;
  delete sanitizedArgs.confirmationToken;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const cached = await mintScopedAgentToken(user, storeId, client, requiredScope, attempt === 1);
    const rpcPayload = {
      jsonrpc: "2.0",
      id: crypto.randomUUID(),
      method: "tools/call",
      params: {
        name: toolName,
        arguments: sanitizedArgs
      }
    };
    const res = await fetch(`${cached.sharedOrigin}/api/mcp`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${cached.token}`,
        "X-Agent-Token": cached.token,
        "X-Store-Id": String(storeId)
      },
      body: JSON.stringify(rpcPayload),
      signal: AbortSignal.timeout(timeoutMs)
    });
    if ((res.status === 401 || res.status === 403) && attempt === 0) {
      continue;
    }
    const json = await res.json().catch(() => null);
    if (!res.ok) {
      return {
        ok: false,
        storeId,
        storeDomain: cached.storeDomain,
        previewBaseUrl: cached.previewBaseUrl,
        error: ((_a = json == null ? void 0 : json.error) == null ? void 0 : _a.message) || (json == null ? void 0 : json.error_description) || `ShopArk MCP returned HTTP ${res.status}`
      };
    }
    if (json == null ? void 0 : json.error) {
      return {
        ok: false,
        storeId,
        storeDomain: cached.storeDomain,
        previewBaseUrl: cached.previewBaseUrl,
        error: json.error.message || "ShopArk MCP JSON-RPC error"
      };
    }
    const result = json == null ? void 0 : json.result;
    if (!result || result.isError) {
      return {
        ok: false,
        storeId,
        storeDomain: cached.storeDomain,
        previewBaseUrl: cached.previewBaseUrl,
        structured: result == null ? void 0 : result.structuredContent,
        text: ((_c = (_b = result == null ? void 0 : result.content) == null ? void 0 : _b[0]) == null ? void 0 : _c.text) || "",
        error: ((_e = (_d = result == null ? void 0 : result.content) == null ? void 0 : _d[0]) == null ? void 0 : _e.text) || "ShopArk MCP tool execution failed"
      };
    }
    return {
      ok: true,
      storeId,
      storeDomain: cached.storeDomain,
      previewBaseUrl: cached.previewBaseUrl,
      structured: result.structuredContent && typeof result.structuredContent === "object" ? result.structuredContent : {},
      text: ((_g = (_f = result == null ? void 0 : result.content) == null ? void 0 : _f[0]) == null ? void 0 : _g.text) || ""
    };
  }
  return {
    ok: false,
    storeId,
    error: "ShopArk MCP authentication failed after retry"
  };
}
async function resolveTargetStoreIdForUser(user, explicitStoreId) {
  const parsed = Number(explicitStoreId);
  if (Number.isInteger(parsed) && parsed > 0) {
    return { ok: true, storeId: parsed };
  }
  const entitlement = await resolveShoparkEntitlement(user.id);
  const listed = await listShoparkStores(user, { page: 1, limit: 20 }, entitlement.license);
  const rows = Array.isArray(listed.list) ? listed.list : [];
  const items = rows.map((item) => ({
    id: item.id,
    name: item.name,
    domain: item.domain
  }));
  if (items.length === 1 && items[0]) {
    return { ok: true, storeId: items[0].id };
  }
  if (items.length === 0) {
    return {
      ok: false,
      error: '\u5F53\u524D\u8D26\u53F7\u8FD8\u6CA1\u6709 ShopArk \u5E97\u94FA\u3002\u8BF7\u5148\u8C03\u7528 shopark_launch_intake \u4E0E shopark_launch_start\uFF08mode="create"\uFF09\u6216 shopark_store_create \u5FEB\u901F\u5F00\u901A\u65B0\u5E97\u3002',
      stores: []
    };
  }
  return {
    ok: false,
    error: `\u5F53\u524D\u8D26\u53F7\u540D\u4E0B\u6709 ${items.length} \u5BB6\u5E97\u94FA\uFF0C\u8BF7\u4F20\u5165 storeId \u6216\u8BBE\u7F6E\u5F53\u524D\u9ED8\u8BA4\u5E97\u94FA\uFF08\u53EF\u9009\uFF1A${items.map((s) => `#${s.id} ${s.name}`).join(" / ")}\uFF09\u3002`,
    stores: items
  };
}

export { callRealStoreMcpTool, isLiveShoparkConfigured, resolveTargetStoreIdForUser };
//# sourceMappingURL=mcp-bridge.mjs.map
