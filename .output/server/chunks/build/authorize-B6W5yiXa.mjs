import { defineComponent, computed, ref, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { bq as useSeoMeta, ay as useRoute, u as useI18n } from './server.mjs';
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
import 'vue-router';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "authorize",
  __ssrInlineRender: true,
  setup(__props) {
    useSeoMeta({ robots: "noindex, nofollow" });
    const route = useRoute();
    const { locale } = useI18n();
    const isZh = computed(() => String(locale.value || "").startsWith("zh"));
    const clientId = computed(() => String(route.query.client_id || "hoxi-work").trim());
    const redirectUri = computed(() => String(route.query.redirect_uri || "").trim());
    computed(() => String(route.query.code_challenge || "").trim());
    computed(() => String(route.query.code_challenge_method || "S256").trim());
    computed(() => String(route.query.state || "").trim());
    computed(() => String(route.query.scope || "read draft").trim());
    const loading = ref(true);
    const submitting = ref(false);
    const errorMsg = ref("");
    const scopes = ref([]);
    const stores = ref([]);
    ref("");
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12" }, _attrs))}><div class="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><div class="mb-5"><p class="text-xs font-semibold uppercase tracking-wider text-slate-500"> ShopArk OAuth 2.1 </p><h1 class="mt-1 text-xl font-bold text-slate-900">${ssrInterpolate(isZh.value ? "\u786E\u8BA4\u6388\u6743\u5916\u90E8 MCP \u5BA2\u6237\u7AEF" : "Authorize MCP Client Access")}</h1><p class="mt-2 text-sm text-slate-600">${ssrInterpolate(isZh.value ? `\u5E94\u7528\u300C${clientId.value}\u300D\u8BF7\u6C42\u8BBF\u95EE\u60A8\u7684 ShopArk \u5E97\u94FA\u6570\u636E\u4E0E\u5DE5\u5177\u3002\u8BF7\u6838\u5BF9\u6743\u9650\u8303\u56F4\u540E\u624B\u52A8\u786E\u8BA4\u3002` : `Application "${clientId.value}" is requesting access to your ShopArk stores and MCP tools. Review the requested permissions before approving.`)}</p></div>`);
      if (loading.value) {
        _push(`<div class="py-8 text-center text-sm text-slate-500">${ssrInterpolate(isZh.value ? "\u6B63\u5728\u6821\u9A8C\u767B\u5F55\u6001\u4E0E\u6388\u6743\u4FE1\u606F\u2026" : "Verifying session and authorization request\u2026")}</div>`);
      } else if (errorMsg.value) {
        _push(`<div class="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">${ssrInterpolate(errorMsg.value)}</div>`);
      } else {
        _push(`<div class="space-y-4"><div class="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm space-y-2"><div class="flex items-center justify-between gap-2"><span class="text-slate-500">${ssrInterpolate(isZh.value ? "\u5BA2\u6237\u7AEF\u6807\u8BC6" : "Client ID")}</span><code class="font-mono text-xs font-semibold text-slate-900">${ssrInterpolate(clientId.value)}</code></div><div class="flex items-center justify-between gap-2"><span class="text-slate-500">${ssrInterpolate(isZh.value ? "\u6743\u9650\u8303\u56F4" : "Scopes")}</span><span class="font-mono text-xs text-slate-800">${ssrInterpolate(scopes.value.join(", "))}</span></div>`);
        if (redirectUri.value) {
          _push(`<div class="flex items-start justify-between gap-2"><span class="text-slate-500 shrink-0">${ssrInterpolate(isZh.value ? "\u56DE\u8C03\u5730\u5740" : "Redirect URI")}</span><span class="font-mono text-xs text-slate-700 break-all text-right">${ssrInterpolate(redirectUri.value)}</span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="pt-2 border-t border-slate-200"><span class="text-slate-500 block mb-1">${ssrInterpolate(isZh.value ? "\u53EF\u8BBF\u95EE\u5E97\u94FA" : "Authorized Stores")}</span>`);
        if (stores.value.length > 0) {
          _push(`<ul class="space-y-1"><!--[-->`);
          ssrRenderList(stores.value, (store) => {
            _push(`<li class="text-xs text-slate-800"> #${ssrInterpolate(store.id)} ${ssrInterpolate(store.name || store.domain || "")}</li>`);
          });
          _push(`<!--]--></ul>`);
        } else {
          _push(`<p class="text-xs text-amber-700">${ssrInterpolate(isZh.value ? "\u5F53\u524D\u8D26\u53F7\u6682\u65E0\u53EF\u6388\u6743\u7684\u5E97\u94FA\uFF0C\u8BF7\u5148\u521B\u5EFA\u6216\u7ED1\u5B9A\u5E97\u94FA\u3002" : "No stores found for this account. Create or bind a store first.")}</p>`);
        }
        _push(`</div></div><div class="flex items-center gap-3 pt-2"><button type="button" class="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"${ssrIncludeBooleanAttr(submitting.value) ? " disabled" : ""}>${ssrInterpolate(isZh.value ? "\u62D2\u7EDD" : "Deny")}</button><button type="button" class="flex-1 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50"${ssrIncludeBooleanAttr(submitting.value || stores.value.length === 0) ? " disabled" : ""}>${ssrInterpolate(submitting.value ? isZh.value ? "\u6388\u6743\u4E2D\u2026" : "Authorizing\u2026" : isZh.value ? "\u786E\u8BA4\u6388\u6743" : "Approve Access")}</button></div></div>`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/shopark/pages/oauth/authorize.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=authorize-B6W5yiXa.mjs.map
