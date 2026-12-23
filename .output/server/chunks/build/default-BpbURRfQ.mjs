import { _ as __nuxt_component_0 } from './EmailVerificationBanner-CWUJ18Ij.mjs';
import { d as useSettings, aH as useRequestURL, u as useI18n, v as useLocaleRouter, j as useAppConfig, bM as useRuntimeConfig, br as useSeoMeta, aE as useHead, ap as __nuxt_component_3$4, n as _sfc_main$11, aA as useRoute$1, am as navigateTo } from './server.mjs';
import __nuxt_component_3 from './ShoparkLanguageSwitcher-tk4S_n87.mjs';
import { defineComponent, computed, ref, watch, mergeProps, unref, withCtx, createVNode, openBlock, createBlock, toDisplayString, createCommentVNode, createTextVNode, defineAsyncComponent, useSSRContext } from 'vue';
import __nuxt_component_6 from './ShoparkCookieBanner-CZtOyMPy.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderClass, ssrRenderAttr, ssrInterpolate, ssrRenderStyle, ssrRenderList, ssrRenderSlot } from 'vue/server-renderer';
import { useRoute } from 'vue-router';
import { e as en, z as zh, a as zhHK, r as ru } from './zh-HK-BcjPCJon.mjs';
import { s as shoparkMarketplaceLocales } from './marketplace-KDEIPUrG.mjs';
import { u as useShoparkAuthLinks } from './useShoparkAuthLinks-BK2F3MRp.mjs';
import { u as useShoparkConsoleCopy } from './useShoparkConsole-B2sRKW1q.mjs';
import { u as useShoparkSiteName } from './useShoparkSiteName-DkHBQb_U.mjs';
import { u as useShoparkLogo } from './useShoparkLogo-CWqcFbLY.mjs';
import { u as useShoparkLaunch } from './useShoparkLaunch-D2zXlSXH.mjs';
import { u as useShoparkCookieConsent, C as CONSENT_MODE_BOOTSTRAP_SCRIPT } from './useShoparkCookieConsent-BMR_C_7U.mjs';
import { jo as localeDomainUrl } from '../nitro/nitro.mjs';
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

