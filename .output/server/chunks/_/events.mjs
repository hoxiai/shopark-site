import { eq, and } from 'drizzle-orm';
import { hm as pushShoparkLicense, b as db, q as products, hn as readShoparkPlanMeta, Q as orders, ho as parseShoparkMeta, X as subscriptions, hp as readBoundStoreId, hq as ensureBlogSchedulerJob } from '../nitro/nitro.mjs';
import 'node:crypto';
import 'node:http2';
import 'node:fs';
import 'zod';
import 'node:fs/promises';
import 'node:path';
import 'crypto';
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
import 'fs';
import 'path';
import 'node:url';
import '@iconify/utils';
import 'consola';
import '@adonisjs/hash';
import '@adonisjs/hash/drivers/scrypt';

function getThemeEventRules() {
  return [
    {
      key: "shopark:license_sync",
      event: "order.paid",
      theme: "shopark",
      label: "Shopark\uFF1A\u5957\u9910\u751F\u6548\u540E\u540C\u6B65\u5E97\u94FA\u6743\u76CA",
      description: "\u5E26 shopark_plan_code \u7684\u5957\u9910\u5546\u54C1\u652F\u4ED8\u6210\u529F\u540E\uFF0C\u628A\u7528\u6237\u5F53\u524D\u5957\u9910\u3001\u5230\u671F\u65F6\u95F4\u4E0E\u53EF\u5F00\u5E97\u6570\u63A8\u9001\u5230 Shopark \u5E97\u94FA\u3002",
      mode: "async",
      handler: async (payload) => {
        var _a, _b, _c, _d;
        const order = payload && typeof payload === "object" ? payload : {};
        const userId = Number(order.userId || 0);
        const productId = Number(order.productId || 0);
        if (!userId || !productId) return { ok: true };
        const rows = await db.select({ metaData: products.metaData }).from(products).where(eq(products.id, productId)).limit(1);
        if (!readShoparkPlanMeta((_a = rows[0]) == null ? void 0 : _a.metaData)) return { ok: true };
        try {
          const orderId = String(order.id || "").trim();
          if (orderId) {
            const ordRows = await db.select({
              subscriptionId: orders.subscriptionId,
              metaData: orders.metaData
            }).from(orders).where(eq(orders.id, orderId)).limit(1).catch(() => []);
            const ordRow = ordRows[0];
            const ordMeta = parseShoparkMeta(ordRow == null ? void 0 : ordRow.metaData);
            const ordMode = String((_c = (_b = ordMeta.subscription_mode) != null ? _b : ordMeta.seat_mode) != null ? _c : "").trim().toLowerCase();
            const subId = String((ordRow == null ? void 0 : ordRow.subscriptionId) || "").trim();
            if (ordMode === "new_seat" && subId) {
              const subRows = await db.select({ metaData: subscriptions.metaData }).from(subscriptions).where(and(eq(subscriptions.id, subId), eq(subscriptions.userId, userId))).limit(1).catch(() => []);
              const currentSubMeta = parseShoparkMeta((_d = subRows[0]) == null ? void 0 : _d.metaData);
              if (readBoundStoreId(currentSubMeta) === null && currentSubMeta.subscription_mode !== "new_seat") {
                await db.update(subscriptions).set({
                  metaData: {
                    ...currentSubMeta,
                    subscription_mode: "new_seat",
                    auto_assign: false
                  },
                  updatedAt: /* @__PURE__ */ new Date()
                }).where(and(eq(subscriptions.id, subId), eq(subscriptions.userId, userId))).catch(() => {
                });
              }
            }
          }
          const result = await pushShoparkLicense(userId, { ensure: true, force: false });
          if (result.skipped) {
            console.warn(`[ShoparkLicense] order ${String(order.id)} skipped: ${result.reason}`);
            return { ok: false, errorMessage: result.reason };
          }
          if (result.failed.length) {
            return { ok: false, errorMessage: `license not applied to stores ${result.failed.join(",")}` };
          }
          return { ok: true };
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error);
          console.error(`[ShoparkLicense] order ${String(order.id)} push failed:`, message);
          return { ok: false, errorMessage: message };
        }
      }
    },
    {
      key: "shopark:license_revoke",
      event: "subscription.revoked",
      theme: "shopark",
      label: "Shopark\uFF1A\u8BA2\u9605\u88AB\u6536\u56DE\u540E\u540C\u6B65\u5E97\u94FA\u6743\u76CA",
      description: "\u8BA2\u5355\u9000\u6B3E\u5BFC\u81F4\u8BA2\u9605\u4F5C\u5E9F\u540E\uFF0C\u628A\u7528\u6237\u5F53\u524D\u6743\u76CA\uFF08\u901A\u5E38\u662F\u56DE\u843D\u514D\u8D39\u7248\uFF09\u63A8\u9001\u5230\u4ED6\u540D\u4E0B\u7684 Shopark \u5E97\u94FA\u3002",
      mode: "async",
      handler: async (payload) => {
        var _a;
        const input = payload && typeof payload === "object" ? payload : {};
        const userId = Number(userIdOf(input));
        const productId = Number(input.productId || 0);
        if (!userId) return { ok: true };
        if (productId) {
          const rows = await db.select({ metaData: products.metaData }).from(products).where(eq(products.id, productId)).limit(1);
          if (!readShoparkPlanMeta((_a = rows[0]) == null ? void 0 : _a.metaData)) return { ok: true };
        }
        try {
          const result = await pushShoparkLicense(userId, { ensure: false, force: false });
          if (result.skipped) return { ok: false, errorMessage: result.reason };
          if (result.failed.length) {
            return { ok: false, errorMessage: `license not applied to stores ${result.failed.join(",")}` };
          }
          return { ok: true };
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error);
          console.error(`[ShoparkLicense] revoke sync failed for user ${userId}:`, message);
          return { ok: false, errorMessage: message };
        }
      }
    }
  ];
}
function userIdOf(input) {
  return input.userId || 0;
}
async function registerThemeMcpTools() {
  const [
    { registerMcpTool },
    { getShoparkMcpTools },
    { createDefaultAssistantDeps, executeAssistantTool },
    { SHOPARK_PLATFORM_MCP_TOOLS, SHOPARK_LIVE_STORE_MCP_TOOLS },
    { callRealStoreMcpTool, resolveTargetStoreIdForUser },
    shoparkClient,
    shoparkLicense,
    { parseShoparkStoreInput },
    { bootstrapStoreWithCopilot },
    { fallbackIntake },
    { SHOPARK_STORE_CURRENCIES, SHOPARK_STORE_LANGS, SHOPARK_STORE_TIMEZONES }
  ] = await Promise.all([
    import('../nitro/nitro.mjs').then(function (n) { return n.it; }),
    import('../nitro/nitro.mjs').then(function (n) { return n.iB; }),
    import('../nitro/nitro.mjs').then(function (n) { return n.iw; }),
    import('./mcp-tools-catalog.mjs'),
    import('./mcp-bridge.mjs'),
    import('../nitro/nitro.mjs').then(function (n) { return n.iv; }),
    import('../nitro/nitro.mjs').then(function (n) { return n.iu; }),
    import('../nitro/nitro.mjs').then(function (n) { return n.iA; }),
    import('../nitro/nitro.mjs').then(function (n) { return n.ix; }),
    import('../nitro/nitro.mjs').then(function (n) { return n.iz; }),
    import('../nitro/nitro.mjs').then(function (n) { return n.iy; })
  ]);
  const partnerUserFromCtx = (ctx) => {
    var _a, _b, _c;
    const u = (_b = (_a = ctx.event) == null ? void 0 : _a.context) == null ? void 0 : _b.user;
    return {
      id: ctx.userId,
      nickname: String((u == null ? void 0 : u.nickname) || ((_c = ctx.userEmail) == null ? void 0 : _c.split("@")[0]) || ""),
      avatarUrl: String((u == null ? void 0 : u.avatarUrl) || "")
    };
  };
  const clientInfoFromCtx = (ctx) => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i;
    return {
      ip: ((_e = String(((_d = (_c = (_b = (_a = ctx.event) == null ? void 0 : _a.node) == null ? void 0 : _b.req) == null ? void 0 : _c.headers) == null ? void 0 : _d["x-forwarded-for"]) || "127.0.0.1").split(",")[0]) == null ? void 0 : _e.trim()) || "127.0.0.1",
      userAgent: String(((_i = (_h = (_g = (_f = ctx.event) == null ? void 0 : _f.node) == null ? void 0 : _g.req) == null ? void 0 : _h.headers) == null ? void 0 : _i["user-agent"]) || "hoxi-shopark-mcp").slice(0, 512)
    };
  };
  const extractStoreIdArg = (args, ctx) => {
    var _a, _b, _c, _d, _e;
    const headerVal = (_d = (_c = (_b = (_a = ctx.event) == null ? void 0 : _a.node) == null ? void 0 : _b.req) == null ? void 0 : _c.headers) == null ? void 0 : _d["x-hoxi-store-id"];
    return (_e = args.storeId) != null ? _e : Array.isArray(headerVal) ? headerVal[0] : headerVal;
  };
  for (const spec of SHOPARK_PLATFORM_MCP_TOOLS) {
    registerMcpTool({
      name: spec.name,
      title: spec.title,
      description: spec.description,
      requiredScope: spec.requiredScope,
      theme: "shopark",
      inputSchema: spec.inputSchema,
      handler: async (args, ctx) => {
        var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
        const user = partnerUserFromCtx(ctx);
        const clientInfo = clientInfoFromCtx(ctx);
        switch (spec.name) {
          case "shopark_account_stores_list": {
            const page = Math.max(1, Number.parseInt(String((_a = args.page) != null ? _a : "1"), 10) || 1);
            const limit = Math.max(1, Math.min(50, Number.parseInt(String((_b = args.limit) != null ? _b : "20"), 10) || 20));
            const keyword = String((_c = args.keyword) != null ? _c : "").trim().slice(0, 64);
            let entitlement = await shoparkLicense.readShoparkEntitlement(user.id);
            let listed = await shoparkClient.listShoparkStores(user, { page, limit, keyword });
            if (listed.provisioned && !shoparkLicense.licenseSnapshotsMatch(listed.license, entitlement.license)) {
              const pushed = await pushShoparkLicense(user.id, { ensure: false, force: false }).catch(() => null);
              if (pushed && !pushed.skipped) {
                entitlement = await shoparkLicense.readShoparkEntitlement(user.id);
                listed = await shoparkClient.listShoparkStores(user, { page, limit, keyword });
              }
            }
            if (listed.bindings) {
              const persisted = await shoparkLicense.syncResolvedSubscriptionBindings(user.id, listed.bindings).catch(() => false);
              if (persisted) entitlement = await shoparkLicense.readShoparkEntitlement(user.id);
            }
            const items = Array.isArray(listed.list) ? listed.list : [];
            return { ...listed, items, list: items, seats: entitlement.subscriptions };
          }
          case "shopark_store_categories_list": {
            const items = await shoparkClient.listShoparkCategories();
            return { items, total: items.length };
          }
          case "shopark_store_create": {
            const { store, requestId } = parseShoparkStoreInput(args);
            const preferredSubId = typeof args.subscriptionId === "string" ? args.subscriptionId.trim() : "";
            const entitlement = await shoparkLicense.resolveShoparkEntitlement(user.id);
            const matchingSeat = preferredSubId ? entitlement.subscriptions.find((item) => item.id === preferredSubId && item.storeId === null) : null;
            const created = await shoparkClient.createShoparkStore(
              user,
              store,
              entitlement.license,
              requestId,
              clientInfo,
              matchingSeat == null ? void 0 : matchingSeat.id
            );
            if (matchingSeat && created.storeId > 0) {
              if (((_d = created.bindings) == null ? void 0 : _d[String(created.storeId)]) === matchingSeat.id) {
                await shoparkLicense.syncResolvedSubscriptionBindings(user.id, created.bindings).catch(() => false);
              } else {
                if (created.bindings) {
                  const otherBindings = Object.fromEntries(
                    Object.entries(created.bindings).filter(([sid]) => Number(sid) !== created.storeId)
                  );
                  await shoparkLicense.syncResolvedSubscriptionBindings(user.id, otherBindings).catch(() => false);
                }
                await shoparkLicense.assignSubscriptionSeatToStore(user.id, matchingSeat.id, created.storeId);
                const refreshed = await shoparkLicense.resolveShoparkEntitlement(user.id);
                const synced = await shoparkClient.syncShoparkLicense(user, refreshed.license, { ensure: true, force: true }).catch(() => null);
                if (synced) created.licenseApplied = synced.failed.length === 0;
              }
            } else if (created.bindings) {
              await shoparkLicense.syncResolvedSubscriptionBindings(user.id, created.bindings).catch(() => false);
            }
            return created;
          }
          case "shopark_launch_intake": {
            const language = String(args.language || "zh").trim().slice(0, 8) || "zh";
            const rawMessages = Array.isArray(args.messages) ? args.messages : [];
            const messages = rawMessages.map((m) => ({
              role: (m == null ? void 0 : m.role) === "assistant" ? "assistant" : "user",
              text: String((m == null ? void 0 : m.text) || "").trim().slice(0, 1e3)
            })).filter((m) => m.text.length > 0);
            if (messages.length === 0) {
              const prompt = String(args.prompt || "").trim().slice(0, 1e3);
              if (!prompt) throw new Error("prompt or messages is required");
              messages.push({ role: "user", text: prompt });
            }
            try {
              return await shoparkClient.runShoparkLaunchIntake({
                messages,
                language,
                currencies: SHOPARK_STORE_CURRENCIES,
                timezones: SHOPARK_STORE_TIMEZONES,
                languages: SHOPARK_STORE_LANGS
              });
            } catch {
              return { ...fallbackIntake(messages, language), degraded: true };
            }
          }
          case "shopark_launch_start": {
            const mode = args.mode === "create" ? "create" : "existing";
            const rawBrief = args.brief && typeof args.brief === "object" && !Array.isArray(args.brief) ? args.brief : {};
            const text = (v, max) => typeof v === "string" ? v.trim().slice(0, max) : "";
            const brief = {
              storeName: text(rawBrief.storeName, 64),
              categoryId: Number.isInteger(Number(rawBrief.categoryId)) ? Number(rawBrief.categoryId) : 0,
              businessMode: text(rawBrief.businessMode, 16) || "retail",
              offering: text(rawBrief.offering, 300),
              targetMarket: text(rawBrief.targetMarket, 200),
              targetCustomer: text(rawBrief.targetCustomer, 200),
              tone: text(rawBrief.tone, 40) || "concise",
              archetype: text(rawBrief.archetype, 16) || "minimalist",
              language: text(rawBrief.language, 8) || "en",
              currency: text(rawBrief.currency, 3) || "USD",
              timezone: text(rawBrief.timezone, 64) || "US/Eastern",
              conversationSummary: text(rawBrief.conversationSummary, 1200)
            };
            let storeId = 0;
            let scope = { storeSetup: false, policies: false, products: false, pages: [] };
            if (mode === "create") {
              const storeBody = args.store && typeof args.store === "object" && !Array.isArray(args.store) ? args.store : { name: brief.storeName, categoryId: brief.categoryId, currency: brief.currency, language: brief.language, timezone: brief.timezone };
              const { store, requestId } = parseShoparkStoreInput({ ...storeBody, requestId: args.requestId });
              const entitlement = await shoparkLicense.resolveShoparkEntitlement(user.id);
              const created = await shoparkClient.createShoparkStore(user, store, entitlement.license, requestId, clientInfo);
              if (created.bindings) {
                await shoparkLicense.syncResolvedSubscriptionBindings(user.id, created.bindings).catch(() => false);
              }
              storeId = Number(created.storeId);
            } else {
              const resolved = await resolveTargetStoreIdForUser(user, extractStoreIdArg(args, ctx));
              if (!resolved.ok) throw new Error(resolved.error);
              storeId = resolved.storeId;
              const rawScope = args.scope && typeof args.scope === "object" && !Array.isArray(args.scope) ? args.scope : {};
              scope = { storeSetup: rawScope.storeSetup === true, policies: rawScope.policies === true, products: false, pages: [] };
            }
            const session = await shoparkClient.startShoparkLaunch(user, storeId, { brief, scope });
            const url = await shoparkClient.getShoparkStoreAdminUrl(user, storeId, clientInfo, `/ai-decor?launch=${session.sessionId}`);
            const dashboardUrl = url.replace(/&redirect=[^&]*/, "");
            let previewBaseUrl = "";
            try {
              const parsedUrl = new URL(url);
              previewBaseUrl = parsedUrl.pathname.startsWith(`/${storeId}/`) ? `${parsedUrl.origin}/${storeId}` : parsedUrl.origin;
            } catch {
              previewBaseUrl = "";
            }
            return { storeId, sessionId: session.sessionId, mode: session.mode, url, dashboardUrl, previewBaseUrl };
          }
          case "shopark_launch_status": {
            const storeId = Number((_f = (_e = args.targetStoreId) != null ? _e : args.storeId) != null ? _f : extractStoreIdArg(args, ctx));
            const sessionId = typeof args.sessionId === "string" ? args.sessionId.trim() : "";
            if (!Number.isInteger(storeId) || storeId <= 0 || !/^[0-9a-f]{32}$/.test(sessionId)) {
              throw new Error("Valid storeId (or targetStoreId) and 32-char hex sessionId are required");
            }
            const status = await shoparkClient.getShoparkLaunchStatus(user, storeId, sessionId);
            const pages = ((_g = status.progress) == null ? void 0 : _g.pages) || {};
            const pageValues = Object.values(pages);
            const hasFailed = ((_h = status.progress) == null ? void 0 : _h.plan) === "failed" || pageValues.length > 0 && pageValues.every((v) => v === "failed");
            const hasAnySuccess = ((_i = status.progress) == null ? void 0 : _i.plan) === "done" || pageValues.some((v) => v === "ok" || v === "done");
            if (status.mode === "new" && hasFailed && !hasAnySuccess) {
              const brief = args.brief && typeof args.brief === "object" && !Array.isArray(args.brief) ? args.brief : {};
              const healed = await bootstrapStoreWithCopilot(user, storeId, brief, clientInfo).then((r) => r.toolCalls.length > 0 && r.toolCalls.every((c) => c.status === "succeeded") && r.snapshot.publishedProductCount > 0 && r.snapshot.policiesReady && r.snapshot.themePublished).catch(() => false);
              if (healed) {
                return {
                  ...status,
                  status: "done",
                  degraded: true,
                  generationMode: "template_fallback",
                  progress: {
                    ...status.progress,
                    runner: "server",
                    plan: "done",
                    saved: true,
                    error: void 0,
                    pages: { index: "ok", product_all: "ok", product: "ok", "page.about": "ok" }
                  }
                };
              }
            }
            return status;
          }
          case "shopark_store_admin_url": {
            const resolved = await resolveTargetStoreIdForUser(user, (_j = args.targetStoreId) != null ? _j : extractStoreIdArg(args, ctx));
            if (!resolved.ok) throw new Error(resolved.error);
            const rawRedirect = typeof args.redirect === "string" ? args.redirect.trim().slice(0, 512) : "";
            const redirect = rawRedirect.startsWith("/") && !rawRedirect.startsWith("//") && !rawRedirect.includes("\\") ? rawRedirect : "";
            const url = await shoparkClient.getShoparkStoreAdminUrl(user, resolved.storeId, clientInfo, redirect);
            return { storeId: resolved.storeId, url, redirect: redirect || "/" };
          }
          case "shopark_legacy_bind_challenge": {
            const account = String(args.account || "").trim();
            const isdCode = String(args.isdCode || "").trim();
            if (!account) throw new Error("account (email or phone) is required");
            return shoparkClient.requestShoparkBindCode(user, { account, isdCode }, clientInfo);
          }
          case "shopark_legacy_bind_verify": {
            const code = String(args.code || "").trim();
            if (!code) throw new Error("verification code is required");
            const entitlement = await shoparkLicense.readShoparkEntitlement(user.id);
            return shoparkClient.verifyShoparkBindCode(user, code, {
              ...entitlement.license,
              version: Math.max(1, entitlement.license.version)
            });
          }
          case "shopark_legacy_bind_confirm": {
            const ticket = String(args.ticket || "").trim();
            if (!ticket) throw new Error("bind verification ticket is required");
            const entitlement = await shoparkLicense.resolveShoparkEntitlement(user.id);
            const result = await shoparkClient.confirmShoparkBind(user, ticket, args.acknowledgeDowngrade === true, entitlement.license);
            if (result.bindings) {
              await shoparkLicense.syncResolvedSubscriptionBindings(user.id, result.bindings).catch(() => false);
            }
            return result;
          }
          default:
            throw new Error(`Unsupported platform tool: ${spec.name}`);
        }
      }
    });
  }
  for (const spec of SHOPARK_LIVE_STORE_MCP_TOOLS) {
    registerMcpTool({
      name: spec.name,
      title: spec.title,
      description: spec.description,
      requiredScope: spec.requiredScope,
      theme: "shopark",
      inputSchema: spec.inputSchema,
      handler: async (args, ctx) => {
        const user = partnerUserFromCtx(ctx);
        const resolved = await resolveTargetStoreIdForUser(user, extractStoreIdArg(args, ctx));
        if (!resolved.ok) {
          throw new Error(resolved.error);
        }
        let requiredScope = spec.storeScope || "draft";
        if (spec.name === "shopark_decor_node_patch" && args.publish === true) {
          requiredScope = "publish";
        } else if (spec.name === "shopark_decor_setup_initialize" && args.dryRun === false) {
          requiredScope = "publish";
        } else if (spec.name === "shopark_translation_approve" && args.listOnly === true) {
          requiredScope = "read";
        }
        const live = await callRealStoreMcpTool(
          user,
          resolved.storeId,
          clientInfoFromCtx(ctx),
          spec.name,
          args,
          { requiredScope }
        );
        if (!live.ok) {
          throw new Error(live.error || `ShopArk store MCP call failed: ${spec.name}`);
        }
        return {
          storeId: live.storeId,
          storeDomain: live.storeDomain,
          ...live.structured || {}
        };
      }
    });
  }
  const deps = createDefaultAssistantDeps();
  for (const tool of getShoparkMcpTools()) {
    registerMcpTool({
      name: tool.name,
      title: tool.name,
      description: tool.description,
      requiredScope: "mcp:tools",
      theme: "shopark",
      inputSchema: tool.inputSchema,
      handler: async (args, ctx) => {
        const user = partnerUserFromCtx(ctx);
        const rawStoreId = extractStoreIdArg(args, ctx);
        let storeId = Number(rawStoreId);
        if (!Number.isInteger(storeId) || storeId <= 0) {
          const resolved = await resolveTargetStoreIdForUser(user, rawStoreId).catch(() => null);
          if (resolved == null ? void 0 : resolved.ok) storeId = resolved.storeId;
          else storeId = 1;
        }
        const confirmationToken = typeof args.confirmationToken === "string" ? args.confirmationToken.trim() : void 0;
        return executeAssistantTool(deps, {
          userId: ctx.userId,
          storeId,
          action: tool.name,
          params: args,
          confirmationToken
        });
      }
    });
  }
}
async function enrichOAuthTokenResponse(params) {
  var _a, _b, _c, _d;
  const userId = Number(params.userId);
  if (!Number.isInteger(userId) || userId <= 0) return {};
  try {
    const [{ listShoparkStores }, { licenseSnapshotsMatch, readShoparkEntitlement, syncResolvedSubscriptionBindings }] = await Promise.all([
      import('../nitro/nitro.mjs').then(function (n) { return n.iv; }),
      import('../nitro/nitro.mjs').then(function (n) { return n.iu; })
    ]);
    const partnerUser = {
      id: userId,
      nickname: String(((_a = params.user) == null ? void 0 : _a.nickname) || ((_c = (_b = params.user) == null ? void 0 : _b.email) == null ? void 0 : _c.split("@")[0]) || ""),
      avatarUrl: String(((_d = params.user) == null ? void 0 : _d.avatarUrl) || "")
    };
    const entitlement = await readShoparkEntitlement(userId);
    let listed = await listShoparkStores(partnerUser, { page: 1, limit: 50, keyword: "" });
    if (listed.provisioned && !licenseSnapshotsMatch(listed.license, entitlement.license)) {
      const pushed = await pushShoparkLicense(userId, { ensure: false, force: false }).catch(() => null);
      if (pushed && !pushed.skipped) {
        listed = await listShoparkStores(partnerUser, { page: 1, limit: 50, keyword: "" });
      }
    }
    if (listed.bindings) {
      await syncResolvedSubscriptionBindings(userId, listed.bindings).catch(() => false);
    }
    const rows = Array.isArray(listed.list) ? listed.list : [];
    const stores = rows.map((item) => ({
      id: String(item.id),
      storeId: item.id,
      name: item.name,
      domain: item.domain,
      siteUrl: item.domain ? `https://${item.domain}` : "",
      currency: item.currency || "USD",
      timezone: item.timezone || "UTC",
      status: item.status,
      planCode: item.planKey || item.edition || "",
      planExpiresAt: item.expireAt || null,
      platform: "shopark"
    }));
    return {
      stores,
      quota: listed.quota,
      trial: listed.trial,
      assignDomain: listed.assignDomain
    };
  } catch (err) {
    console.warn("[ShoparkOAuth] enrichOAuthTokenResponse fallback:", err instanceof Error ? err.message : String(err));
    return {};
  }
}
async function startThemeBackgroundWorkers() {
  await ensureBlogSchedulerJob().catch(() => {
  });
}
async function stopThemeBackgroundWorkers() {
}

export { enrichOAuthTokenResponse, getThemeEventRules, registerThemeMcpTools, startThemeBackgroundWorkers, stopThemeBackgroundWorkers };
//# sourceMappingURL=events.mjs.map
