import { defineComponent, computed, mergeProps, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import { useRoute } from 'vue-router';
import _sfc_main$1 from './AssistantPanel-5aajMuKg.mjs';
import { u as useShoparkConsoleCopy } from './useShoparkConsole-DZjRQOJ4.mjs';
import { at as useFetch, bq as useSeoMeta } from './server.mjs';
import './ShoparkMcpElicitationCard-B6HuCv5V.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const { copy } = useShoparkConsoleCopy();
    const route = useRoute();
    const { data: storesData } = useFetch(
      "/api/shopark/stores",
      {
        server: false,
        lazy: true,
        query: { page: 1, limit: 50 }
      },
      "$D6DX8gMvCb"
      /* nuxt-injected */
    );
    const ownedStores = computed(() => {
      var _a, _b, _c;
      return (_c = (_b = (_a = storesData.value) == null ? void 0 : _a.data) == null ? void 0 : _b.list) != null ? _c : [];
    });
    const selectedStoreId = computed(() => {
      var _a;
      const raw = route.query.storeId;
      const queryId = Number(Array.isArray(raw) ? raw[0] : raw);
      if (Number.isInteger(queryId) && queryId > 0) return queryId;
      return (_a = ownedStores.value[0]) == null ? void 0 : _a.id;
    });
    useSeoMeta({
      title: () => copy.value.assistant.seoTitle,
      robots: "noindex, nofollow"
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, mergeProps({
        class: "min-h-[calc(100vh-148px)]",
        "store-id": selectedStoreId.value,
        stores: ownedStores.value
      }, _attrs), null, _parent));
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/shopark/pages/user/assistant/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-Cenw74ug.mjs.map
