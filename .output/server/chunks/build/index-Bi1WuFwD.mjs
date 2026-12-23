import __nuxt_component_0 from './ShoparkConsoleHeader-D-VQHPXh.mjs';
import { u as useI18n, a as useToast, v as useLocaleRouter, br as useSeoMeta, av as useFetch, e as _sfc_main$Y, n as _sfc_main$11, _ as _sfc_main$S, g as _sfc_main$E, as as _sfc_main$A, a2 as _sfc_main$v } from './server.mjs';
import { defineComponent, computed, ref, reactive, watch, mergeProps, withCtx, unref, createTextVNode, toDisplayString, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrIncludeBooleanAttr, ssrLooseContain, ssrRenderAttr } from 'vue/server-renderer';
import { useRoute } from 'vue-router';
import { r as resolveShoparkMigratorCopy } from './migrator-B8J-B3HB.mjs';
import '../nitro/nitro.mjs';
import 'drizzle-orm';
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
import '@iconify/vue';
import '@iconify/utils/lib/css/icon';
import 'perfect-debounce';
import 'tailwind-variants';
import '@vue/shared';
import 'embla-carousel-vue';
import 'aria-hidden';
import '@floating-ui/vue';
import '@tanstack/vue-table';
import '@tanstack/vue-virtual';
import 'framesync';
import 'popmotion';
import 'style-value-types';
import 'tailwindcss/colors';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/plugins';
import 'unhead/utils';