const SHOPARK_NET_DEFAULT_ICP = "\u7CA4ICP\u590715112246\u53F7-8";
const SHOPARK_MIIT_BEIAN_URL = "https://beian.miit.gov.cn/";
const isShoparkChinaFilingContext = (hostname, locale) => {
  const normalizedHost = String(hostname || "").trim().toLowerCase().replace(/:\d+$/, "");
  if (normalizedHost === "shopark.net" || normalizedHost === "www.shopark.net") {
    return true;
  }
  if (normalizedHost === "shopark.ai" || normalizedHost === "www.shopark.ai") {
    return false;
  }
  return String(locale || "").trim().toLowerCase() === "zh";
};
const resolveShoparkIcpNumber = (options) => {
  if (isShoparkChinaFilingContext(options.hostname, options.locale)) {
    return String(options.zhIcpSetting || options.icpSetting || SHOPARK_NET_DEFAULT_ICP).trim();
  }
  return String(options.icpSetting || "").trim();
};
const resolveShoparkPsbNumber = (options) => {
  if (isShoparkChinaFilingContext(options.hostname, options.locale)) {
    return String(options.zhPsbSetting || options.psbSetting || "").trim();
  }
  return String(options.psbSetting || "").trim();
};
const buildPsbBeianUrl = (psbNumber) => {
  const digits = String(psbNumber || "").replace(/\D+/g, "");
  return digits ? `https://beian.mps.gov.cn/#/query/webSearch?code=${digits}` : "https://beian.mps.gov.cn/#/query/webSearch";
};
const formatFooterCopyright = (rawSetting, fallbackCopy, currentYear = (/* @__PURE__ */ new Date()).getFullYear()) => {
  const base = String(rawSetting || "").trim() || String(fallbackCopy || "").trim() || "ShopArk. All rights reserved.";
  const prefixPattern = /^(?:copyright\s*)?(?:©|\(c\))?\s*(?:\d{4}(?:\s*[-–]\s*\d{4})?)?\s*/i;
  let body = base;
  let previous = "";
  while (body !== previous) {
    previous = body;
    const next = body.replace(prefixPattern, "").trim();
    if (next === body || !/^(?:copyright\b|©|\(c\))/i.test(body)) break;
    body = next;
  }
  body = body.replace(/\bShopArk\.com\b/gi, "ShopArk").trim();
  if (!body) {
    body = "ShopArk. All rights reserved.";
  }
  return `Copyright \xA9 ${currentYear} ${body}`;
};
const faviconUrl = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='256'%20height='256'%20viewBox='0%200%20256%20256'%3e%3crect%20width='256'%20height='256'%20rx='52'%20fill='%23246FE5'%20/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M46.1%20184.5L121.5%2054.5C124.1%2049.3%20131.9%2049.3%20134.5%2054.5L209.9%20184.5C215.1%20193.6%20208.6%20201.4%20199.5%20198.8L160.8%20187.5L146.5%20162.7C145.5%20161%20143.8%20160%20141.8%20160H114.2C112.2%20160%20110.5%20161%20109.5%20162.7L95.2%20187.5L56.5%20198.8C47.4%20201.4%2040.9%20193.6%2046.1%20184.5ZM125.4%2098.6C126.6%2096.5%20129.4%2096.5%20130.6%2098.6L149.2%20130.8C150.5%20133%20148.9%20135.8%20146.3%20135.8H109.7C107.1%20135.8%20105.5%20133%20106.8%20130.8L125.4%2098.6Z'%20fill='%23FFFFFF'%20/%3e%3c/svg%3e";
const useLocaleDomainSwitch = () => {
  const config = useRuntimeConfig();
  const route = useRoute$1();
  const requestUrl = useRequestURL();
  const getDomainUrl = (locale) => localeDomainUrl(route.fullPath, locale, {
    domainLocales: config.public.apayDomainLocales,
    localeDomains: config.public.apayLocaleDomains,
    protocol: config.public.apayPublicProtocol
  }, requestUrl.origin);
  const switchDomain = async (locale) => {
    const url = getDomainUrl(locale);
    if (!url) return false;
    await navigateTo(url, { external: true });
    return true;
  };
  return { getDomainUrl, switchDomain };
};
const __nuxt_component_4_lazy = defineAsyncComponent(() => import('./ShoparkLaunchChat-DtDqPUt1.mjs').then((c) => c.default || c));
const __nuxt_component_5_lazy = defineAsyncComponent(() => import('./ShoparkSupportWidget-6BI4VK1-.mjs').then((c) => c.default || c));
const DEFAULT_SHOPARK_OG_IMAGE = "/themes/shopark/og-cover.png";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "default",
  __ssrInlineRender: true,
  setup(__props) {
    const { getSetting } = useSettings();
    useShoparkCookieConsent();
    const requestUrl = useRequestURL();
    const { locale, mergeLocaleMessage, setLocale } = useI18n();
    const icpNumber = computed(() => resolveShoparkIcpNumber({
      hostname: requestUrl.hostname,
      locale: locale.value,
      zhIcpSetting: getSetting("zh_icp_number"),
      icpSetting: getSetting("icp_number")
    }));
    const psbBeianNumber = computed(() => resolveShoparkPsbNumber({
      hostname: requestUrl.hostname,
      locale: locale.value,
      zhPsbSetting: getSetting("zh_psb_beian_number"),
      psbSetting: getSetting("psb_beian_number")
    }));
    const psbBeianUrl = computed(() => buildPsbBeianUrl(psbBeianNumber.value));
    const { localePath } = useLocaleRouter();
    const route = useRoute();
    const { open: launchOpen } = useShoparkLaunch();
    const launchMounted = ref(false);
    watch(() => launchOpen.value || route.query.launch === "resume", (need) => {
      if (need) launchMounted.value = true;
    }, { immediate: true });
    const showFloatingLaunchBar = computed(() => {
      if (launchOpen.value) return false;
      const stripped = (route.path.replace(/^\/(?:zh-HK|zh|en|ru)(?=\/|$)/, "") || "/").replace(/\/$/, "") || "/";
      if (stripped.startsWith("/auth") || stripped.startsWith("/user")) return false;
      return true;
    });
    const { logoUrl, inverseLogoUrl, logoWidth, logoAlt } = useShoparkLogo();
    const appConfig = useAppConfig();
    const appVersion = computed(() => String(appConfig.appVersion || "").trim());
    const isScrolled = ref(false);
    const darkHeroPaths = /* @__PURE__ */ new Set([
      "/",
      "/page/migration",
      "/page/b2c-store",
      "/page/b2b-website",
      "/page/amazon-store",
      "/page/custom",
      "/page/wholesale",
      "/page/store-design",
      "/page/weidian",
      "/page/install",
      "/page/about",
      "/apps",
      "/themes",
      "/cases",
      "/solutions",
      "/blog",
      "/changelog"
    ]);
    const isHomePage = computed(() => {
      const currentPath = route.path.replace(/\/$/, "") || "/";
      const homePath = localePath("/").replace(/\/$/, "") || "/";
      return currentPath === homePath || route.name === "index" || String(route.name || "").startsWith("index___");
    });
    const hasDarkHero = computed(() => {
      if (isHomePage.value) return true;
      const strippedPath = (route.path.replace(/^\/(?:zh-HK|zh|en|ru)(?=\/|$)/, "") || "/").replace(/\/$/, "") || "/";
      return darkHeroPaths.has(strippedPath);
    });
    const isTransparentHeader = computed(() => {
      return hasDarkHero.value && !isScrolled.value && !isMobileMenuOpen.value;
    });
    mergeLocaleMessage("en", { shopark: en });
    mergeLocaleMessage("zh", { shopark: zh });
    mergeLocaleMessage("zh-HK", { shopark: zhHK });
    mergeLocaleMessage("ru", { shopark: ru });
    const isMobileMenuOpen = ref(false);
    const isMobileOpenStoreOpen = ref(false);
    const isMobileSolutionsOpen = ref(false);
    const activeDropdown = ref(null);
    const closeDropdownImmediately = () => {
      activeDropdown.value = null;
      isMobileMenuOpen.value = false;
    };
    const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
    const locales = [
      { code: "zh", name: "\u4E2D\u6587", fullName: "\u7B80\u4F53\u4E2D\u6587", englishName: "Simplified Chinese", flag: "\u{1F1E8}\u{1F1F3}", tag: "ZH" },
      { code: "zh-HK", name: "\u7E41\u4E2D", fullName: "\u9999\u6E2F\u7E41\u9AD4", englishName: "Traditional Chinese", flag: "\u{1F1ED}\u{1F1F0}", tag: "HK" },
      { code: "en", name: "EN", fullName: "English", englishName: "English (US)", flag: "\u{1F1FA}\u{1F1F8}", tag: "EN" },
      { code: "ru", name: "RU", fullName: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439", englishName: "Russian", flag: "\u{1F1F7}\u{1F1FA}", tag: "RU" }
    ];
    const marketplaceCopy = computed(() => shoparkMarketplaceLocales[locale.value in shoparkMarketplaceLocales ? locale.value : "zh"]);
    const marketplaceNavigation = computed(() => [
      { path: "/apps", label: marketplaceCopy.value.nav.apps },
      { path: "/themes", label: marketplaceCopy.value.nav.themes }
    ]);
    const { loggedIn, signInUrl, signUpUrl, consoleUrl } = useShoparkAuthLinks();
    const { copy: consoleCopy } = useShoparkConsoleCopy();
    const supportedLocales = new Set(locales.map((item) => item.code));
    const { switchDomain } = useLocaleDomainSwitch();
    useRuntimeConfig().public.apayDomainLocales;
    const switchLocale = async (newLocale) => {
      if (!supportedLocales.has(newLocale)) return;
      isMobileMenuOpen.value = false;
      if (await switchDomain(newLocale)) return;
      if (typeof localStorage !== "undefined") {
        localStorage.setItem("locale", newLocale);
      }
      await setLocale(newLocale);
    };
    watch(() => route.path, () => {
    });
    const { formatPageTitle } = useShoparkSiteName();
    useSeoMeta({
      ogImage: DEFAULT_SHOPARK_OG_IMAGE,
      ogImageWidth: 1200,
      ogImageHeight: 630,
      ogImageType: "image/png",
      ogImageAlt: "ShopArk \u2014 Global Storefront & AI Commerce Platform",
      twitterCard: "summary_large_image",
      twitterImage: DEFAULT_SHOPARK_OG_IMAGE
    });
    useHead({
      script: [{
        key: "shopark-consent-mode-default",
        innerHTML: CONSENT_MODE_BOOTSTRAP_SCRIPT
      }],
      link: [{
        key: "apay-site-favicon",
        rel: "icon",
        type: "image/svg+xml",
        sizes: "any",
        href: faviconUrl
      }],
      htmlAttrs: {
        class: "scroll-smooth",
        "data-theme-style": "shopark",
        lang: computed(() => locale.value)
      },
      titleTemplate: (titleChunk) => formatPageTitle(titleChunk)
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_EmailVerificationBanner = __nuxt_component_0;
      const _component_NuxtLink = __nuxt_component_3$4;
      const _component_UIcon = _sfc_main$11;
      const _component_ShoparkLanguageSwitcher = __nuxt_component_3;
      const _component_LazyShoparkLaunchChat = __nuxt_component_4_lazy;
      const _component_LazyShoparkSupportWidget = __nuxt_component_5_lazy;
      const _component_ShoparkCookieBanner = __nuxt_component_6;
      _push(`<div${ssrRenderAttrs(mergeProps({
        "data-theme-style": "shopark",
        class: "min-h-screen overflow-x-hidden bg-white font-sans text-slate-900 selection:bg-blue-200"
      }, _attrs))}>`);
      _push(ssrRenderComponent(_component_EmailVerificationBanner, null, null, _parent));
      _push(`<header class="${ssrRenderClass([isTransparentHeader.value ? "bg-transparent" : "bg-white/90 backdrop-blur-xl shadow-sm shadow-slate-900/5", "fixed inset-x-0 top-0 z-50 transition-all duration-300"])}"><nav class="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/"),
        class: "flex items-center gap-2.5 shrink-0",
        "aria-label": _ctx.$t("shopark.nav.home"),
        onClick: ($event) => isMobileMenuOpen.value = false
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img${ssrRenderAttr("src", isTransparentHeader.value ? unref(inverseLogoUrl) : unref(logoUrl))}${ssrRenderAttr("alt", unref(logoAlt))}${ssrRenderAttr("width", unref(logoWidth))} height="166" class="h-8 w-auto sm:h-9"${_scopeId}>`);
            if (unref(locale) === "zh" || unref(locale) === "zh-HK") {
              _push2(`<span class="${ssrRenderClass([isTransparentHeader.value ? "border-white/30 bg-white/10 text-white" : "border-blue-200 bg-blue-50 text-blue-600", "hidden rounded-md border px-1.5 py-0.5 text-xs font-bold whitespace-nowrap transition-colors duration-200 xl:inline-flex"])}"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.brandTag"))}</span>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode("img", {
                src: isTransparentHeader.value ? unref(inverseLogoUrl) : unref(logoUrl),
                alt: unref(logoAlt),
                width: unref(logoWidth),
                height: "166",
                class: "h-8 w-auto sm:h-9"
              }, null, 8, ["src", "alt", "width"]),
              unref(locale) === "zh" || unref(locale) === "zh-HK" ? (openBlock(), createBlock("span", {
                key: 0,
                class: ["hidden rounded-md border px-1.5 py-0.5 text-xs font-bold whitespace-nowrap transition-colors duration-200 xl:inline-flex", isTransparentHeader.value ? "border-white/30 bg-white/10 text-white" : "border-blue-200 bg-blue-50 text-blue-600"]
              }, toDisplayString(_ctx.$t("shopark.nav.brandTag")), 3)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="${ssrRenderClass([isTransparentHeader.value ? "text-white/85" : "text-slate-600", "hidden items-center gap-6 text-sm font-semibold transition-colors duration-200 lg:flex xl:gap-8"])}">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/"),
        class: ["transition-colors", isTransparentHeader.value ? "hover:text-white" : "hover:text-blue-600"],
        onClick: closeDropdownImmediately
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.home"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("shopark.nav.home")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="relative"><button type="button" class="${ssrRenderClass([[
        isTransparentHeader.value ? activeDropdown.value === "openStore" ? "text-white font-bold" : "hover:text-white" : activeDropdown.value === "openStore" ? "text-blue-600" : "hover:text-blue-600"
      ], "flex items-center gap-1.5 py-2 transition-colors focus:outline-none"])}"><span>${ssrInterpolate(_ctx.$t("shopark.nav.openStore"))}</span>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:caret-down-bold",
        class: ["h-3.5 w-3.5 transition-transform duration-200", [
          { "rotate-180": activeDropdown.value === "openStore" },
          isTransparentHeader.value ? "text-white/70" : ""
        ]]
      }, null, _parent));
      _push(`</button><div class="absolute left-1/2 top-full -translate-x-1/2 pt-3 z-50" style="${ssrRenderStyle(activeDropdown.value === "openStore" ? null : { display: "none" })}"><div class="w-[840px] rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xl shadow-slate-900/10"><div class="grid grid-cols-12 gap-6 text-left"><div class="col-span-4 flex flex-col justify-between border-r border-slate-100 pr-5"><div class="space-y-3">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/page/b2c-store"),
        class: "group flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-blue-50/80",
        onClick: closeDropdownImmediately
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 transition-transform group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:storefront-bold",
              class: "h-5 w-5"
            }, null, _parent2, _scopeId));
            _push2(`</span><div${_scopeId}><p class="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.salesTitle"))}</p><p class="mt-0.5 text-xs leading-relaxed text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.salesDesc"))}</p></div>`);
          } else {
            return [
              createVNode("span", { class: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 transition-transform group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white" }, [
                createVNode(_component_UIcon, {
                  name: "ph:storefront-bold",
                  class: "h-5 w-5"
                })
              ]),
              createVNode("div", null, [
                createVNode("p", { class: "text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors" }, toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.salesTitle")), 1),
                createVNode("p", { class: "mt-0.5 text-xs leading-relaxed text-slate-500" }, toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.salesDesc")), 1)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/user/stores"),
        class: "group flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-blue-50/80",
        onClick: closeDropdownImmediately
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 transition-transform group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:sliders-horizontal-bold",
              class: "h-5 w-5"
            }, null, _parent2, _scopeId));
            _push2(`</span><div${_scopeId}><p class="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.mgmtTitle"))}</p><p class="mt-0.5 text-xs leading-relaxed text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.mgmtDesc"))}</p></div>`);
          } else {
            return [
              createVNode("span", { class: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 transition-transform group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white" }, [
                createVNode(_component_UIcon, {
                  name: "ph:sliders-horizontal-bold",
                  class: "h-5 w-5"
                })
              ]),
              createVNode("div", null, [
                createVNode("p", { class: "text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors" }, toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.mgmtTitle")), 1),
                createVNode("p", { class: "mt-0.5 text-xs leading-relaxed text-slate-500" }, toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.mgmtDesc")), 1)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/page/install"),
        class: "mt-4 block rounded-2xl bg-emerald-50/80 p-4 transition-all hover:bg-emerald-100/80 group",
        onClick: closeDropdownImmediately
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center justify-between text-xs font-bold text-emerald-700"${_scopeId}><span class="flex items-center gap-1.5"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:terminal-window-bold",
              class: "h-4 w-4"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.deployTitle"))}</span>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-right-bold",
              class: "h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
            }, null, _parent2, _scopeId));
            _push2(`</div><p class="mt-1 text-[11px] text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.deployDesc"))}</p>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center justify-between text-xs font-bold text-emerald-700" }, [
                createVNode("span", { class: "flex items-center gap-1.5" }, [
                  createVNode(_component_UIcon, {
                    name: "ph:terminal-window-bold",
                    class: "h-4 w-4"
                  }),
                  createTextVNode(" " + toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.deployTitle")), 1)
                ]),
                createVNode(_component_UIcon, {
                  name: "ph:arrow-right-bold",
                  class: "h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                })
              ]),
              createVNode("p", { class: "mt-1 text-[11px] text-slate-500" }, toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.deployDesc")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="col-span-8 grid grid-cols-2 gap-3.5">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/page/migration"),
        class: "group flex flex-col justify-between rounded-2xl border border-slate-100 bg-slate-50/80 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50/50 hover:shadow-md",
        onClick: closeDropdownImmediately
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div${_scopeId}><div class="flex items-center justify-between gap-2"${_scopeId}><div class="flex items-center gap-2"${_scopeId}><span class="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm transition-transform group-hover:scale-105"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrows-left-right-bold",
              class: "h-4 w-4"
            }, null, _parent2, _scopeId));
            _push2(`</span><span class="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.migrationTitle"))}</span></div><span class="rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-extrabold text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.badgeNew"))}</span></div><p class="mt-2.5 text-xs leading-relaxed text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.migrationDesc"))}</p></div>`);
          } else {
            return [
              createVNode("div", null, [
                createVNode("div", { class: "flex items-center justify-between gap-2" }, [
                  createVNode("div", { class: "flex items-center gap-2" }, [
                    createVNode("span", { class: "flex h-7 w-7 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm transition-transform group-hover:scale-105" }, [
                      createVNode(_component_UIcon, {
                        name: "ph:arrows-left-right-bold",
                        class: "h-4 w-4"
                      })
                    ]),
                    createVNode("span", { class: "text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors" }, toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.migrationTitle")), 1)
                  ]),
                  createVNode("span", { class: "rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-extrabold text-white" }, toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.badgeNew")), 1)
                ]),
                createVNode("p", { class: "mt-2.5 text-xs leading-relaxed text-slate-500" }, toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.migrationDesc")), 1)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/themes"),
        class: "group flex flex-col justify-between rounded-2xl border border-slate-100 bg-slate-50/80 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50/50 hover:shadow-md",
        onClick: closeDropdownImmediately
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div${_scopeId}><div class="flex items-center justify-between gap-2"${_scopeId}><div class="flex items-center gap-2"${_scopeId}><span class="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm transition-transform group-hover:scale-105"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:paint-brush-broad-bold",
              class: "h-4 w-4"
            }, null, _parent2, _scopeId));
            _push2(`</span><span class="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.themeTitle"))}</span></div><span class="rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-extrabold text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.badgeHot"))}</span></div><p class="mt-2.5 text-xs leading-relaxed text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.themeDesc"))}</p></div>`);
          } else {
            return [
              createVNode("div", null, [
                createVNode("div", { class: "flex items-center justify-between gap-2" }, [
                  createVNode("div", { class: "flex items-center gap-2" }, [
                    createVNode("span", { class: "flex h-7 w-7 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm transition-transform group-hover:scale-105" }, [
                      createVNode(_component_UIcon, {
                        name: "ph:paint-brush-broad-bold",
                        class: "h-4 w-4"
                      })
                    ]),
                    createVNode("span", { class: "text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors" }, toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.themeTitle")), 1)
                  ]),
                  createVNode("span", { class: "rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-extrabold text-white" }, toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.badgeHot")), 1)
                ]),
                createVNode("p", { class: "mt-2.5 text-xs leading-relaxed text-slate-500" }, toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.themeDesc")), 1)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/apps"),
        class: "group flex flex-col justify-between rounded-2xl border border-slate-100 bg-slate-50/80 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50/50 hover:shadow-md",
        onClick: closeDropdownImmediately
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div${_scopeId}><div class="flex items-center gap-2"${_scopeId}><span class="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm transition-transform group-hover:scale-105"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:puzzle-piece-bold",
              class: "h-4 w-4"
            }, null, _parent2, _scopeId));
            _push2(`</span><span class="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.appsTitle"))}</span></div><p class="mt-2.5 text-xs leading-relaxed text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.appsDesc"))}</p></div>`);
          } else {
            return [
              createVNode("div", null, [
                createVNode("div", { class: "flex items-center gap-2" }, [
                  createVNode("span", { class: "flex h-7 w-7 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm transition-transform group-hover:scale-105" }, [
                    createVNode(_component_UIcon, {
                      name: "ph:puzzle-piece-bold",
                      class: "h-4 w-4"
                    })
                  ]),
                  createVNode("span", { class: "text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors" }, toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.appsTitle")), 1)
                ]),
                createVNode("p", { class: "mt-2.5 text-xs leading-relaxed text-slate-500" }, toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.appsDesc")), 1)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/page/store-design"),
        class: "group flex flex-col justify-between rounded-2xl border border-slate-100 bg-slate-50/80 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50/50 hover:shadow-md",
        onClick: closeDropdownImmediately
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div${_scopeId}><div class="flex items-center gap-2"${_scopeId}><span class="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm transition-transform group-hover:scale-105"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:hand-pointing-bold",
              class: "h-4 w-4"
            }, null, _parent2, _scopeId));
            _push2(`</span><span class="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.customTitle"))}</span></div><p class="mt-2.5 text-xs leading-relaxed text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.customDesc"))}</p></div>`);
          } else {
            return [
              createVNode("div", null, [
                createVNode("div", { class: "flex items-center gap-2" }, [
                  createVNode("span", { class: "flex h-7 w-7 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm transition-transform group-hover:scale-105" }, [
                    createVNode(_component_UIcon, {
                      name: "ph:hand-pointing-bold",
                      class: "h-4 w-4"
                    })
                  ]),
                  createVNode("span", { class: "text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors" }, toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.customTitle")), 1)
                ]),
                createVNode("p", { class: "mt-2.5 text-xs leading-relaxed text-slate-500" }, toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.customDesc")), 1)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></div></div><div class="relative"><button type="button" class="${ssrRenderClass([[
        isTransparentHeader.value ? activeDropdown.value === "solutions" ? "text-white font-bold" : "hover:text-white" : activeDropdown.value === "solutions" ? "text-blue-600" : "hover:text-blue-600"
      ], "flex items-center gap-1.5 py-2 transition-colors focus:outline-none"])}"><span>${ssrInterpolate(_ctx.$t("shopark.nav.solutions"))}</span>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:caret-down-bold",
        class: ["h-3.5 w-3.5 transition-transform duration-200", [
          { "rotate-180": activeDropdown.value === "solutions" },
          isTransparentHeader.value ? "text-white/70" : ""
        ]]
      }, null, _parent));
      _push(`</button><div class="absolute left-1/2 top-full -translate-x-1/2 pt-3 z-50" style="${ssrRenderStyle(activeDropdown.value === "solutions" ? null : { display: "none" })}"><div class="w-[840px] rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xl shadow-slate-900/10"><div class="grid grid-cols-12 gap-6 text-left"><div class="col-span-4 flex flex-col justify-between border-r border-slate-100 pr-5"><div><div class="flex items-start gap-3 rounded-2xl bg-blue-50/80 p-3.5 text-blue-600"><span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:squares-four-bold",
        class: "h-5 w-5"
      }, null, _parent));
      _push(`</span><div><p class="text-sm font-bold text-blue-700">${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.scenarioTitle"))}</p><p class="mt-1 text-xs leading-relaxed text-blue-950/70">${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.scenarioDesc"))}</p></div></div></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/solutions"),
        class: "mt-4 block rounded-2xl bg-slate-50 p-4 transition-all hover:bg-blue-50/80 group",
        onClick: closeDropdownImmediately
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center justify-between text-xs font-bold text-slate-800 group-hover:text-blue-600 transition-colors"${_scopeId}><span${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.exploreBannerTitle"))}</span>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-right-bold",
              class: "h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
            }, null, _parent2, _scopeId));
            _push2(`</div><p class="mt-1 text-[11px] text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.exploreBannerDesc"))}</p>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center justify-between text-xs font-bold text-slate-800 group-hover:text-blue-600 transition-colors" }, [
                createVNode("span", null, toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.exploreBannerTitle")), 1),
                createVNode(_component_UIcon, {
                  name: "ph:arrow-right-bold",
                  class: "h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                })
              ]),
              createVNode("p", { class: "mt-1 text-[11px] text-slate-500" }, toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.exploreBannerDesc")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="col-span-8 grid grid-cols-2 gap-3.5">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/page/custom"),
        class: "group flex flex-col justify-between rounded-2xl border border-slate-100 bg-slate-50/80 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50/50 hover:shadow-md",
        onClick: closeDropdownImmediately
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div${_scopeId}><div class="flex items-center justify-between gap-2"${_scopeId}><div class="flex items-center gap-2"${_scopeId}><span class="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm transition-transform group-hover:scale-105"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:t-shirt-bold",
              class: "h-4 w-4"
            }, null, _parent2, _scopeId));
            _push2(`</span><span class="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.podTitle"))}</span></div><span class="rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-extrabold text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.badgeNew"))}</span></div><p class="mt-2.5 text-xs leading-relaxed text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.podDesc"))}</p></div>`);
          } else {
            return [
              createVNode("div", null, [
                createVNode("div", { class: "flex items-center justify-between gap-2" }, [
                  createVNode("div", { class: "flex items-center gap-2" }, [
                    createVNode("span", { class: "flex h-7 w-7 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm transition-transform group-hover:scale-105" }, [
                      createVNode(_component_UIcon, {
                        name: "ph:t-shirt-bold",
                        class: "h-4 w-4"
                      })
                    ]),
                    createVNode("span", { class: "text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors" }, toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.podTitle")), 1)
                  ]),
                  createVNode("span", { class: "rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-extrabold text-white" }, toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.badgeNew")), 1)
                ]),
                createVNode("p", { class: "mt-2.5 text-xs leading-relaxed text-slate-500" }, toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.podDesc")), 1)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/page/amazon-store"),
        class: "group flex flex-col justify-between rounded-2xl border border-slate-100 bg-slate-50/80 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50/50 hover:shadow-md",
        onClick: closeDropdownImmediately
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div${_scopeId}><div class="flex items-center justify-between gap-2"${_scopeId}><div class="flex items-center gap-2"${_scopeId}><span class="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm transition-transform group-hover:scale-105"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:amazon-logo-bold",
              class: "h-4 w-4"
            }, null, _parent2, _scopeId));
            _push2(`</span><span class="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.amazonTitle"))}</span></div><span class="rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-extrabold text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.badgeHot"))}</span></div><p class="mt-2.5 text-xs leading-relaxed text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.amazonDesc"))}</p></div>`);
          } else {
            return [
              createVNode("div", null, [
                createVNode("div", { class: "flex items-center justify-between gap-2" }, [
                  createVNode("div", { class: "flex items-center gap-2" }, [
                    createVNode("span", { class: "flex h-7 w-7 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm transition-transform group-hover:scale-105" }, [
                      createVNode(_component_UIcon, {
                        name: "ph:amazon-logo-bold",
                        class: "h-4 w-4"
                      })
                    ]),
                    createVNode("span", { class: "text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors" }, toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.amazonTitle")), 1)
                  ]),
                  createVNode("span", { class: "rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-extrabold text-white" }, toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.badgeHot")), 1)
                ]),
                createVNode("p", { class: "mt-2.5 text-xs leading-relaxed text-slate-500" }, toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.amazonDesc")), 1)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/page/b2b-website"),
        class: "group flex flex-col justify-between rounded-2xl border border-slate-100 bg-slate-50/80 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50/50 hover:shadow-md",
        onClick: closeDropdownImmediately
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div${_scopeId}><div class="flex items-center gap-2"${_scopeId}><span class="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm transition-transform group-hover:scale-105"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:buildings-bold",
              class: "h-4 w-4"
            }, null, _parent2, _scopeId));
            _push2(`</span><span class="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.b2bTitle"))}</span></div><p class="mt-2.5 text-xs leading-relaxed text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.b2bDesc"))}</p></div>`);
          } else {
            return [
              createVNode("div", null, [
                createVNode("div", { class: "flex items-center gap-2" }, [
                  createVNode("span", { class: "flex h-7 w-7 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm transition-transform group-hover:scale-105" }, [
                    createVNode(_component_UIcon, {
                      name: "ph:buildings-bold",
                      class: "h-4 w-4"
                    })
                  ]),
                  createVNode("span", { class: "text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors" }, toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.b2bTitle")), 1)
                ]),
                createVNode("p", { class: "mt-2.5 text-xs leading-relaxed text-slate-500" }, toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.b2bDesc")), 1)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/page/b2c-store"),
        class: "group flex flex-col justify-between rounded-2xl border border-slate-100 bg-slate-50/80 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50/50 hover:shadow-md",
        onClick: closeDropdownImmediately
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div${_scopeId}><div class="flex items-center gap-2"${_scopeId}><span class="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm transition-transform group-hover:scale-105"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:globe-stand-bold",
              class: "h-4 w-4"
            }, null, _parent2, _scopeId));
            _push2(`</span><span class="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.b2cTitle"))}</span></div><p class="mt-2.5 text-xs leading-relaxed text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.b2cDesc"))}</p></div>`);
          } else {
            return [
              createVNode("div", null, [
                createVNode("div", { class: "flex items-center gap-2" }, [
                  createVNode("span", { class: "flex h-7 w-7 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm transition-transform group-hover:scale-105" }, [
                    createVNode(_component_UIcon, {
                      name: "ph:globe-stand-bold",
                      class: "h-4 w-4"
                    })
                  ]),
                  createVNode("span", { class: "text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors" }, toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.b2cTitle")), 1)
                ]),
                createVNode("p", { class: "mt-2.5 text-xs leading-relaxed text-slate-500" }, toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.b2cDesc")), 1)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/page/wholesale"),
        class: "group col-span-2 flex flex-col justify-between rounded-2xl border border-blue-100 bg-blue-50/60 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:shadow-md",
        onClick: closeDropdownImmediately
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div${_scopeId}><div class="flex items-center justify-between gap-2"${_scopeId}><div class="flex items-center gap-2"${_scopeId}><span class="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm transition-transform group-hover:scale-105"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:stack-bold",
              class: "h-4 w-4"
            }, null, _parent2, _scopeId));
            _push2(`</span><span class="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.wholesaleTitle"))}</span></div><span class="rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-extrabold text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.badgeNew"))}</span></div><p class="mt-2.5 text-xs leading-relaxed text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.wholesaleDesc"))}</p></div>`);
          } else {
            return [
              createVNode("div", null, [
                createVNode("div", { class: "flex items-center justify-between gap-2" }, [
                  createVNode("div", { class: "flex items-center gap-2" }, [
                    createVNode("span", { class: "flex h-7 w-7 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm transition-transform group-hover:scale-105" }, [
                      createVNode(_component_UIcon, {
                        name: "ph:stack-bold",
                        class: "h-4 w-4"
                      })
                    ]),
                    createVNode("span", { class: "text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors" }, toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.wholesaleTitle")), 1)
                  ]),
                  createVNode("span", { class: "rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-extrabold text-white" }, toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.badgeNew")), 1)
                ]),
                createVNode("p", { class: "mt-2.5 text-xs leading-relaxed text-slate-500" }, toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.wholesaleDesc")), 1)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></div></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/cases"),
        class: ["transition-colors", isTransparentHeader.value ? "hover:text-white" : "hover:text-blue-600"],
        onClick: closeDropdownImmediately
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.cases"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("shopark.nav.cases")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/blog"),
        class: ["transition-colors", isTransparentHeader.value ? "hover:text-white" : "hover:text-blue-600"],
        onClick: closeDropdownImmediately
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.blog"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("shopark.nav.blog")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/page/pricing"),
        class: ["transition-colors", isTransparentHeader.value ? "hover:text-white" : "hover:text-blue-600"]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.pricing"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("shopark.nav.pricing")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--[-->`);
      ssrRenderList(marketplaceNavigation.value, (item) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: item.path,
          to: unref(localePath)(item.path),
          class: ["transition-colors", isTransparentHeader.value ? "hover:text-white" : "hover:text-blue-600"]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(item.label)}`);
            } else {
              return [
                createTextVNode(toDisplayString(item.label), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div><div class="flex items-center gap-2 sm:gap-3">`);
      _push(ssrRenderComponent(_component_ShoparkLanguageSwitcher, {
        class: "hidden sm:block",
        "current-locale": unref(locale),
        locales,
        inverse: isTransparentHeader.value,
        onSwitch: switchLocale
      }, null, _parent));
      if (unref(loggedIn)) {
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(consoleUrl),
          class: ["hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold shadow-lg transition-all hover:-translate-y-0.5 active:scale-95 md:inline-flex", isTransparentHeader.value ? "bg-white text-blue-600 shadow-blue-950/20 hover:bg-blue-50 hover:shadow-xl" : "bg-blue-600 text-white shadow-blue-600/20 hover:bg-blue-700"]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:squares-four-bold",
                class: "h-4 w-4"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(unref(consoleCopy).nav.console)}`);
            } else {
              return [
                createVNode(_component_UIcon, {
                  name: "ph:squares-four-bold",
                  class: "h-4 w-4"
                }),
                createTextVNode(" " + toDisplayString(unref(consoleCopy).nav.console), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!--[-->`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(signInUrl),
          class: ["hidden rounded-full px-4 py-2 text-sm font-semibold transition-colors active:scale-95 md:inline-flex", isTransparentHeader.value ? "text-white hover:bg-white/15" : "text-slate-600 hover:bg-slate-100 hover:text-blue-600"]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.signIn"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("shopark.nav.signIn")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(signUpUrl),
          class: ["hidden rounded-full px-5 py-2.5 text-sm font-bold shadow-lg transition-all hover:-translate-y-0.5 active:scale-95 md:inline-flex", isTransparentHeader.value ? "bg-white text-blue-600 shadow-blue-950/20 hover:bg-blue-50 hover:shadow-xl" : "bg-blue-600 text-white shadow-blue-600/20 hover:bg-blue-700"]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.signUp"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("shopark.nav.signUp")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<!--]-->`);
      }
      _push(`<button type="button" class="${ssrRenderClass([isTransparentHeader.value ? "text-white hover:bg-white/15" : "text-slate-700 hover:bg-slate-100", "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors lg:hidden"])}"${ssrRenderAttr("aria-label", _ctx.$t(isMobileMenuOpen.value ? "shopark.nav.closeMenu" : "shopark.nav.menu"))}${ssrRenderAttr("aria-expanded", isMobileMenuOpen.value)}><span class="sr-only">${ssrInterpolate(_ctx.$t(isMobileMenuOpen.value ? "shopark.nav.closeMenu" : "shopark.nav.menu"))}</span><span class="${ssrRenderClass([isMobileMenuOpen.value ? "rotate-45" : "-translate-y-1.5", "absolute h-0.5 w-5 rounded-full bg-current transition-transform"])}"></span><span class="${ssrRenderClass([isMobileMenuOpen.value ? "opacity-0" : "opacity-100", "absolute h-0.5 w-5 rounded-full bg-current transition-opacity"])}"></span><span class="${ssrRenderClass([isMobileMenuOpen.value ? "-rotate-45" : "translate-y-1.5", "absolute h-0.5 w-5 rounded-full bg-current transition-transform"])}"></span></button></div></nav>`);
      if (isMobileMenuOpen.value) {
        _push(`<div class="border-t border-slate-200 bg-white px-5 py-5 shadow-xl lg:hidden max-h-[80vh] overflow-y-auto"><div class="mx-auto flex max-w-[1440px] flex-col gap-1">`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/"),
          class: "rounded-xl px-4 py-2.5 text-base font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600",
          onClick: closeDropdownImmediately
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.home"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("shopark.nav.home")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<div class="rounded-xl overflow-hidden"><button type="button" class="flex w-full items-center justify-between px-4 py-2.5 text-base font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600"><span>${ssrInterpolate(_ctx.$t("shopark.nav.openStore"))}</span>`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:caret-down-bold",
          class: ["h-4 w-4 transition-transform duration-200", { "rotate-180": isMobileOpenStoreOpen.value }]
        }, null, _parent));
        _push(`</button><div class="space-y-1 bg-slate-50/80 rounded-xl px-4 py-2 text-sm mt-1 mb-1" style="${ssrRenderStyle(isMobileOpenStoreOpen.value ? null : { display: "none" })}">`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/page/install"),
          class: "flex items-center justify-between py-2 text-emerald-700 hover:text-emerald-800 font-semibold",
          onClick: closeDropdownImmediately
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.deployTitle"))}</span><span class="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700"${_scopeId}>Docker</span>`);
            } else {
              return [
                createVNode("span", null, toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.deployTitle")), 1),
                createVNode("span", { class: "rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700" }, "Docker")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/page/b2c-store"),
          class: "block py-2 text-slate-600 hover:text-blue-600 font-medium",
          onClick: closeDropdownImmediately
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.salesTitle"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.salesTitle")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/user/stores"),
          class: "block py-2 text-slate-600 hover:text-blue-600 font-medium",
          onClick: closeDropdownImmediately
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.mgmtTitle"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.mgmtTitle")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/page/migration"),
          class: "block py-2 text-slate-600 hover:text-blue-600 font-medium",
          onClick: closeDropdownImmediately
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.migrationTitle"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.migrationTitle")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/themes"),
          class: "block py-2 text-slate-600 hover:text-blue-600 font-medium",
          onClick: closeDropdownImmediately
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.themeTitle"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.themeTitle")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/apps"),
          class: "block py-2 text-slate-600 hover:text-blue-600 font-medium",
          onClick: closeDropdownImmediately
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.appsTitle"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.appsTitle")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/page/store-design"),
          class: "block py-2 text-slate-600 hover:text-blue-600 font-medium",
          onClick: closeDropdownImmediately
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.openStoreMenu.customTitle"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("shopark.nav.openStoreMenu.customTitle")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div><div class="rounded-xl overflow-hidden"><button type="button" class="flex w-full items-center justify-between px-4 py-2.5 text-base font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600"><span>${ssrInterpolate(_ctx.$t("shopark.nav.solutions"))}</span>`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:caret-down-bold",
          class: ["h-4 w-4 transition-transform duration-200", { "rotate-180": isMobileSolutionsOpen.value }]
        }, null, _parent));
        _push(`</button><div class="space-y-1 bg-slate-50/80 rounded-xl px-4 py-2 text-sm mt-1 mb-1" style="${ssrRenderStyle(isMobileSolutionsOpen.value ? null : { display: "none" })}">`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/solutions"),
          class: "block py-2 text-blue-600 font-bold border-b border-slate-200/60 mb-1 flex items-center justify-between",
          onClick: closeDropdownImmediately
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.exploreBannerTitle"))}</span>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:arrow-right-bold",
                class: "h-3.5 w-3.5"
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode("span", null, toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.exploreBannerTitle")), 1),
                createVNode(_component_UIcon, {
                  name: "ph:arrow-right-bold",
                  class: "h-3.5 w-3.5"
                })
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/page/custom"),
          class: "block py-2 text-slate-600 hover:text-blue-600 font-medium",
          onClick: closeDropdownImmediately
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.podTitle"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.podTitle")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/page/amazon-store"),
          class: "block py-2 text-slate-600 hover:text-blue-600 font-medium",
          onClick: closeDropdownImmediately
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.amazonTitle"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.amazonTitle")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/page/b2b-website"),
          class: "block py-2 text-slate-600 hover:text-blue-600 font-medium",
          onClick: closeDropdownImmediately
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.b2bTitle"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.b2bTitle")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/page/b2c-store"),
          class: "block py-2 text-slate-600 hover:text-blue-600 font-medium",
          onClick: closeDropdownImmediately
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.b2cTitle"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.b2cTitle")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/page/wholesale"),
          class: "block py-2 text-slate-600 hover:text-blue-600 font-medium",
          onClick: closeDropdownImmediately
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.wholesaleTitle"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.wholesaleTitle")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/cases"),
          class: "rounded-xl px-4 py-2.5 text-base font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600",
          onClick: closeDropdownImmediately
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.cases"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("shopark.nav.cases")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/blog"),
          class: "rounded-xl px-4 py-2.5 text-base font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600",
          onClick: closeDropdownImmediately
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.blog"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("shopark.nav.blog")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/page/pricing"),
          class: "rounded-xl px-4 py-2.5 text-base font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600",
          onClick: closeDropdownImmediately
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.pricing"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("shopark.nav.pricing")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<!--[-->`);
        ssrRenderList(marketplaceNavigation.value, (item) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: item.path,
            to: unref(localePath)(item.path),
            class: "rounded-xl px-4 py-2.5 text-base font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600",
            onClick: closeDropdownImmediately
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(item.label)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(item.label), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--><div class="my-3 h-px bg-slate-200"></div><div class="mb-4 grid grid-cols-2 gap-2 sm:hidden"><!--[-->`);
        ssrRenderList(locales, (item) => {
          _push(`<button type="button" class="${ssrRenderClass([unref(locale) === item.code ? "border-blue-500/80 bg-blue-50/90 text-blue-600 shadow-2xs font-bold" : "border-slate-200/80 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50", "flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-all active:scale-98"])}"><div class="flex items-center gap-2 min-w-0"><span class="text-base leading-none select-none">${ssrInterpolate(item.flag)}</span><span class="truncate">${ssrInterpolate(item.fullName)}</span></div>`);
          if (unref(locale) === item.code) {
            _push(ssrRenderComponent(_component_UIcon, {
              name: "ph:check-bold",
              class: "h-3.5 w-3.5 text-blue-600 shrink-0"
            }, null, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(`</button>`);
        });
        _push(`<!--]--></div>`);
        if (unref(loggedIn)) {
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: unref(consoleUrl),
            class: "flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 active:scale-95 transition-transform",
            onClick: closeDropdownImmediately
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:squares-four-bold",
                  class: "h-4 w-4"
                }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(unref(consoleCopy).nav.console)}`);
              } else {
                return [
                  createVNode(_component_UIcon, {
                    name: "ph:squares-four-bold",
                    class: "h-4 w-4"
                  }),
                  createTextVNode(" " + toDisplayString(unref(consoleCopy).nav.console), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<div class="grid grid-cols-2 gap-3">`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: unref(signInUrl),
            class: "rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-bold text-slate-700 active:scale-95 transition-transform",
            onClick: closeDropdownImmediately
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.signIn"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(_ctx.$t("shopark.nav.signIn")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: unref(signUpUrl),
            class: "rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-bold text-white shadow-lg shadow-blue-600/20 active:scale-95 transition-transform",
            onClick: closeDropdownImmediately
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.signUp"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(_ctx.$t("shopark.nav.signUp")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
        }
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</header><main class="${ssrRenderClass({ "pt-[72px] sm:pt-20": !hasDarkHero.value })}">`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</main><footer class="${ssrRenderClass([showFloatingLaunchBar.value ? "pb-20 sm:pb-24" : "", "bg-[#07152f] text-white"])}"><div class="mx-auto max-w-[1440px] px-5 pt-14 pb-10 sm:px-8 sm:pt-18 sm:pb-12 lg:px-12"><div class="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-5"><div class="lg:col-span-2">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/"),
        class: "inline-flex items-center gap-2.5",
        "aria-label": _ctx.$t("shopark.nav.home")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img${ssrRenderAttr("src", unref(inverseLogoUrl))}${ssrRenderAttr("alt", unref(logoAlt))}${ssrRenderAttr("width", unref(logoWidth))} height="166" class="h-10 w-auto"${_scopeId}>`);
          } else {
            return [
              createVNode("img", {
                src: unref(inverseLogoUrl),
                alt: unref(logoAlt),
                width: unref(logoWidth),
                height: "166",
                class: "h-10 w-auto"
              }, null, 8, ["src", "alt", "width"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<p class="mt-5 max-w-md text-sm leading-7 text-blue-100/70">${ssrInterpolate(_ctx.$t("shopark.footer.description"))}</p></div><div><h2 class="text-sm font-bold text-white">${ssrInterpolate(_ctx.$t("shopark.footer.product"))}</h2><ul class="mt-5 space-y-3 text-sm text-blue-100/70"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/solutions"),
        class: "hover:text-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("shopark.footer.solutions"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("shopark.footer.solutions")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/cases"),
        class: "hover:text-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.cases"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("shopark.nav.cases")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li><a href="https://qingpu.ai" target="_blank" rel="noopener noreferrer" class="hover:text-white">${ssrInterpolate(_ctx.$t("shopark.footer.ai"))}</a></li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/page/wholesale"),
        class: "hover:text-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.wholesaleTitle"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.wholesaleTitle")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/page/b2b-website"),
        class: "hover:text-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("shopark.nav.solutionsMenu.b2bTitle"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("shopark.nav.solutionsMenu.b2bTitle")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div><div><h2 class="text-sm font-bold text-white">${ssrInterpolate(_ctx.$t("shopark.footer.resources"))}</h2><ul class="mt-5 space-y-3 text-sm text-blue-100/70"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/page/install"),
        class: "hover:text-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("shopark.footer.installGuide"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("shopark.footer.installGuide")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li><a href="https://gitcode.com/hoxiai/shopark" target="_blank" rel="noopener noreferrer" class="hover:text-white flex items-center gap-1.5">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:git-branch-bold",
        class: "h-3.5 w-3.5 text-blue-300"
      }, null, _parent));
      _push(`${ssrInterpolate(_ctx.$t("shopark.footer.gitcode"))}</a></li><li><a href="https://github.com/hoxiai/shopark" target="_blank" rel="noopener noreferrer" class="hover:text-white flex items-center gap-1.5">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:github-logo-bold",
        class: "h-3.5 w-3.5"
      }, null, _parent));
      _push(`${ssrInterpolate(_ctx.$t("shopark.footer.github"))}</a></li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/page/privacy"),
        class: "hover:text-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("shopark.footer.privacy"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("shopark.footer.privacy")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/page/terms"),
        class: "hover:text-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("shopark.footer.terms"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("shopark.footer.terms")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/page/cookies"),
        class: "hover:text-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("shopark.footer.cookies"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("shopark.footer.cookies")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/page/dpa"),
        class: "hover:text-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("shopark.footer.dpa"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("shopark.footer.dpa")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li><button type="button" class="text-left hover:text-white cursor-pointer">${ssrInterpolate(_ctx.$t("shopark.footer.cookiePreferences"))}</button></li></ul></div><div><h2 class="text-sm font-bold text-white">${ssrInterpolate(_ctx.$t("shopark.footer.company"))}</h2><ul class="mt-5 space-y-3 text-sm text-blue-100/70"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/"),
        class: "hover:text-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("shopark.footer.home"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("shopark.footer.home")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/page/about"),
        class: "hover:text-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("shopark.footer.about"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("shopark.footer.about")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li><a href="mailto:shopark@fastixltd.com" class="hover:text-white"><span class="block text-[11px] uppercase tracking-wide text-blue-100/45">${ssrInterpolate(_ctx.$t("shopark.footer.contact"))}</span> shopark@fastixltd.com </a></li></ul></div></div><div class="flex flex-col gap-3 pt-7 text-xs leading-6 text-blue-100/55 lg:flex-row lg:items-center lg:justify-between"><div class="flex flex-wrap items-center gap-x-4 gap-y-1"><p>${ssrInterpolate(unref(formatFooterCopyright)(unref(getSetting)("footer_copyright"), _ctx.$t("shopark.footer.copyright"), unref(currentYear)))}</p></div><div class="flex flex-wrap items-center gap-x-3 gap-y-1">`);
      if (appVersion.value) {
        _push(`<span class="font-mono text-[11px] text-blue-100/45">v${ssrInterpolate(appVersion.value)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<p>${ssrInterpolate(unref(getSetting)("company_name") || _ctx.$t("shopark.footer.operator"))}</p></div></div>`);
      if (icpNumber.value || psbBeianNumber.value) {
        _push(`<div class="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border-t border-white/10 pt-5 text-center text-xs leading-6 text-blue-100/65">`);
        if (icpNumber.value) {
          _push(`<a${ssrRenderAttr("href", unref(SHOPARK_MIIT_BEIAN_URL))} target="_blank" rel="noopener noreferrer" class="transition-colors hover:text-white hover:underline underline-offset-4">${ssrInterpolate(icpNumber.value)}</a>`);
        } else {
          _push(`<!---->`);
        }
        if (icpNumber.value && psbBeianNumber.value) {
          _push(`<span aria-hidden="true" class="text-white/20">|</span>`);
        } else {
          _push(`<!---->`);
        }
        if (psbBeianNumber.value) {
          _push(`<a${ssrRenderAttr("href", psbBeianUrl.value)} target="_blank" rel="noopener noreferrer" class="transition-colors hover:text-white hover:underline underline-offset-4">${ssrInterpolate(psbBeianNumber.value)}</a>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></footer>`);
      if (showFloatingLaunchBar.value) {
        _push(`<div class="pointer-events-none fixed inset-x-0 bottom-5 z-40 mx-auto max-w-2xl px-4"><div class="pointer-events-auto group flex items-center gap-2.5 rounded-full border border-white/20 bg-slate-950/90 p-2 pl-4 text-white shadow-[0_20px_60px_rgba(7,21,47,0.45)] ring-1 ring-blue-400/30 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/50 hover:shadow-[0_25px_70px_rgba(38,120,255,0.35)]"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-md shadow-blue-500/30">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:sparkle-fill",
          class: "h-4 w-4 animate-pulse"
        }, null, _parent));
        _push(`</span><button type="button" class="min-w-0 flex-1 truncate text-left text-xs font-medium text-slate-300 transition group-hover:text-white sm:text-sm"><span class="font-extrabold text-white mr-1.5">${ssrInterpolate(_ctx.$t("shopark.launch.open"))}:</span><span>${ssrInterpolate(_ctx.$t("shopark.launch.offeringPlaceholder"))}</span></button><button type="button" class="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-xs font-extrabold text-white shadow-md shadow-blue-600/30 transition hover:brightness-110 active:scale-95 sm:px-5"><span>${ssrInterpolate(_ctx.$t("shopark.launch.start"))}</span>`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:arrow-up-right-bold",
          class: "h-3.5 w-3.5"
        }, null, _parent));
        _push(`</button></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (launchMounted.value) {
        _push(ssrRenderComponent(_component_LazyShoparkLaunchChat, null, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if (!unref(launchOpen)) {
        _push(ssrRenderComponent(_component_LazyShoparkSupportWidget, null, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_ShoparkCookieBanner, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/shopark/layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=default-BpbURRfQ.mjs.map
