import { u as useI18n, v as useLocaleRouter, bN as __nuxt_component_2$2 } from './server.mjs';
import { defineComponent, ref, watch, computed, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import { u as useShoparkCookieConsent } from './useShoparkCookieConsent-BMR_C_7U.mjs';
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
  __name: "ShoparkCookieBanner",
  __ssrInlineRender: true,
  setup(__props) {
    const { locale } = useI18n();
    useLocaleRouter();
    const {
      consentState,
      preferencesOpen
    } = useShoparkCookieConsent();
    const draftAnalytics = ref(false);
    const draftMarketing = ref(false);
    watch(preferencesOpen, (open) => {
      var _a, _b;
      if (open) {
        draftAnalytics.value = Boolean((_a = consentState.value) == null ? void 0 : _a.analytics);
        draftMarketing.value = Boolean((_b = consentState.value) == null ? void 0 : _b.marketing);
      }
    });
    const COPY_MAP = {
      zh: {
        title: "Cookie \u4E0E\u9690\u79C1\u504F\u597D",
        description: "\u6211\u4EEC\u4F7F\u7528\u4E25\u683C\u5FC5\u8981\u7684 Cookie \u4EE5\u4FDD\u969C\u767B\u5F55\u4F1A\u8BDD\u3001\u8BED\u8A00\u5207\u6362\u4E0E\u652F\u4ED8\u5B89\u5168\u3002\u5728\u60A8\u540C\u610F\u524D\uFF0C\u4E0D\u4F1A\u542F\u7528\u975E\u5FC5\u8981\u7684\u5206\u6790\u6216\u8425\u9500 Cookie\u3002\u8BE6\u89C1",
        cookiePolicy: "Cookie \u653F\u7B56",
        privacyPolicy: "\u9690\u79C1\u653F\u7B56",
        customize: "\u81EA\u5B9A\u4E49\u8BBE\u7F6E",
        essentialOnly: "\u4EC5\u4FDD\u7559\u5FC5\u8981 Cookie",
        acceptAll: "\u63A5\u53D7\u5168\u90E8",
        modalTitle: "\u7BA1\u7406 Cookie \u504F\u597D\u8BBE\u7F6E",
        modalSubtitle: "\u60A8\u53EF\u968F\u65F6\u6309\u7C7B\u522B\u5F00\u542F\u6216\u64A4\u56DE\u975E\u5FC5\u8981 Cookie \u6388\u6743\uFF0C\u4E0D\u5F71\u54CD\u6838\u5FC3\u8D26\u53F7\u4E0E\u8BA2\u9605\u529F\u80FD\u3002",
        alwaysActive: "\u59CB\u7EC8\u542F\u7528",
        essentialTitle: "\u4E25\u683C\u5FC5\u8981 Cookie",
        essentialDesc: "\u7528\u4E8E\u7EF4\u62A4\u767B\u5F55\u6001\u3001CSRF \u9632\u62A4\u3001\u7ED3\u8D26\u5B89\u5168\u4E0E\u8BED\u8A00\u504F\u597D\uFF0C\u65E0\u6CD5\u5173\u95ED\u3002",
        analyticsTitle: "\u6027\u80FD\u4E0E\u533F\u540D\u7EDF\u8BA1 Cookie",
        analyticsDesc: "\u5E2E\u52A9\u6211\u4EEC\u4E86\u89E3\u9875\u9762\u52A0\u8F7D\u4F53\u9A8C\u4E0E\u529F\u80FD\u4F7F\u7528\u60C5\u51B5\uFF0C\u4EE5\u6539\u8FDB\u4EA7\u54C1\u7A33\u5B9A\u6027\u3002",
        marketingTitle: "\u504F\u597D\u4E0E\u63A8\u5E7F Cookie",
        marketingDesc: "\u7528\u4E8E\u8861\u91CF\u5B98\u65B9\u6D3B\u52A8\u6765\u6E90\u6548\u679C\uFF0C\u9ED8\u8BA4\u5173\u95ED\uFF0C\u4EC5\u5728\u60A8\u660E\u786E\u542F\u7528\u540E\u751F\u6548\u3002",
        savePreferences: "\u4FDD\u5B58\u6211\u7684\u9009\u62E9",
        close: "\u5173\u95ED"
      },
      "zh-HK": {
        title: "Cookie \u8207\u79C1\u96B1\u504F\u597D",
        description: "\u6211\u5011\u4F7F\u7528\u56B4\u683C\u5FC5\u8981\u7684 Cookie \u4EE5\u4FDD\u969C\u767B\u5165\u6703\u8A71\u3001\u8A9E\u8A00\u5207\u63DB\u8207\u652F\u4ED8\u5B89\u5168\u3002\u5728\u60A8\u540C\u610F\u524D\uFF0C\u4E0D\u6703\u555F\u7528\u975E\u5FC5\u8981\u7684\u5206\u6790\u6216\u63A8\u5EE3 Cookie\u3002\u8A73\u898B",
        cookiePolicy: "Cookie \u653F\u7B56",
        privacyPolicy: "\u79C1\u96B1\u653F\u7B56",
        customize: "\u81EA\u8A02\u8A2D\u5B9A",
        essentialOnly: "\u50C5\u4FDD\u7559\u5FC5\u8981 Cookie",
        acceptAll: "\u63A5\u53D7\u5168\u90E8",
        modalTitle: "\u7BA1\u7406 Cookie \u504F\u597D\u8A2D\u5B9A",
        modalSubtitle: "\u60A8\u53EF\u96A8\u6642\u6309\u985E\u5225\u958B\u555F\u6216\u64A4\u56DE\u975E\u5FC5\u8981 Cookie \u6388\u6B0A\uFF0C\u4E0D\u5F71\u97FF\u6838\u5FC3\u5E33\u865F\u8207\u8A02\u95B1\u529F\u80FD\u3002",
        alwaysActive: "\u59CB\u7D42\u555F\u7528",
        essentialTitle: "\u56B4\u683C\u5FC5\u8981 Cookie",
        essentialDesc: "\u7528\u65BC\u7DAD\u6301\u767B\u5165\u72C0\u614B\u3001CSRF \u9632\u8B77\u3001\u7D50\u5E33\u5B89\u5168\u8207\u8A9E\u8A00\u504F\u597D\uFF0C\u7121\u6CD5\u95DC\u9589\u3002",
        analyticsTitle: "\u6548\u80FD\u8207\u7D71\u8A08 Cookie",
        analyticsDesc: "\u5354\u52A9\u6211\u5011\u4E86\u89E3\u9801\u9762\u8F09\u5165\u9AD4\u9A57\u8207\u529F\u80FD\u4F7F\u7528\u60C5\u6CC1\uFF0C\u4EE5\u6539\u5584\u7522\u54C1\u7A69\u5B9A\u6027\u3002",
        marketingTitle: "\u504F\u597D\u8207\u63A8\u5EE3 Cookie",
        marketingDesc: "\u7528\u65BC\u8861\u91CF\u5B98\u65B9\u6D3B\u52D5\u4F86\u6E90\u6548\u679C\uFF0C\u9810\u8A2D\u95DC\u9589\uFF0C\u50C5\u65BC\u60A8\u660E\u78BA\u555F\u7528\u5F8C\u751F\u6548\u3002",
        savePreferences: "\u5132\u5B58\u6211\u7684\u9078\u64C7",
        close: "\u95DC\u9589"
      },
      en: {
        title: "Cookie & Privacy Preferences",
        description: "We use strictly necessary cookies for authentication, locale preferences, and checkout security. Optional analytics or marketing cookies stay off unless you opt in. Read our",
        cookiePolicy: "Cookie Policy",
        privacyPolicy: "Privacy Policy",
        customize: "Customize",
        essentialOnly: "Essential Only",
        acceptAll: "Accept All",
        modalTitle: "Manage Cookie Preferences",
        modalSubtitle: "You can enable or withdraw consent for optional cookie categories at any time without affecting core account or billing functionality.",
        alwaysActive: "Always active",
        essentialTitle: "Strictly Necessary Cookies",
        essentialDesc: "Required for sign-in sessions, CSRF security, language routing, and payment flows.",
        analyticsTitle: "Analytics & Performance Cookies",
        analyticsDesc: "Help us understand page reliability and feature usage to improve ShopArk.",
        marketingTitle: "Preference & Attribution Cookies",
        marketingDesc: "Used to measure campaign attribution. Disabled by default unless you opt in.",
        savePreferences: "Save Preferences",
        close: "Close"
      },
      ru: {
        title: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0444\u0430\u0439\u043B\u043E\u0432 Cookie \u0438 \u043A\u043E\u043D\u0444\u0438\u0434\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0438",
        description: "\u041C\u044B \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u043C \u0441\u0442\u0440\u043E\u0433\u043E \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u044B\u0435 \u0444\u0430\u0439\u043B\u044B cookie \u0434\u043B\u044F \u0432\u0445\u043E\u0434\u0430 \u0432 \u0430\u043A\u043A\u0430\u0443\u043D\u0442, \u0432\u044B\u0431\u043E\u0440\u0430 \u044F\u0437\u044B\u043A\u0430 \u0438 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438 \u043E\u043F\u043B\u0430\u0442\u044B. \u0414\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 cookie \u043E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u044B \u0434\u043E \u0432\u0430\u0448\u0435\u0433\u043E \u0441\u043E\u0433\u043B\u0430\u0441\u0438\u044F. \u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435:",
        cookiePolicy: "\u041F\u043E\u043B\u0438\u0442\u0438\u043A\u0430 Cookie",
        privacyPolicy: "\u041F\u043E\u043B\u0438\u0442\u0438\u043A\u0430 \u043A\u043E\u043D\u0444\u0438\u0434\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0438",
        customize: "\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C",
        essentialOnly: "\u0422\u043E\u043B\u044C\u043A\u043E \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u044B\u0435",
        acceptAll: "\u041F\u0440\u0438\u043D\u044F\u0442\u044C \u0432\u0441\u0435",
        modalTitle: "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u0430\u043C\u0438 Cookie",
        modalSubtitle: "\u0412\u044B \u043C\u043E\u0436\u0435\u0442\u0435 \u0432 \u043B\u044E\u0431\u043E\u0439 \u043C\u043E\u043C\u0435\u043D\u0442 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0438\u043B\u0438 \u043E\u0442\u043E\u0437\u0432\u0430\u0442\u044C \u0441\u043E\u0433\u043B\u0430\u0441\u0438\u0435 \u043D\u0430 \u043D\u0435\u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 cookie.",
        alwaysActive: "\u0412\u0441\u0435\u0433\u0434\u0430 \u0430\u043A\u0442\u0438\u0432\u043D\u044B",
        essentialTitle: "\u0421\u0442\u0440\u043E\u0433\u043E \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u044B\u0435 Cookie",
        essentialDesc: "\u041E\u0431\u0435\u0441\u043F\u0435\u0447\u0438\u0432\u0430\u044E\u0442 \u0441\u0435\u0430\u043D\u0441 \u0432\u0445\u043E\u0434\u0430, \u0437\u0430\u0449\u0438\u0442\u0443 \u043E\u0442 CSRF, \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u044F\u0437\u044B\u043A\u0430 \u0438 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C \u043F\u043B\u0430\u0442\u0435\u0436\u0435\u0439.",
        analyticsTitle: "\u0410\u043D\u0430\u043B\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 Cookie",
        analyticsDesc: "\u041F\u043E\u043C\u043E\u0433\u0430\u044E\u0442 \u043E\u0446\u0435\u043D\u0438\u0432\u0430\u0442\u044C \u0441\u0442\u0430\u0431\u0438\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0438 \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u043E \u0440\u0430\u0431\u043E\u0442\u044B \u0441\u0435\u0440\u0432\u0438\u0441\u0430.",
        marketingTitle: "\u041C\u0430\u0440\u043A\u0435\u0442\u0438\u043D\u0433\u043E\u0432\u044B\u0435 Cookie",
        marketingDesc: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u044E\u0442\u0441\u044F \u0434\u043B\u044F \u043E\u0446\u0435\u043D\u043A\u0438 \u044D\u0444\u0444\u0435\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0438 \u043A\u0430\u043C\u043F\u0430\u043D\u0438\u0439. \u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u043E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u044B.",
        savePreferences: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",
        close: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C"
      }
    };
    computed(() => {
      const code = String(locale.value || "en");
      if (code in COPY_MAP) return COPY_MAP[code];
      return code.startsWith("zh") ? COPY_MAP.zh : COPY_MAP.en;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = __nuxt_component_2$2;
      _push(ssrRenderComponent(_component_ClientOnly, _attrs, {}, _parent));
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/shopark/components/ShoparkCookieBanner.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_6 = Object.assign(_sfc_main, { __name: "ShoparkCookieBanner" });

export { __nuxt_component_6 as default };
//# sourceMappingURL=ShoparkCookieBanner-Ds7Txc00.mjs.map
