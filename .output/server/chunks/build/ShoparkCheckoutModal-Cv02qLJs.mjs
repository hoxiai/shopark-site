import { bJ as useCheckout, u as useI18n, v as useLocaleRouter, a as useToast, i as _sfc_main$L, e as _sfc_main$X, bK as __nuxt_component_2$1, an as __nuxt_component_3$3 } from './server.mjs';
import { defineComponent, ref, computed, unref, withCtx, createTextVNode, toDisplayString, createVNode, isRef, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderSlot, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { u as useShoparkPlanName, i as isShoparkPlanKey, a as isShoparkDowngrade } from './useShoparkPlanName-DlYj_Dxm.mjs';
import { u as useShoparkConsoleCopy } from './useShoparkConsole-DZjRQOJ4.mjs';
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
  __name: "ShoparkCheckoutModal",
  __ssrInlineRender: true,
  props: {
    productId: {},
    orderId: {},
    planKey: {},
    subscriptionMode: {},
    targetSubscriptionId: {},
    shoparkStoreId: {},
    currentStorePlanKey: {}
  },
  emits: ["success"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const {
      isCreatingOrder,
      isOrderModalOpen,
      openCheckoutModal,
      closeCheckoutModal,
      continuePayment,
      orderId,
      orderAmount,
      orderCurrency
    } = useCheckout();
    const { planCopy } = useShoparkPlanName();
    const { copy } = useShoparkConsoleCopy();
    const { locale } = useI18n();
    const { localePath } = useLocaleRouter();
    const toast = useToast();
    const checking = ref(false);
    const downgradeOpen = ref(false);
    const CHECKOUT_NOTICE_MAP = {
      zh: {
        prefix: "\u7EE7\u7EED\u652F\u4ED8\u5373\u8868\u793A\u60A8\u5DF2\u9605\u8BFB\u5E76\u540C\u610F",
        terms: "\u670D\u52A1\u6761\u6B3E\uFF08\u542B 7 \u5929\u9996\u8D2D\u9000\u6B3E\u4E0E\u7EED\u8D39\u8BF4\u660E\uFF09",
        and: "\u53CA",
        privacy: "\u9690\u79C1\u653F\u7B56",
        suffix: "\u3002\u8D26\u5355\u4EE5\u8BA2\u5355\u5E01\u79CD\u7ED3\u7B97\uFF0C\u8DE8\u5883\u652F\u4ED8\u6E20\u9053\u53EF\u80FD\u6309\u5B9E\u65F6\u6C47\u7387\u6298\u7B97\u3002"
      },
      "zh-HK": {
        prefix: "\u7E7C\u7E8C\u652F\u4ED8\u5373\u8868\u793A\u60A8\u5DF2\u95B1\u8B80\u4E26\u540C\u610F",
        terms: "\u670D\u52D9\u689D\u6B3E\uFF08\u542B 7 \u5929\u9996\u8CFC\u9000\u6B3E\u8207\u7E8C\u8CBB\u8AAA\u660E\uFF09",
        and: "\u53CA",
        privacy: "\u79C1\u96B1\u653F\u7B56",
        suffix: "\u3002\u8CEC\u55AE\u4EE5\u8A02\u55AE\u5E63\u7A2E\u7D50\u7B97\uFF0C\u8DE8\u5883\u652F\u4ED8\u6E20\u9053\u53EF\u80FD\u6309\u5BE6\u6642\u532F\u7387\u6298\u7B97\u3002"
      },
      en: {
        prefix: "By completing payment, you agree to our",
        terms: "Terms of Service (including 7-day first-time refund & renewal rules)",
        and: "and",
        privacy: "Privacy Policy",
        suffix: ". Charges are settled in the displayed order currency; local payment rails may apply live FX conversion."
      },
      ru: {
        prefix: "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u044F \u043E\u043F\u043B\u0430\u0442\u0443, \u0432\u044B \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442\u0435",
        terms: "\u0423\u0441\u043B\u043E\u0432\u0438\u044F \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F (\u0432\u043A\u043B\u044E\u0447\u0430\u044F 7-\u0434\u043D\u0435\u0432\u043D\u044B\u0439 \u0432\u043E\u0437\u0432\u0440\u0430\u0442 \u0438 \u043F\u0440\u0430\u0432\u0438\u043B\u0430 \u043F\u0440\u043E\u0434\u043B\u0435\u043D\u0438\u044F)",
        and: "\u0438",
        privacy: "\u041F\u043E\u043B\u0438\u0442\u0438\u043A\u0443 \u043A\u043E\u043D\u0444\u0438\u0434\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0438",
        suffix: ". \u0421\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F \u0432 \u0432\u0430\u043B\u044E\u0442\u0435 \u0437\u0430\u043A\u0430\u0437\u0430; \u043F\u043B\u0430\u0442\u0451\u0436\u043D\u044B\u0435 \u043A\u0430\u043D\u0430\u043B\u044B \u043C\u043E\u0433\u0443\u0442 \u043F\u0440\u0438\u043C\u0435\u043D\u044F\u0442\u044C \u0430\u043A\u0442\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u0443\u0440\u0441 \u043E\u0431\u043C\u0435\u043D\u0430."
      }
    };
    const checkoutNotice = computed(() => {
      const code = String(locale.value || "en");
      if (code in CHECKOUT_NOTICE_MAP) return CHECKOUT_NOTICE_MAP[code];
      return code.startsWith("zh") ? CHECKOUT_NOTICE_MAP.zh : CHECKOUT_NOTICE_MAP.en;
    });
    const buildCheckoutMeta = () => {
      const meta = {};
      if (props.subscriptionMode) {
        meta.subscription_mode = props.subscriptionMode;
      }
      if (props.targetSubscriptionId && props.targetSubscriptionId.trim()) {
        meta.target_subscription_id = props.targetSubscriptionId.trim();
      }
      if (props.shoparkStoreId !== null && props.shoparkStoreId !== void 0 && String(props.shoparkStoreId).trim() !== "") {
        meta.store_id = String(props.shoparkStoreId).trim();
      }
      return Object.keys(meta).length > 0 ? meta : void 0;
    };
    const open = async () => {
      if (checking.value || isCreatingOrder.value) return;
      if (props.orderId) return continuePayment(props.orderId);
      if (!props.productId) return;
      checking.value = true;
      try {
        if (props.planKey && props.subscriptionMode !== "new_seat") {
          let baselineKey = null;
          if (props.currentStorePlanKey && isShoparkPlanKey(props.currentStorePlanKey)) {
            baselineKey = props.currentStorePlanKey;
          } else {
            const result = await $fetch("/api/shopark/entitlement");
            const targetSubId = props.targetSubscriptionId ? String(props.targetSubscriptionId).trim() : "";
            const targetStoreId = props.shoparkStoreId !== null && props.shoparkStoreId !== void 0 && String(props.shoparkStoreId).trim() !== "" ? Number(props.shoparkStoreId) : null;
            if ((targetSubId || targetStoreId !== null) && Array.isArray(result.data.subscriptions)) {
              const matched = result.data.subscriptions.find((seat) => {
                if (targetSubId && seat.id === targetSubId) return true;
                if (!targetSubId && targetStoreId !== null && seat.storeId === targetStoreId) return true;
                return false;
              });
              baselineKey = matched ? matched.planKey : "free";
            } else {
              baselineKey = result.data.planKey;
            }
          }
          if (!baselineKey || !isShoparkPlanKey(baselineKey)) throw new Error("Invalid current plan");
          if (isShoparkDowngrade(baselineKey, props.planKey)) {
            downgradeOpen.value = true;
            return;
          }
        }
        const metaData = buildCheckoutMeta();
        if (metaData) {
          await openCheckoutModal(props.productId, 1, metaData);
        } else {
          await openCheckoutModal(props.productId, 1);
        }
      } catch {
        toast.add({ title: copy.value.subscription.loadFailed, color: "error" });
      } finally {
        checking.value = false;
      }
    };
    const handleSuccess = (paidOrderId) => {
      closeCheckoutModal();
      emit("success", paidOrderId);
    };
    __expose({ open });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UModal = _sfc_main$L;
      const _component_UButton = _sfc_main$X;
      const _component_PaymentWorkspace = __nuxt_component_2$1;
      const _component_NuxtLink = __nuxt_component_3$3;
      _push(`<!--[-->`);
      ssrRenderSlot(_ctx.$slots, "trigger", {
        loading: unref(isCreatingOrder) || checking.value,
        open
      }, null, _push, _parent);
      _push(ssrRenderComponent(_component_UModal, {
        open: downgradeOpen.value,
        "onUpdate:open": ($event) => downgradeOpen.value = $event,
        ui: { content: "w-[calc(100vw-2rem)] max-w-md rounded-3xl" }
      }, {
        content: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-4 p-6"${_scopeId}><p class="text-sm leading-6 text-amber-800"${_scopeId}>${ssrInterpolate(unref(planCopy).downgrade)}</p><p class="text-sm leading-6 text-slate-600"${_scopeId}>${ssrInterpolate(unref(planCopy).downgradeBlocked)}</p>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "outline",
              onClick: ($event) => downgradeOpen.value = false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(planCopy).cancel)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(planCopy).cancel), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-4 p-6" }, [
                createVNode("p", { class: "text-sm leading-6 text-amber-800" }, toDisplayString(unref(planCopy).downgrade), 1),
                createVNode("p", { class: "text-sm leading-6 text-slate-600" }, toDisplayString(unref(planCopy).downgradeBlocked), 1),
                createVNode(_component_UButton, {
                  color: "neutral",
                  variant: "outline",
                  onClick: ($event) => downgradeOpen.value = false
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(planCopy).cancel), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UModal, {
        open: unref(isOrderModalOpen),
        "onUpdate:open": ($event) => isRef(isOrderModalOpen) ? isOrderModalOpen.value = $event : null,
        scrollable: "",
        ui: { content: "w-[calc(100vw-1rem)] max-w-2xl overflow-hidden rounded-2xl sm:max-w-3xl sm:w-[calc(100vw-2rem)] sm:rounded-3xl" }
      }, {
        content: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex flex-col"${_scopeId}>`);
            if (unref(orderId)) {
              _push2(ssrRenderComponent(_component_PaymentWorkspace, {
                "order-id": unref(orderId),
                amount: unref(orderAmount),
                currency: unref(orderCurrency),
                closable: "",
                onClose: unref(closeCheckoutModal),
                onSuccess: handleSuccess
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (unref(orderId)) {
              _push2(`<div class="border-t border-slate-200/80 bg-slate-50 px-5 py-3 text-[11px] leading-relaxed text-slate-500"${_scopeId}><span${_scopeId}>${ssrInterpolate(checkoutNotice.value.prefix)}</span>`);
              _push2(ssrRenderComponent(_component_NuxtLink, {
                to: unref(localePath)("/page/terms"),
                target: "_blank",
                rel: "noopener noreferrer",
                class: "mx-1 font-semibold text-blue-600 hover:underline"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(checkoutNotice.value.terms)}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(checkoutNotice.value.terms), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(checkoutNotice.value.and)}</span>`);
              _push2(ssrRenderComponent(_component_NuxtLink, {
                to: unref(localePath)("/page/privacy"),
                target: "_blank",
                rel: "noopener noreferrer",
                class: "mx-1 font-semibold text-blue-600 hover:underline"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(checkoutNotice.value.privacy)}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(checkoutNotice.value.privacy), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(checkoutNotice.value.suffix)}</span></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex flex-col" }, [
                unref(orderId) ? (openBlock(), createBlock(_component_PaymentWorkspace, {
                  key: 0,
                  "order-id": unref(orderId),
                  amount: unref(orderAmount),
                  currency: unref(orderCurrency),
                  closable: "",
                  onClose: unref(closeCheckoutModal),
                  onSuccess: handleSuccess
                }, null, 8, ["order-id", "amount", "currency", "onClose"])) : createCommentVNode("", true),
                unref(orderId) ? (openBlock(), createBlock("div", {
                  key: 1,
                  class: "border-t border-slate-200/80 bg-slate-50 px-5 py-3 text-[11px] leading-relaxed text-slate-500"
                }, [
                  createVNode("span", null, toDisplayString(checkoutNotice.value.prefix), 1),
                  createVNode(_component_NuxtLink, {
                    to: unref(localePath)("/page/terms"),
                    target: "_blank",
                    rel: "noopener noreferrer",
                    class: "mx-1 font-semibold text-blue-600 hover:underline"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(checkoutNotice.value.terms), 1)
                    ]),
                    _: 1
                  }, 8, ["to"]),
                  createVNode("span", null, toDisplayString(checkoutNotice.value.and), 1),
                  createVNode(_component_NuxtLink, {
                    to: unref(localePath)("/page/privacy"),
                    target: "_blank",
                    rel: "noopener noreferrer",
                    class: "mx-1 font-semibold text-blue-600 hover:underline"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(checkoutNotice.value.privacy), 1)
                    ]),
                    _: 1
                  }, 8, ["to"]),
                  createVNode("span", null, toDisplayString(checkoutNotice.value.suffix), 1)
                ])) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/shopark/components/ShoparkCheckoutModal.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_9 = Object.assign(_sfc_main, { __name: "ShoparkCheckoutModal" });

export { __nuxt_component_9 as default };
//# sourceMappingURL=ShoparkCheckoutModal-Cv02qLJs.mjs.map
