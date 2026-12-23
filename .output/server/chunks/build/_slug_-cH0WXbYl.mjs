import { u as useI18n, v as useLocaleRouter, af as useFormatTime, av as useFetch, bD as usePageResourceState, aE as useHead, am as navigateTo, bE as useBlogPostingJsonLd, bs as useJsonLd, br as useSeoMeta, ap as __nuxt_component_3$4, n as _sfc_main$11, aT as __nuxt_component_0$1, bF as __nuxt_component_3$3 } from './server.mjs';
import { defineComponent, withAsyncContext, computed, watch, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, toValue, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr } from 'vue/server-renderer';
import { useRoute } from 'vue-router';
import { iV as findPostTranslation } from '../nitro/nitro.mjs';
import { s as sanitizeRichHtml } from './sanitize-html-DKZfEzoX.mjs';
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

const useLocalizedPost = () => {
  const { locale } = useI18n();
  const getLocalizedPost = (post) => {
    var _a, _b, _c, _d, _e;
    const rawPost = toValue(post);
    if (!rawPost) return null;
    const postCopy = JSON.parse(JSON.stringify(rawPost));
    if (typeof postCopy.metaData === "string") {
      try {
        postCopy.metaData = JSON.parse(postCopy.metaData);
      } catch (e) {
        postCopy.metaData = {};
      }
    }
    const rawLocale = String(toValue(locale) || "").trim();
    const normalizedLocale = rawLocale.replace(/_/g, "-");
    const langPrefix = normalizedLocale.split("-")[0] || "";
    const translations = (_a = postCopy.metaData) == null ? void 0 : _a.translations;
    const trans = findPostTranslation(postCopy.metaData, rawLocale) || (translations == null ? void 0 : translations[rawLocale]) || (translations == null ? void 0 : translations[normalizedLocale]) || (translations == null ? void 0 : translations[langPrefix]);
    if (!trans) {
      return postCopy;
    }
    return {
      ...postCopy,
      title: trans.title || postCopy.title,
      description: trans.description || postCopy.description,
      content: trans.content || postCopy.content,
      imageUrl: trans.imageUrl || postCopy.imageUrl,
      metaData: {
        ...postCopy.metaData,
        tldr: trans.tldr || ((_b = postCopy.metaData) == null ? void 0 : _b.tldr),
        keySpecs: Array.isArray(trans.keySpecs) && trans.keySpecs.length ? trans.keySpecs : (_c = postCopy.metaData) == null ? void 0 : _c.keySpecs,
        faqs: Array.isArray(trans.faqs) && trans.faqs.length ? trans.faqs : (_d = postCopy.metaData) == null ? void 0 : _d.faqs,
        relatedLinks: Array.isArray(trans.relatedLinks) && trans.relatedLinks.length ? trans.relatedLinks : (_e = postCopy.metaData) == null ? void 0 : _e.relatedLinks
      }
    };
  };
  return {
    getLocalizedPost
  };
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[slug]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const { t, locale } = useI18n();
    const { localePath } = useLocaleRouter();
    const { formatDate } = useFormatTime();
    const { getLocalizedPost } = useLocalizedPost();
    const segments = route.params.slug;
    const slug = Array.isArray(segments) ? String(segments.at(-1) || "") : String(segments || "");
    const { data, status, error, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      `/api/posts/${encodeURIComponent(slug)}`,
      {
        key: () => `shopark-post-${slug}-${locale.value}`,
        params: computed(() => ({ locale: locale.value })),
        watch: false
      },
      "$oZwQAIC3Dp"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    const post = computed(() => getLocalizedPost(data.value));
    const { pending, requestFailed } = usePageResourceState(data, status, error);
    const meta = computed(() => {
      var _a;
      return ((_a = post.value) == null ? void 0 : _a.metaData) || {};
    });
    const sanitizedContent = computed(() => {
      var _a;
      return sanitizeRichHtml(String(((_a = post.value) == null ? void 0 : _a.content) || ""));
    });
    const isAiGenerated = computed(() => {
      const gen = String(meta.value.generator || "").trim().toLowerCase();
      return gen === "shopark-blog" || gen.includes("ai") || Boolean(meta.value.aiGenerated);
    });
    const aiDisclosureText = computed(() => {
      const code = String(locale.value || "en");
      if (code === "zh-HK") return "AI \u8F14\u52A9\u751F\u6210\u63D0\u793A\uFF1A\u672C\u6587\u7531 ShopArk \u7DE8\u8F2F\u6D41\u7A0B\u7D50\u5408\u751F\u6210\u5F0F AI \u8F14\u52A9\u64B0\u5BEB\u8207\u6821\u5C0D\uFF0C\u5167\u5BB9\u50C5\u4F9B\u696D\u52D9\u53C3\u8003\uFF0C\u4E0D\u69CB\u6210\u6CD5\u5F8B\u3001\u7A05\u52D9\u6216\u6295\u8CC7\u5EFA\u8B70\u3002";
      if (code.startsWith("zh")) return "AI \u8F85\u52A9\u751F\u6210\u63D0\u793A\uFF1A\u672C\u6587\u7531 ShopArk \u7F16\u8F91\u6D41\u7A0B\u7ED3\u5408\u751F\u6210\u5F0F AI \u8F85\u52A9\u64B0\u5199\u4E0E\u6821\u5BF9\uFF0C\u5185\u5BB9\u4EC5\u4F9B\u4E1A\u52A1\u53C2\u8003\uFF0C\u4E0D\u6784\u6210\u6CD5\u5F8B\u3001\u7A0E\u52A1\u6216\u6295\u8D44\u5EFA\u8BAE\u3002";
      if (code === "ru") return "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0435 \u043E\u0431 \u0418\u0418: \u0434\u0430\u043D\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043B\u0435\u043D\u0430 \u0441 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435\u043C \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0433\u043E \u0418\u0418 \u0438 \u0440\u0435\u0434\u0430\u043A\u0446\u0438\u043E\u043D\u043D\u043E\u0439 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 ShopArk. \u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B \u043D\u043E\u0441\u0438\u0442 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0439 \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440 \u0438 \u043D\u0435 \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u044E\u0440\u0438\u0434\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u0438\u043B\u0438 \u043D\u0430\u043B\u043E\u0433\u043E\u0432\u043E\u0439 \u043A\u043E\u043D\u0441\u0443\u043B\u044C\u0442\u0430\u0446\u0438\u0435\u0439.";
      return "AI-Assisted Content Notice: This article was drafted with generative AI assistance and editorial checks by ShopArk. It is provided for informational purposes only and does not constitute legal, tax, or financial advice.";
    });
    useHead(() => ({
      meta: isAiGenerated.value ? [
        { name: "ai-generated-content", content: "ai-assisted" },
        { name: "content-generator", content: String(meta.value.generator || "shopark-blog") }
      ] : []
    }));
    watch(locale, async (nextLocale) => {
      const groupSlug = typeof meta.value.groupSlug === "string" ? meta.value.groupSlug.trim() : "";
      const normNext = String(nextLocale || "").trim();
      if (groupSlug && normNext) {
        const targetSlug = normNext.toLowerCase() === "en" ? groupSlug : `${groupSlug}-${normNext.toLowerCase()}`;
        if (targetSlug !== slug) {
          await navigateTo(localePath(`/blog/${targetSlug}`));
          return;
        }
      }
      await refresh();
    });
    const tldr = computed(() => typeof meta.value.tldr === "string" ? meta.value.tldr : "");
    const keyFacts = computed(() => Array.isArray(meta.value.keySpecs) ? meta.value.keySpecs : []);
    const steps = computed(() => Array.isArray(meta.value.steps) ? meta.value.steps : []);
    const faqs = computed(() => Array.isArray(meta.value.faqs) ? meta.value.faqs : []);
    const relatedLinks = computed(() => Array.isArray(meta.value.relatedLinks) ? meta.value.relatedLinks : []);
    useBlogPostingJsonLd("shopark-blog-post", post);
    useJsonLd("shopark-blog-howto", computed(() => {
      var _a, _b;
      if (!steps.value.length) return null;
      const currentSlug = ((_a = post.value) == null ? void 0 : _a.slug) || slug;
      const path = localePath(`/blog/${currentSlug}`);
      return {
        "@type": "HowTo",
        "@id": `${path}#howto`,
        name: ((_b = post.value) == null ? void 0 : _b.title) || "",
        step: steps.value.map((step, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: step.label || "",
          text: step.value || step.label || ""
        }))
      };
    }));
    const copy = computed(() => ({
      back: t("shopark.blog.back"),
      backToList: t("shopark.blog.backToList"),
      notFound: t("shopark.blog.notFound"),
      tldr: t("shopark.blog.tldr"),
      keyFacts: t("shopark.blog.keyFacts"),
      steps: t("shopark.blog.steps"),
      faq: t("shopark.blog.faq"),
      related: t("shopark.blog.related")
    }));
    useSeoMeta({
      title: () => {
        var _a;
        return ((_a = post.value) == null ? void 0 : _a.title) || t("shopark.blog.seoTitle");
      },
      description: () => {
        var _a;
        return tldr.value || ((_a = post.value) == null ? void 0 : _a.description) || t("shopark.blog.seoDescription");
      },
      keywords: () => {
        var _a;
        return ((_a = post.value) == null ? void 0 : _a.title) || "";
      },
      ogTitle: () => {
        var _a;
        return ((_a = post.value) == null ? void 0 : _a.title) || t("shopark.blog.seoTitle");
      },
      ogDescription: () => {
        var _a;
        return tldr.value || ((_a = post.value) == null ? void 0 : _a.description) || t("shopark.blog.seoDescription");
      },
      ogImage: () => {
        var _a;
        return ((_a = post.value) == null ? void 0 : _a.imageUrl) || "/themes/shopark/og-cover.png";
      },
      ogType: "article",
      twitterCard: "summary_large_image",
      twitterTitle: () => {
        var _a;
        return ((_a = post.value) == null ? void 0 : _a.title) || t("shopark.blog.seoTitle");
      },
      twitterDescription: () => {
        var _a;
        return tldr.value || ((_a = post.value) == null ? void 0 : _a.description) || t("shopark.blog.seoDescription");
      },
      twitterImage: () => {
        var _a;
        return ((_a = post.value) == null ? void 0 : _a.imageUrl) || "/themes/shopark/og-cover.png";
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_NuxtLink = __nuxt_component_3$4;
      const _component_UIcon = _sfc_main$11;
      const _component_PageRequestError = __nuxt_component_0$1;
      const _component_LikeButton = __nuxt_component_3$3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-white" }, _attrs))}><article class="mx-auto max-w-[820px] px-5 py-14 sm:px-8 sm:py-20">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/blog"),
        class: "inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition-colors hover:text-blue-600"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-left-bold",
              class: "h-4 w-4"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(copy.value.back)}`);
          } else {
            return [
              createVNode(_component_UIcon, {
                name: "ph:arrow-left-bold",
                class: "h-4 w-4"
              }),
              createTextVNode(" " + toDisplayString(copy.value.back), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      if (unref(pending) && !post.value) {
        _push(`<div class="mt-10 space-y-4"><div class="h-10 w-3/4 animate-pulse rounded-2xl bg-slate-100"></div><div class="h-64 animate-pulse rounded-3xl bg-slate-100"></div></div>`);
      } else if (unref(requestFailed)) {
        _push(ssrRenderComponent(_component_PageRequestError, { retry: unref(refresh) }, null, _parent));
      } else if (!post.value) {
        _push(`<div class="mt-16 rounded-[2rem] border border-slate-200 bg-slate-50 p-12 text-center">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:file-dashed-duotone",
          class: "mx-auto h-14 w-14 text-slate-300"
        }, null, _parent));
        _push(`<h1 class="mt-5 text-2xl font-black text-slate-950">${ssrInterpolate(copy.value.notFound)}</h1>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/blog"),
          class: "mt-6 inline-flex rounded-full bg-blue-600 px-6 py-3 text-sm font-extrabold text-white transition-colors hover:bg-blue-700"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(copy.value.backToList)}`);
            } else {
              return [
                createTextVNode(toDisplayString(copy.value.backToList), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<!--[--><header class="mt-8"><p class="text-xs font-semibold text-slate-400">${ssrInterpolate(post.value.createdAt ? unref(formatDate)(post.value.createdAt) : "")}</p><h1 class="mt-3 text-3xl font-black leading-[1.2] tracking-[-0.03em] text-slate-950 sm:text-4xl">${ssrInterpolate(post.value.title)}</h1>`);
        if (post.value.description) {
          _push(`<p class="mt-5 text-base leading-8 text-slate-600">${ssrInterpolate(post.value.description)}</p>`);
        } else {
          _push(`<!---->`);
        }
        if (isAiGenerated.value) {
          _push(`<div class="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 text-xs leading-5 text-amber-900">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:sparkle-bold",
            class: "mt-0.5 h-4 w-4 shrink-0 text-amber-600"
          }, null, _parent));
          _push(`<span>${ssrInterpolate(aiDisclosureText.value)}</span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</header>`);
        if (tldr.value) {
          _push(`<div class="mt-7 rounded-2xl border border-blue-100 bg-blue-50/60 p-5"><p class="text-xs font-bold uppercase tracking-wider text-blue-600">${ssrInterpolate(copy.value.tldr)}</p><p class="mt-2 text-base leading-7 text-slate-700">${ssrInterpolate(tldr.value)}</p></div>`);
        } else {
          _push(`<!---->`);
        }
        if (keyFacts.value.length) {
          _push(`<div class="mt-8"><h2 class="text-lg font-black text-slate-950">${ssrInterpolate(copy.value.keyFacts)}</h2><dl class="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2"><!--[-->`);
          ssrRenderList(keyFacts.value, (spec, i) => {
            _push(`<div class="border-b border-slate-100 pb-3"><dt class="text-xs font-semibold text-slate-500">${ssrInterpolate(spec.label)}</dt><dd class="mt-0.5 text-sm font-medium text-slate-900">${ssrInterpolate(spec.value)}</dd></div>`);
          });
          _push(`<!--]--></dl></div>`);
        } else {
          _push(`<!---->`);
        }
        if (post.value.imageUrl) {
          _push(`<img${ssrRenderAttr("src", post.value.imageUrl)}${ssrRenderAttr("alt", post.value.title)} class="mt-10 w-full rounded-3xl border border-slate-200 object-cover">`);
        } else {
          _push(`<!---->`);
        }
        if (sanitizedContent.value) {
          _push(`<div class="prose prose-slate mt-10 max-w-none prose-headings:font-black prose-a:text-blue-600">${(_a = sanitizedContent.value) != null ? _a : ""}</div>`);
        } else {
          _push(`<!---->`);
        }
        if (steps.value.length) {
          _push(`<section class="mt-10"><h2 class="text-lg font-black text-slate-950">${ssrInterpolate(copy.value.steps)}</h2><ol class="mt-4 space-y-3"><!--[-->`);
          ssrRenderList(steps.value, (step, i) => {
            _push(`<li class="flex gap-3"><span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">${ssrInterpolate(i + 1)}</span><div class="min-w-0"><p class="text-sm font-bold text-slate-900">${ssrInterpolate(step.label)}</p>`);
            if (step.value) {
              _push(`<p class="mt-0.5 text-sm leading-6 text-slate-600">${ssrInterpolate(step.value)}</p>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div></li>`);
          });
          _push(`<!--]--></ol></section>`);
        } else {
          _push(`<!---->`);
        }
        if (faqs.value.length) {
          _push(`<section class="mt-10"><h2 class="text-lg font-black text-slate-950">${ssrInterpolate(copy.value.faq)}</h2><div class="mt-3 border-t border-slate-100"><!--[-->`);
          ssrRenderList(faqs.value, (faq, i) => {
            _push(`<details class="border-b border-slate-100 py-4"><summary class="cursor-pointer list-none text-sm font-bold text-slate-900">${ssrInterpolate(faq.question)}</summary><p class="mt-2 text-sm leading-7 text-slate-600">${ssrInterpolate(faq.answer)}</p></details>`);
          });
          _push(`<!--]--></div></section>`);
        } else {
          _push(`<!---->`);
        }
        if (relatedLinks.value.length) {
          _push(`<section class="mt-10"><h2 class="text-lg font-black text-slate-950">${ssrInterpolate(copy.value.related)}</h2><ul class="mt-4 space-y-2"><!--[-->`);
          ssrRenderList(relatedLinks.value, (link, i) => {
            _push(`<li>`);
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: unref(localePath)(link.url),
              class: "text-sm font-semibold text-blue-600 hover:underline"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(link.title)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(link.title), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(`</li>`);
          });
          _push(`<!--]--></ul></section>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="mt-12 flex items-center justify-between border-t border-slate-100 pt-6"><div class="flex items-center gap-3">`);
        _push(ssrRenderComponent(_component_LikeButton, {
          "target-type": "post",
          "target-id": post.value.slug || post.value.id,
          "initial-count": post.value.likes || 0,
          size: "md",
          "auto-fetch": ""
        }, null, _parent));
        _push(`</div>`);
        if (post.value.views) {
          _push(`<div class="flex items-center gap-1.5 text-xs text-slate-400">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:eye",
            class: "w-4 h-4"
          }, null, _parent));
          _push(`<span>${ssrInterpolate(post.value.views)}</span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><!--]-->`);
      }
      _push(`</article></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/shopark/pages/blog/[slug].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_slug_-cH0WXbYl.mjs.map