const SHOPIFY_HOST_RE = new RegExp(`(?:^|\\.)${["my", "shopify"].join("")}\\.com$`, "i");
const UNSUPPORTED_MARKETPLACE_RULES = [
  { label: "1688", hostPattern: /(?:^|\.)1688\.com$/i },
  { label: "Alibaba.com", hostPattern: /(?:^|\.)alibaba\.com$/i },
  { label: "Taobao / Tmall", hostPattern: /(?:^|\.)(?:taobao|tmall)\.com$/i },
  { label: "Pinduoduo", hostPattern: /(?:^|\.)(?:yangkeduo|pinduoduo)\.com$/i },
  { label: "JD.com", hostPattern: /(?:^|\.)jd\.com$/i },
  { label: "AliExpress", hostPattern: /(?:^|\.)aliexpress\.(?:com|ru|us)$/i },
  { label: "Amazon", hostPattern: /(?:^|\.)amazon\.(?:com|co\.uk|de|fr|it|es|ca|co\.jp|com\.mx|com\.br|ae|sa|sg|com\.au)$/i },
  { label: "Ozon", hostPattern: /(?:^|\.)ozon\.(?:ru|by|kz|com)$/i },
  { label: "Wildberries", hostPattern: /(?:^|\.)wildberries\.(?:ru|by|kz|am|uz)$/i },
  { label: "SHEIN", hostPattern: /(?:^|\.)shein\.(?:com|co\.uk|de|fr|es|it|com\.mx|com\.br)$/i },
  { label: "Temu", hostPattern: /(?:^|\.)temu\.com$/i },
  { label: "Shopee", hostPattern: /(?:^|\.)shopee\.(?:sg|com\.my|co\.th|vn|ph|co\.id|tw|com\.br|com\.mx)$/i },
  { label: "Mercado Libre", hostPattern: /(?:^|\.)mercadoli[bv]re\.com(?:\.[a-z]{2})?$/i }
];
const PRIVATE_IPV4_PATTERNS = [
  /^0\./,
  /^10\./,
  /^127\./,
  /^169\.254\./,
  /^172\.(?:1[6-9]|2\d|3[0-1])\./,
  /^192\.168\./,
  /^100\.(?:6[4-9]|[7-9]\d|1[0-1]\d|12[0-7])\./,
  /^198\.1[89]\./,
  /^(?:22[4-9]|23\d|24\d|25[0-5])\./
];
function isPrivateOrReservedHostname(hostname) {
  const clean = hostname.trim().toLowerCase().replace(/^\[|\]$/g, "");
  if (!clean) return true;
  if (clean === "localhost" || clean.endsWith(".localhost") || clean.endsWith(".local") || clean.endsWith(".internal") || clean === "0.0.0.0" || clean === "::" || clean === "::1") {
    return true;
  }
  if (clean.includes(":")) {
    if (clean.startsWith("fc") || clean.startsWith("fd") || clean.startsWith("fe8") || clean.startsWith("fe9") || clean.startsWith("fea") || clean.startsWith("feb") || clean.startsWith("::ffff:")) {
      return true;
    }
  }
  if (/^\d+\.\d+\.\d+\.\d+$/.test(clean)) {
    return PRIVATE_IPV4_PATTERNS.some((pattern) => pattern.test(clean));
  }
  if (/^\d+$/.test(clean)) {
    return true;
  }
  return false;
}
function validatePublicHttpUrl(rawInput, options) {
  const trimmed = String(rawInput || "").trim();
  if (!trimmed) {
    return { ok: false, error: "URL is required" };
  }
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `${"https"}://${trimmed}`;
  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    return { ok: false, error: "Invalid URL format" };
  }
  if (parsed.protocol !== "https:" && !(parsed.protocol === "http:")) {
    return { ok: false, error: "Only HTTP/HTTPS URLs are supported" };
  }
  if (parsed.username || parsed.password) {
    return { ok: false, error: "Credentials in URL are not allowed" };
  }
  if (parsed.port && parsed.port !== "80" && parsed.port !== "443") {
    return { ok: false, error: "Non-standard ports are not allowed for public store URLs" };
  }
  if (isPrivateOrReservedHostname(parsed.hostname)) {
    return { ok: false, error: "Private, loopback, or internal network addresses are forbidden" };
  }
  if (!parsed.hostname.includes(".")) {
    return { ok: false, error: "A valid public domain name is required" };
  }
  parsed.hash = "";
  return {
    ok: true,
    url: parsed,
    normalizedUrl: parsed.toString(),
    origin: parsed.origin
  };
}
function detectStoreSourceUrl(rawInput) {
  const checked = validatePublicHttpUrl(rawInput);
  if (!checked.ok) {
    return {
      valid: false,
      normalizedUrl: String(rawInput || "").trim(),
      origin: "",
      hostname: "",
      platform: "generic",
      platformLabel: "Storefront",
      supportedDirect: false,
      urlKind: "unknown",
      reason: checked.error
    };
  }
  const { url, normalizedUrl, origin } = checked;
  const hostname = url.hostname.toLowerCase();
  if (SHOPIFY_HOST_RE.test(hostname)) {
    const isProduct = /\/products\/[^/?#]+/i.test(`${url.pathname}${url.search}`);
    return {
      valid: true,
      normalizedUrl,
      origin,
      hostname,
      platform: "shopify",
      platformLabel: "Shopify",
      supportedDirect: true,
      urlKind: isProduct ? "product" : "store"
    };
  }
  for (const rule of UNSUPPORTED_MARKETPLACE_RULES) {
    if (rule.hostPattern.test(hostname)) {
      return {
        valid: true,
        normalizedUrl,
        origin,
        hostname,
        platform: "unsupported",
        platformLabel: rule.label,
        supportedDirect: false,
        urlKind: "store"
      };
    }
  }
  const looksLikeProduct = /\/(?:products?|item|shop|goods)\/[^/?#]+\/?$/i.test(url.pathname);
  return {
    valid: true,
    normalizedUrl,
    origin,
    hostname,
    platform: "generic",
    platformLabel: "Shopify / WooCommerce",
    supportedDirect: true,
    urlKind: looksLikeProduct ? "product" : "store"
  };
}
function computeTransformedPrice(basePrice, config) {
  const safeBase = Number.isFinite(basePrice) && basePrice > 0 ? basePrice : 0;
  const multiplier = Number.isFinite(config.priceMultiplier) && config.priceMultiplier > 0 ? config.priceMultiplier : 1;
  const fixed = Number.isFinite(config.fixedMarkup) ? config.fixedMarkup : 0;
  const result = Math.max(0, safeBase * multiplier + fixed);
  return Math.round(result * 100) / 100;
}
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const { locale } = useI18n();
    useRoute();
    const toast = useToast();
    const { localePath } = useLocaleRouter();
    const copy = computed(() => resolveShoparkMigratorCopy(locale.value));
    useSeoMeta({
      title: () => copy.value.seoTitle,
      robots: "noindex, nofollow"
    });
    const { data: storesData } = useFetch(
      "/api/shopark/stores",
      {
        server: false,
        lazy: true,
        query: { page: 1, limit: 50 }
      },
      "$txkDp1LXMm"
      /* nuxt-injected */
    );
    const sourceUrl = ref("");
    const ownershipConfirmed = ref(false);
    const consentError = ref("");
    const inspecting = ref(false);
    const inspectResult = ref(null);
    const activeCollection = ref("all");
    const productKeyword = ref("");
    const selectedIds = ref(/* @__PURE__ */ new Set());
    const config = reactive({
      priceMultiplier: 1,
      fixedMarkup: 0,
      compareAtMultiplier: 1.2,
      defaultStock: 50,
      syncCollections: true,
      dedupeBySkuOrSlug: true,
      titlePrefix: ""
    });
    const selectedOwnedDomain = ref("");
    const shoparkSiteUrl = ref("");
    const shoparkToken = ref("");
    const testingShopark = ref(false);
    const shoparkCheck = ref(null);
    const executing = ref(false);
    const progressDone = ref(0);
    const executeResult = ref(null);
    const ownedStoreOptions = computed(() => {
      var _a, _b, _c;
      const list = ((_c = (_b = (_a = storesData.value) == null ? void 0 : _a.data) == null ? void 0 : _b.list) != null ? _c : []).filter((item) => Boolean(item.domain));
      if (!list.length) return [];
      return [
        ...list.map((item) => ({
          label: `${item.name} (${item.domain})`,
          value: `https://${item.domain}`
        })),
        { label: copy.value.selectOwnedStoreManual, value: "__manual__" }
      ];
    });
    watch(ownedStoreOptions, (options) => {
      var _a;
      if (!shoparkSiteUrl.value && options.length > 1 && ((_a = options[0]) == null ? void 0 : _a.value) && options[0].value !== "__manual__") {
        selectedOwnedDomain.value = options[0].value;
        shoparkSiteUrl.value = options[0].value;
      }
    }, { immediate: true });
    watch(selectedOwnedDomain, (val) => {
      if (val && val !== "__manual__") {
        shoparkSiteUrl.value = val;
      }
    });
    const liveDetected = computed(() => detectStoreSourceUrl(sourceUrl.value));
    const activeStage = computed(() => {
      if (executeResult.value) return 3;
      if (inspectResult.value && inspectResult.value.products.length > 0) return 2;
      return 1;
    });
    const filteredProducts = computed(() => {
      var _a;
      const all = ((_a = inspectResult.value) == null ? void 0 : _a.products) || [];
      const kw = productKeyword.value.trim().toLowerCase();
      return all.filter((prod) => {
        if (activeCollection.value !== "all" && !prod.collectionHandles.includes(activeCollection.value)) {
          return false;
        }
        if (!kw) return true;
        return prod.title.toLowerCase().includes(kw) || prod.handle.toLowerCase().includes(kw) || prod.tags.some((t) => t.toLowerCase().includes(kw)) || prod.variants.some((v) => v.sku.toLowerCase().includes(kw));
      });
    });
    const allFilteredSelected = computed(() => filteredProducts.value.length > 0 && filteredProducts.value.every((prod) => selectedIds.value.has(prod.sourceProductId)));
    const selectedProductsList = computed(() => {
      var _a;
      return (((_a = inspectResult.value) == null ? void 0 : _a.products) || []).filter((prod) => selectedIds.value.has(prod.sourceProductId));
    });
    const canStartMigration = computed(() => ownershipConfirmed.value && selectedProductsList.value.length > 0 && !executing.value && Boolean(shoparkSiteUrl.value.trim() && shoparkToken.value.trim()));
    const shoparkAdminLink = computed(() => {
      var _a;
      const firstWithUrl = (_a = executeResult.value) == null ? void 0 : _a.products.find((p) => p.shoparkApprovalUrl);
      if (firstWithUrl == null ? void 0 : firstWithUrl.shoparkApprovalUrl) return firstWithUrl.shoparkApprovalUrl;
      if (!shoparkSiteUrl.value.trim()) return "";
      const checked = detectStoreSourceUrl(shoparkSiteUrl.value);
      return checked.valid ? `${checked.origin}/admin#/product/index` : "";
    });
    function extractErrorMessage(error, fallback) {
      var _a, _b;
      if (error && typeof error === "object") {
        const err = error;
        return ((_a = err.data) == null ? void 0 : _a.statusMessage) || ((_b = err.data) == null ? void 0 : _b.message) || err.statusMessage || err.message || fallback;
      }
      return fallback;
    }
    function computeDraftPrice(basePrice) {
      return computeTransformedPrice(basePrice, config);
    }
    function selectFilteredProducts() {
      const next = new Set(selectedIds.value);
      for (const prod of filteredProducts.value) next.add(prod.sourceProductId);
      selectedIds.value = next;
    }
    function clearSelectedProducts() {
      selectedIds.value = /* @__PURE__ */ new Set();
    }
    async function handleInspect() {
      if (!sourceUrl.value.trim() || inspecting.value) return;
      if (!ownershipConfirmed.value) {
        consentError.value = copy.value.ownershipConsentRequired;
        return;
      }
      consentError.value = "";
      inspecting.value = true;
      executeResult.value = null;
      activeCollection.value = "all";
      try {
        const res = await $fetch("/api/shopark/migrator/inspect", {
          method: "POST",
          body: {
            url: sourceUrl.value.trim(),
            maxProducts: 120,
            ownershipConfirmed: true
          }
        });
        inspectResult.value = res.data;
        selectedIds.value = new Set(res.data.products.map((p) => p.sourceProductId));
      } catch (error) {
        toast.add({ title: extractErrorMessage(error, "Failed to inspect store"), color: "error" });
      } finally {
        inspecting.value = false;
      }
    }
    async function handleTestShopark() {
      if (!shoparkSiteUrl.value.trim() || !shoparkToken.value.trim() || testingShopark.value) return;
      testingShopark.value = true;
      try {
        const res = await $fetch("/api/shopark/migrator/check-shopark", {
          method: "POST",
          body: {
            siteUrl: shoparkSiteUrl.value.trim(),
            agentToken: shoparkToken.value.trim()
          }
        });
        shoparkCheck.value = res.data;
        if (res.data.connected && typeof sessionStorage !== "undefined") {
          sessionStorage.setItem("shopark_migrator_target_url", res.data.siteUrl);
        }
      } catch (error) {
        toast.add({ title: extractErrorMessage(error, "Connection check failed"), color: "error" });
      } finally {
        testingShopark.value = false;
      }
    }
    async function handleStartMigration() {
      var _a;
      if (!canStartMigration.value || !inspectResult.value) return;
      executing.value = true;
      progressDone.value = 0;
      const allSelected = selectedProductsList.value;
      const chunkSize = 25;
      const aggregated = {
        summary: {
          totalProducts: allSelected.length,
          shoparkSucceeded: 0,
          shoparkFailed: 0,
          collectionsSucceeded: 0,
          collectionsFailed: 0
        },
        products: [],
        collections: []
      };
      const collectionsByHandle = /* @__PURE__ */ new Map();
      try {
        for (let offset = 0; offset < allSelected.length; offset += chunkSize) {
          const chunk = allSelected.slice(offset, offset + chunkSize);
          const relevantCollections = inspectResult.value.collections.filter((col) => chunk.some((prod) => prod.collectionHandles.includes(col.handle)));
          const res = await $fetch("/api/shopark/migrator/execute", {
            method: "POST",
            body: {
              products: chunk,
              collections: relevantCollections,
              config: { ...config },
              ownershipConfirmed: true,
              shopark: {
                siteUrl: shoparkSiteUrl.value.trim(),
                agentToken: shoparkToken.value.trim()
              }
            }
          });
          aggregated.summary.shoparkSucceeded += res.data.summary.shoparkSucceeded;
          aggregated.summary.shoparkFailed += res.data.summary.shoparkFailed;
          aggregated.products.push(...res.data.products);
          for (const colItem of res.data.collections) {
            const prev = collectionsByHandle.get(colItem.handle);
            collectionsByHandle.set(colItem.handle, {
              ...colItem,
              boundProductCount: Math.max((_a = prev == null ? void 0 : prev.boundProductCount) != null ? _a : 0, colItem.boundProductCount)
            });
          }
          progressDone.value = Math.min(allSelected.length, offset + chunk.length);
        }
        aggregated.collections = [...collectionsByHandle.values()];
        aggregated.summary.collectionsSucceeded = aggregated.collections.filter((item) => item.ok).length;
        aggregated.summary.collectionsFailed = aggregated.collections.filter((item) => !item.ok).length;
        executeResult.value = aggregated;
        toast.add({ title: copy.value.resultSummaryTitle, color: "success" });
      } catch (error) {
        toast.add({ title: extractErrorMessage(error, "Migration failed"), color: "error" });
      } finally {
        executing.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      const _component_ShoparkConsoleHeader = __nuxt_component_0;
      const _component_UButton = _sfc_main$Y;
      const _component_UIcon = _sfc_main$11;
      const _component_UBadge = _sfc_main$S;
      const _component_UInput = _sfc_main$E;
      const _component_UAlert = _sfc_main$A;
      const _component_USelect = _sfc_main$v;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_ShoparkConsoleHeader, {
        title: copy.value.pageTitle,
        subtitle: copy.value.pageSubtitle
      }, {
        actions: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "outline",
              size: "md",
              icon: "ph:storefront-bold",
              class: "rounded-full font-bold",
              to: unref(localePath)("/user/stores")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(copy.value.backToStores)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(copy.value.backToStores), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UButton, {
                color: "neutral",
                variant: "outline",
                size: "md",
                icon: "ph:storefront-bold",
                class: "rounded-full font-bold",
                to: unref(localePath)("/user/stores")
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(copy.value.backToStores), 1)
                ]),
                _: 1
              }, 8, ["to"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="grid gap-3 sm:grid-cols-3"><!--[-->`);
      ssrRenderList([copy.value.step1Title, copy.value.step2Title, copy.value.step3Title], (stepLabel, idx) => {
        _push(`<div class="${ssrRenderClass([activeStage.value >= idx + 1 ? "border-blue-200 bg-blue-50/80 text-blue-700" : "border-slate-200 bg-white text-slate-500", "flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-xs font-bold transition"])}">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: activeStage.value > idx + 1 ? "ph:check-circle-fill" : "ph:circle-dashed-duotone",
          class: "h-4 w-4 shrink-0"
        }, null, _parent));
        _push(`<span class="truncate">${ssrInterpolate(stepLabel)}</span></div>`);
      });
      _push(`<!--]--></div><div class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 space-y-4"><div class="flex flex-wrap items-center justify-between gap-2"><label class="text-sm font-bold text-slate-900">${ssrInterpolate(copy.value.urlInputLabel)}</label>`);
      if (liveDetected.value.valid) {
        _push(ssrRenderComponent(_component_UBadge, {
          color: liveDetected.value.supportedDirect ? "success" : "warning",
          variant: "subtle",
          size: "sm"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(liveDetected.value.platformLabel)}`);
            } else {
              return [
                createTextVNode(toDisplayString(liveDetected.value.platformLabel), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="flex flex-col gap-3 sm:flex-row">`);
      _push(ssrRenderComponent(_component_UInput, {
        modelValue: sourceUrl.value,
        "onUpdate:modelValue": ($event) => sourceUrl.value = $event,
        class: "flex-1",
        size: "lg",
        icon: "ph:storefront-duotone",
        placeholder: copy.value.urlInputPlaceholder,
        onKeyup: handleInspect
      }, null, _parent));
      _push(ssrRenderComponent(_component_UButton, {
        color: "primary",
        size: "lg",
        icon: "ph:magnifying-glass-bold",
        class: "rounded-xl font-bold",
        loading: inspecting.value,
        disabled: !sourceUrl.value.trim(),
        onClick: handleInspect
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(inspecting.value ? copy.value.inspectingAction : copy.value.inspectAction)}`);
          } else {
            return [
              createTextVNode(toDisplayString(inspecting.value ? copy.value.inspectingAction : copy.value.inspectAction), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><label class="flex cursor-pointer items-start gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 text-xs leading-5 text-slate-600"><input${ssrIncludeBooleanAttr(Array.isArray(ownershipConfirmed.value) ? ssrLooseContain(ownershipConfirmed.value, null) : ownershipConfirmed.value) ? " checked" : ""} type="checkbox" class="mt-0.5 h-3.5 w-3.5 shrink-0 rounded accent-blue-600"><span>${ssrInterpolate(copy.value.ownershipConsentLabel)}</span></label>`);
      if (consentError.value) {
        _push(`<p class="text-xs font-semibold text-rose-600">${ssrInterpolate(consentError.value)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<p class="text-xs leading-5 text-slate-500">${ssrInterpolate(copy.value.scopeHint)}</p>`);
      if (inspectResult.value && inspectResult.value.source.platform === "woocommerce") {
        _push(ssrRenderComponent(_component_UAlert, {
          color: "warning",
          variant: "subtle",
          icon: "ph:info-duotone",
          description: copy.value.wooSingleItemNotice
        }, null, _parent));
      } else if (((_a = inspectResult.value) == null ? void 0 : _a.hint) === "unsupported_platform") {
        _push(ssrRenderComponent(_component_UAlert, {
          color: "warning",
          variant: "subtle",
          icon: "ph:warning-duotone",
          description: copy.value.unsupportedPlatformNotice
        }, null, _parent));
      } else if (((_b = inspectResult.value) == null ? void 0 : _b.hint) === "open_api_unavailable") {
        _push(ssrRenderComponent(_component_UAlert, {
          color: "warning",
          variant: "subtle",
          icon: "ph:warning-circle-duotone",
          description: copy.value.openApiUnavailableNotice
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (inspectResult.value && inspectResult.value.products.length > 0) {
        _push(`<div class="grid gap-6 lg:grid-cols-12"><div class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7 space-y-4"><div class="flex flex-wrap items-center justify-between gap-2"><div><h2 class="text-base font-black text-slate-900">${ssrInterpolate(inspectResult.value.storeTitle)}</h2><p class="text-xs text-slate-500">${ssrInterpolate(copy.value.selectedSummary.replace("{selected}", String(selectedIds.value.size)).replace("{total}", String(inspectResult.value.products.length)))}</p></div><div class="flex items-center gap-2">`);
        _push(ssrRenderComponent(_component_UButton, {
          color: "neutral",
          variant: "soft",
          size: "xs",
          onClick: selectFilteredProducts
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(copy.value.selectAll)}`);
            } else {
              return [
                createTextVNode(toDisplayString(copy.value.selectAll), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_UButton, {
          color: "neutral",
          variant: "ghost",
          size: "xs",
          onClick: clearSelectedProducts
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(copy.value.clearSelection)}`);
            } else {
              return [
                createTextVNode(toDisplayString(copy.value.clearSelection), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div>`);
        if (inspectResult.value.collections.length > 0) {
          _push(`<div class="flex flex-wrap gap-1.5"><button type="button" class="${ssrRenderClass([activeCollection.value === "all" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200", "rounded-full px-3 py-1 text-xs font-semibold transition"])}">${ssrInterpolate(copy.value.allCollections)} (${ssrInterpolate(inspectResult.value.products.length)}) </button><!--[-->`);
          ssrRenderList(inspectResult.value.collections, (col) => {
            _push(`<button type="button" class="${ssrRenderClass([activeCollection.value === col.handle ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200", "rounded-full px-3 py-1 text-xs font-semibold transition"])}">${ssrInterpolate(col.title)} (${ssrInterpolate(col.productCount)}) </button>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(ssrRenderComponent(_component_UInput, {
          modelValue: productKeyword.value,
          "onUpdate:modelValue": ($event) => productKeyword.value = $event,
          size: "sm",
          icon: "ph:funnel-simple",
          placeholder: copy.value.searchProductsPlaceholder
        }, null, _parent));
        _push(`<div class="max-h-[460px] overflow-y-auto rounded-2xl border border-slate-100"><table class="w-full text-left text-xs"><thead class="sticky top-0 z-10 bg-slate-50 text-slate-500"><tr class="border-b border-slate-100"><th class="w-9 py-2.5 pl-3"><input type="checkbox" class="rounded accent-blue-600"${ssrIncludeBooleanAttr(allFilteredSelected.value) ? " checked" : ""}></th><th class="py-2.5 pr-3">${ssrInterpolate(copy.value.colProduct)}</th><th class="py-2.5 pr-3">${ssrInterpolate(copy.value.colVariants)}</th><th class="py-2.5 pr-3">${ssrInterpolate(copy.value.colSourcePrice)}</th><th class="py-2.5 pr-3 text-right">${ssrInterpolate(copy.value.colTargetPrice)}</th></tr></thead><tbody><!--[-->`);
        ssrRenderList(filteredProducts.value, (prod) => {
          _push(`<tr class="cursor-pointer border-b border-slate-100 last:border-0 hover:bg-slate-50/70"><td class="py-2.5 pl-3"><input type="checkbox" class="rounded accent-blue-600"${ssrIncludeBooleanAttr(selectedIds.value.has(prod.sourceProductId)) ? " checked" : ""}></td><td class="py-2.5 pr-3"><div class="flex items-center gap-2.5">`);
          if (prod.mainImageUrl) {
            _push(`<img${ssrRenderAttr("src", prod.mainImageUrl)}${ssrRenderAttr("alt", prod.title)} class="h-10 w-10 shrink-0 rounded-lg border border-slate-100 object-cover" loading="lazy">`);
          } else {
            _push(`<div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100">`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: "ph:image-duotone",
              class: "h-4 w-4 text-slate-400"
            }, null, _parent));
            _push(`</div>`);
          }
          _push(`<div class="min-w-0"><div class="line-clamp-1 font-semibold text-slate-900">${ssrInterpolate(prod.title)}</div><div class="mt-0.5 line-clamp-1 text-[11px] text-slate-400">${ssrInterpolate(prod.collectionHandles.join(", ") || prod.handle)}</div></div></div></td><td class="py-2.5 pr-3 text-slate-600">${ssrInterpolate(prod.variants.length)}</td><td class="py-2.5 pr-3 font-mono text-slate-500">${ssrInterpolate(prod.currency)} ${ssrInterpolate(prod.priceMin.toFixed(2))}</td><td class="py-2.5 pr-3 text-right font-mono font-bold text-blue-600">${ssrInterpolate(computeDraftPrice(prod.priceMin).toFixed(2))}</td></tr>`);
        });
        _push(`<!--]--></tbody></table></div></div><div class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 space-y-5"><div class="space-y-3"><div class="text-sm font-black text-slate-900">${ssrInterpolate(copy.value.pricingSectionTitle)}</div><div class="grid grid-cols-2 gap-3"><div><label class="mb-1 block text-xs text-slate-500">${ssrInterpolate(copy.value.priceMultiplierLabel)}</label>`);
        _push(ssrRenderComponent(_component_UInput, {
          modelValue: config.priceMultiplier,
          "onUpdate:modelValue": ($event) => config.priceMultiplier = $event,
          modelModifiers: { number: true },
          type: "number",
          step: "0.05",
          min: "0.01",
          size: "sm"
        }, null, _parent));
        _push(`</div><div><label class="mb-1 block text-xs text-slate-500">${ssrInterpolate(copy.value.fixedMarkupLabel)}</label>`);
        _push(ssrRenderComponent(_component_UInput, {
          modelValue: config.fixedMarkup,
          "onUpdate:modelValue": ($event) => config.fixedMarkup = $event,
          modelModifiers: { number: true },
          type: "number",
          step: "1",
          size: "sm"
        }, null, _parent));
        _push(`</div><div><label class="mb-1 block text-xs text-slate-500">${ssrInterpolate(copy.value.compareAtMultiplierLabel)}</label>`);
        _push(ssrRenderComponent(_component_UInput, {
          modelValue: config.compareAtMultiplier,
          "onUpdate:modelValue": ($event) => config.compareAtMultiplier = $event,
          modelModifiers: { number: true },
          type: "number",
          step: "0.05",
          min: "1",
          size: "sm"
        }, null, _parent));
        _push(`</div><div><label class="mb-1 block text-xs text-slate-500">${ssrInterpolate(copy.value.defaultStockLabel)}</label>`);
        _push(ssrRenderComponent(_component_UInput, {
          modelValue: config.defaultStock,
          "onUpdate:modelValue": ($event) => config.defaultStock = $event,
          modelModifiers: { number: true },
          type: "number",
          min: "0",
          size: "sm"
        }, null, _parent));
        _push(`</div></div><label class="flex items-center gap-2 text-xs text-slate-700"><input${ssrIncludeBooleanAttr(Array.isArray(config.syncCollections) ? ssrLooseContain(config.syncCollections, null) : config.syncCollections) ? " checked" : ""} type="checkbox" class="rounded accent-blue-600"><span>${ssrInterpolate(copy.value.syncCollectionsLabel)}</span></label><label class="flex items-center gap-2 text-xs text-slate-700"><input${ssrIncludeBooleanAttr(Array.isArray(config.dedupeBySkuOrSlug) ? ssrLooseContain(config.dedupeBySkuOrSlug, null) : config.dedupeBySkuOrSlug) ? " checked" : ""} type="checkbox" class="rounded accent-blue-600"><span>${ssrInterpolate(copy.value.dedupeLabel)}</span></label></div><div class="space-y-3 border-t border-slate-100 pt-4"><div class="flex items-center justify-between"><span class="text-sm font-black text-slate-900">${ssrInterpolate(copy.value.shoparkConfigTitle)}</span>`);
        _push(ssrRenderComponent(_component_UButton, {
          color: "neutral",
          variant: "soft",
          size: "xs",
          icon: "ph:plugs-connected",
          loading: testingShopark.value,
          disabled: !shoparkSiteUrl.value.trim() || !shoparkToken.value.trim(),
          onClick: handleTestShopark
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(testingShopark.value ? copy.value.testingConnectionAction : copy.value.testConnectionAction)}`);
            } else {
              return [
                createTextVNode(toDisplayString(testingShopark.value ? copy.value.testingConnectionAction : copy.value.testConnectionAction), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
        if (ownedStoreOptions.value.length > 0) {
          _push(`<div><label class="mb-1 block text-xs text-slate-500">${ssrInterpolate(copy.value.selectOwnedStoreLabel)}</label>`);
          _push(ssrRenderComponent(_component_USelect, {
            modelValue: selectedOwnedDomain.value,
            "onUpdate:modelValue": ($event) => selectedOwnedDomain.value = $event,
            size: "sm",
            class: "w-full",
            items: ownedStoreOptions.value
          }, null, _parent));
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div><label class="mb-1 block text-xs text-slate-500">${ssrInterpolate(copy.value.shoparkSiteUrlLabel)}</label>`);
        _push(ssrRenderComponent(_component_UInput, {
          modelValue: shoparkSiteUrl.value,
          "onUpdate:modelValue": ($event) => shoparkSiteUrl.value = $event,
          size: "sm",
          icon: "ph:globe-duotone",
          placeholder: copy.value.shoparkSiteUrlPlaceholder
        }, null, _parent));
        _push(`</div><div><label class="mb-1 block text-xs text-slate-500">${ssrInterpolate(copy.value.shoparkTokenLabel)}</label>`);
        _push(ssrRenderComponent(_component_UInput, {
          modelValue: shoparkToken.value,
          "onUpdate:modelValue": ($event) => shoparkToken.value = $event,
          type: "password",
          size: "sm",
          icon: "ph:key-duotone",
          placeholder: copy.value.shoparkTokenPlaceholder
        }, null, _parent));
        _push(`</div>`);
        if (shoparkCheck.value) {
          _push(`<div class="${ssrRenderClass([shoparkCheck.value.connected ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800", "rounded-xl px-3 py-2 text-xs"])}">${ssrInterpolate(shoparkCheck.value.connected ? copy.value.connectionVerified.replace("{name}", shoparkCheck.value.storeName).replace("{currency}", shoparkCheck.value.currency).replace("{collections}", String(shoparkCheck.value.existingCollectionCount)) : shoparkCheck.value.error)}</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
        _push(ssrRenderComponent(_component_UButton, {
          block: "",
          color: "primary",
          size: "lg",
          class: "rounded-xl font-bold",
          icon: "ph:paper-plane-tilt-fill",
          loading: executing.value,
          disabled: !canStartMigration.value,
          onClick: handleStartMigration
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(executing.value ? copy.value.migratingProgress.replace("{done}", String(progressDone.value)).replace("{total}", String(selectedProductsList.value.length)) : copy.value.startMigrationAction.replace("{count}", String(selectedProductsList.value.length)))}`);
            } else {
              return [
                createTextVNode(toDisplayString(executing.value ? copy.value.migratingProgress.replace("{done}", String(progressDone.value)).replace("{total}", String(selectedProductsList.value.length)) : copy.value.startMigrationAction.replace("{count}", String(selectedProductsList.value.length))), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div>`);
      } else if (!inspectResult.value && !inspecting.value) {
        _push(`<div class="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center"><div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:arrows-left-right-duotone",
          class: "h-6 w-6"
        }, null, _parent));
        _push(`</div><p class="mt-3 max-w-lg text-sm text-slate-500">${ssrInterpolate(copy.value.emptyPreviewHint)}</p></div>`);
      } else {
        _push(`<!---->`);
      }
      if (executeResult.value) {
        _push(`<div class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 space-y-4"><div class="flex flex-wrap items-center justify-between gap-3"><h2 class="text-base font-black text-slate-900">${ssrInterpolate(copy.value.resultSummaryTitle)}</h2>`);
        if (shoparkAdminLink.value) {
          _push(ssrRenderComponent(_component_UButton, {
            color: "primary",
            variant: "soft",
            size: "sm",
            icon: "ph:arrow-square-out",
            to: shoparkAdminLink.value,
            target: "_blank"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(copy.value.openShoparkAdmin)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(copy.value.openShoparkAdmin), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="grid gap-3 sm:grid-cols-2"><div class="rounded-2xl bg-slate-50 p-4"><div class="text-xs text-slate-500">${ssrInterpolate(copy.value.statShoparkProducts)}</div><div class="mt-1 text-2xl font-black text-emerald-600">${ssrInterpolate(executeResult.value.summary.shoparkSucceeded)} `);
        if (executeResult.value.summary.shoparkFailed) {
          _push(`<span class="text-xs font-normal text-rose-500"> (${ssrInterpolate(executeResult.value.summary.shoparkFailed)} failed) </span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div><div class="rounded-2xl bg-slate-50 p-4"><div class="text-xs text-slate-500">${ssrInterpolate(copy.value.statShoparkCollections)}</div><div class="mt-1 text-2xl font-black text-blue-600">${ssrInterpolate(executeResult.value.summary.collectionsSucceeded)}</div></div></div><div class="max-h-72 overflow-y-auto rounded-2xl border border-slate-100"><table class="w-full text-left text-xs"><tbody><!--[-->`);
        ssrRenderList(executeResult.value.products, (item) => {
          _push(`<tr class="border-b border-slate-100 last:border-0"><td class="py-2.5 pl-3 pr-3 font-medium text-slate-900">${ssrInterpolate(item.title)}</td><td class="py-2.5 pr-3 text-right"><div class="inline-flex items-center gap-1.5">`);
          if (item.shoparkOk) {
            _push(ssrRenderComponent(_component_UBadge, {
              color: "success",
              variant: "subtle",
              size: "xs"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(copy.value.statusDraftSaved)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(copy.value.statusDraftSaved), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          if (item.error) {
            _push(ssrRenderComponent(_component_UBadge, {
              color: "error",
              variant: "subtle",
              size: "xs"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(item.error)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(item.error), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(`</div></td></tr>`);
        });
        _push(`<!--]--></tbody></table></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/shopark/pages/user/migrator/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-Bi1WuFwD.mjs.map
