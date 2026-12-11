import __nuxt_component_0 from './ShoparkAuthShell-B9HW5m23.mjs';
import __nuxt_component_1 from './ShoparkOAuthButtons-D15EyAvc.mjs';
import { bB as useCustomerAuth, v as useLocaleRouter, ay as useRoute, ak as navigateTo, bq as useSeoMeta, aq as _sfc_main$z, a1 as _sfc_main$F, g as _sfc_main$D, n as _sfc_main$10, an as __nuxt_component_3$3, e as _sfc_main$X } from './server.mjs';
import { _ as _sfc_main$1 } from './Form-Bf-Z2NdL.mjs';
import { _ as __nuxt_component_10 } from './CaptchaSlider-BpUMPPhg.mjs';
import { defineComponent, withAsyncContext, reactive, ref, computed, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from 'vue/server-renderer';
import { u as useShoparkAuthRedirect } from './useShoparkAuthRedirect-CpJ917pf.mjs';
import { u as useShoparkConsoleCopy } from './useShoparkConsole-DZjRQOJ4.mjs';
import './useShoparkLogo-CWqcFbLY.mjs';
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
  __name: "login",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { copy } = useShoparkConsoleCopy();
    const { login, loggedIn } = useCustomerAuth();
    const { localePath } = useLocaleRouter();
    const { redirectPath, withRedirect } = useShoparkAuthRedirect();
    const route = useRoute();
    if (loggedIn.value) [__temp, __restore] = withAsyncContext(() => navigateTo(redirectPath.value, { replace: true })), await __temp, __restore();
    const form = reactive({ email: "", password: "" });
    const showPassword = ref(false);
    const loading = ref(false);
    const errorMessage = ref("");
    const captchaRef = ref(null);
    const captchaTicket = ref("");
    const redirectTarget = computed(() => {
      const raw = typeof route.query.redirect === "string" ? route.query.redirect : "";
      return raw.startsWith("/") && !raw.startsWith("//") && !raw.includes("\\") ? raw : "";
    });
    const oauthError = computed(() => {
      const raw = typeof route.query.error === "string" ? route.query.error : "";
      const map = {
        google_auth_failed: copy.value.auth.oauthGoogleFailed,
        github_auth_failed: copy.value.auth.oauthGithubFailed,
        oauth_email_unverified: copy.value.auth.oauthEmailUnverified
      };
      return map[raw] || "";
    });
    const handleCaptchaSuccess = async (ticket) => {
      captchaTicket.value = ticket;
      await handleLogin();
    };
    const handleLogin = async () => {
      var _a, _b;
      if (loading.value) return;
      loading.value = true;
      errorMessage.value = "";
      const ticket = captchaTicket.value || void 0;
      captchaTicket.value = "";
      try {
        await login({ email: form.email.trim(), password: form.password, captchaTicket: ticket });
        await navigateTo(redirectPath.value, { replace: true });
      } catch (err) {
        const error = err && typeof err === "object" ? err : {};
        errorMessage.value = error.message || error.statusMessage || copy.value.auth.loginFailed;
        const errData = ((_a = error.data) == null ? void 0 : _a.data) || error.data || error;
        const isLocked = Boolean(error.isLocked || (errData == null ? void 0 : errData.isLocked) || error.statusCode === 429);
        const shouldShowCaptcha = !isLocked && Boolean(error.needCaptcha || (errData == null ? void 0 : errData.needCaptcha));
        if (shouldShowCaptcha) {
          (_b = captchaRef.value) == null ? void 0 : _b.show();
        }
      } finally {
        loading.value = false;
      }
    };
    useSeoMeta({
      title: () => copy.value.auth.seoLoginTitle,
      description: () => copy.value.auth.seoLoginDescription,
      robots: "noindex, nofollow"
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ShoparkAuthShell = __nuxt_component_0;
      const _component_ShoparkOAuthButtons = __nuxt_component_1;
      const _component_UAlert = _sfc_main$z;
      const _component_UForm = _sfc_main$1;
      const _component_UFormField = _sfc_main$F;
      const _component_UInput = _sfc_main$D;
      const _component_UIcon = _sfc_main$10;
      const _component_NuxtLink = __nuxt_component_3$3;
      const _component_UButton = _sfc_main$X;
      const _component_CaptchaSlider = __nuxt_component_10;
      _push(ssrRenderComponent(_component_ShoparkAuthShell, mergeProps({
        title: unref(copy).auth.loginTitle,
        subtitle: unref(copy).auth.loginSubtitle,
        "hero-title": unref(copy).auth.loginTitle,
        "hero-subtitle": unref(copy).auth.loginSubtitle
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_ShoparkOAuthButtons, {
              "continue-label": unref(copy).auth.orContinue,
              redirect: redirectTarget.value
            }, null, _parent2, _scopeId));
            if (oauthError.value) {
              _push2(ssrRenderComponent(_component_UAlert, {
                color: "error",
                variant: "subtle",
                icon: "ph:warning-circle-bold",
                description: oauthError.value,
                class: "mb-5 rounded-xl"
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(ssrRenderComponent(_component_UForm, {
              state: form,
              class: "space-y-5",
              onSubmit: handleLogin
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_UFormField, {
                    label: unref(copy).auth.email,
                    name: "email",
                    required: ""
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_UInput, {
                          modelValue: form.email,
                          "onUpdate:modelValue": ($event) => form.email = $event,
                          type: "email",
                          autocomplete: "email",
                          size: "xl",
                          class: "w-full",
                          placeholder: unref(copy).auth.emailPlaceholder
                        }, null, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_component_UInput, {
                            modelValue: form.email,
                            "onUpdate:modelValue": ($event) => form.email = $event,
                            type: "email",
                            autocomplete: "email",
                            size: "xl",
                            class: "w-full",
                            placeholder: unref(copy).auth.emailPlaceholder
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_UFormField, {
                    label: unref(copy).auth.password,
                    name: "password",
                    required: ""
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_UInput, {
                          modelValue: form.password,
                          "onUpdate:modelValue": ($event) => form.password = $event,
                          type: showPassword.value ? "text" : "password",
                          autocomplete: "current-password",
                          size: "xl",
                          class: "w-full",
                          placeholder: unref(copy).auth.passwordPlaceholder
                        }, {
                          trailing: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<button type="button" tabindex="-1" class="flex items-center text-slate-400 hover:text-slate-600 focus:outline-none transition-colors"${ssrRenderAttr("aria-label", showPassword.value ? "Hide password" : "Show password")}${_scopeId4}>`);
                              _push5(ssrRenderComponent(_component_UIcon, {
                                name: showPassword.value ? "ph:eye-slash-bold" : "ph:eye-bold",
                                class: "h-5 w-5"
                              }, null, _parent5, _scopeId4));
                              _push5(`</button>`);
                            } else {
                              return [
                                createVNode("button", {
                                  type: "button",
                                  tabindex: "-1",
                                  class: "flex items-center text-slate-400 hover:text-slate-600 focus:outline-none transition-colors",
                                  "aria-label": showPassword.value ? "Hide password" : "Show password",
                                  onClick: ($event) => showPassword.value = !showPassword.value
                                }, [
                                  createVNode(_component_UIcon, {
                                    name: showPassword.value ? "ph:eye-slash-bold" : "ph:eye-bold",
                                    class: "h-5 w-5"
                                  }, null, 8, ["name"])
                                ], 8, ["aria-label", "onClick"])
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_component_UInput, {
                            modelValue: form.password,
                            "onUpdate:modelValue": ($event) => form.password = $event,
                            type: showPassword.value ? "text" : "password",
                            autocomplete: "current-password",
                            size: "xl",
                            class: "w-full",
                            placeholder: unref(copy).auth.passwordPlaceholder
                          }, {
                            trailing: withCtx(() => [
                              createVNode("button", {
                                type: "button",
                                tabindex: "-1",
                                class: "flex items-center text-slate-400 hover:text-slate-600 focus:outline-none transition-colors",
                                "aria-label": showPassword.value ? "Hide password" : "Show password",
                                onClick: ($event) => showPassword.value = !showPassword.value
                              }, [
                                createVNode(_component_UIcon, {
                                  name: showPassword.value ? "ph:eye-slash-bold" : "ph:eye-bold",
                                  class: "h-5 w-5"
                                }, null, 8, ["name"])
                              ], 8, ["aria-label", "onClick"])
                            ]),
                            _: 1
                          }, 8, ["modelValue", "onUpdate:modelValue", "type", "placeholder"])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`<div class="flex items-center justify-end"${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_NuxtLink, {
                    to: unref(localePath)("/auth/forgot-password"),
                    class: "text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`${ssrInterpolate(unref(copy).auth.forgotPassword)}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(unref(copy).auth.forgotPassword), 1)
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`</div>`);
                  if (errorMessage.value) {
                    _push3(ssrRenderComponent(_component_UAlert, {
                      color: "error",
                      variant: "subtle",
                      icon: "ph:warning-circle-bold",
                      description: errorMessage.value,
                      class: "rounded-xl"
                    }, null, _parent3, _scopeId2));
                  } else {
                    _push3(`<!---->`);
                  }
                  _push3(ssrRenderComponent(_component_UButton, {
                    type: "submit",
                    size: "xl",
                    block: "",
                    class: "rounded-xl bg-blue-600 hover:bg-blue-700 py-3.5 text-base font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 cursor-pointer",
                    loading: loading.value,
                    disabled: !form.email || !form.password
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`${ssrInterpolate(unref(copy).auth.signIn)}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(unref(copy).auth.signIn), 1)
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_UFormField, {
                      label: unref(copy).auth.email,
                      name: "email",
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_UInput, {
                          modelValue: form.email,
                          "onUpdate:modelValue": ($event) => form.email = $event,
                          type: "email",
                          autocomplete: "email",
                          size: "xl",
                          class: "w-full",
                          placeholder: unref(copy).auth.emailPlaceholder
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    createVNode(_component_UFormField, {
                      label: unref(copy).auth.password,
                      name: "password",
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_UInput, {
                          modelValue: form.password,
                          "onUpdate:modelValue": ($event) => form.password = $event,
                          type: showPassword.value ? "text" : "password",
                          autocomplete: "current-password",
                          size: "xl",
                          class: "w-full",
                          placeholder: unref(copy).auth.passwordPlaceholder
                        }, {
                          trailing: withCtx(() => [
                            createVNode("button", {
                              type: "button",
                              tabindex: "-1",
                              class: "flex items-center text-slate-400 hover:text-slate-600 focus:outline-none transition-colors",
                              "aria-label": showPassword.value ? "Hide password" : "Show password",
                              onClick: ($event) => showPassword.value = !showPassword.value
                            }, [
                              createVNode(_component_UIcon, {
                                name: showPassword.value ? "ph:eye-slash-bold" : "ph:eye-bold",
                                class: "h-5 w-5"
                              }, null, 8, ["name"])
                            ], 8, ["aria-label", "onClick"])
                          ]),
                          _: 1
                        }, 8, ["modelValue", "onUpdate:modelValue", "type", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    createVNode("div", { class: "flex items-center justify-end" }, [
                      createVNode(_component_NuxtLink, {
                        to: unref(localePath)("/auth/forgot-password"),
                        class: "text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(copy).auth.forgotPassword), 1)
                        ]),
                        _: 1
                      }, 8, ["to"])
                    ]),
                    errorMessage.value ? (openBlock(), createBlock(_component_UAlert, {
                      key: 0,
                      color: "error",
                      variant: "subtle",
                      icon: "ph:warning-circle-bold",
                      description: errorMessage.value,
                      class: "rounded-xl"
                    }, null, 8, ["description"])) : createCommentVNode("", true),
                    createVNode(_component_UButton, {
                      type: "submit",
                      size: "xl",
                      block: "",
                      class: "rounded-xl bg-blue-600 hover:bg-blue-700 py-3.5 text-base font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 cursor-pointer",
                      loading: loading.value,
                      disabled: !form.email || !form.password
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(copy).auth.signIn), 1)
                      ]),
                      _: 1
                    }, 8, ["loading", "disabled"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="mt-6 text-center text-sm text-slate-500"${_scopeId}><span${_scopeId}>${ssrInterpolate(unref(copy).auth.noAccount)}</span>`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: unref(withRedirect)("/auth/register"),
              class: "ml-1.5 font-bold text-blue-600 hover:text-blue-700"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(copy).auth.createAccount)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(copy).auth.createAccount), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><p class="mt-4 text-center text-xs leading-5 text-slate-400"${_scopeId}>${ssrInterpolate(unref(copy).auth.agreePrefix)} `);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: unref(localePath)("/page/terms"),
              target: "_blank",
              rel: "noopener noreferrer",
              class: "font-semibold text-blue-600 hover:underline"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(copy).auth.terms)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(copy).auth.terms), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(copy).auth.and)} `);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: unref(localePath)("/page/privacy"),
              target: "_blank",
              rel: "noopener noreferrer",
              class: "font-semibold text-blue-600 hover:underline"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(copy).auth.privacy)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(copy).auth.privacy), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</p>`);
            _push2(ssrRenderComponent(_component_CaptchaSlider, {
              ref_key: "captchaRef",
              ref: captchaRef,
              onSuccess: handleCaptchaSuccess
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_ShoparkOAuthButtons, {
                "continue-label": unref(copy).auth.orContinue,
                redirect: redirectTarget.value
              }, null, 8, ["continue-label", "redirect"]),
              oauthError.value ? (openBlock(), createBlock(_component_UAlert, {
                key: 0,
                color: "error",
                variant: "subtle",
                icon: "ph:warning-circle-bold",
                description: oauthError.value,
                class: "mb-5 rounded-xl"
              }, null, 8, ["description"])) : createCommentVNode("", true),
              createVNode(_component_UForm, {
                state: form,
                class: "space-y-5",
                onSubmit: handleLogin
              }, {
                default: withCtx(() => [
                  createVNode(_component_UFormField, {
                    label: unref(copy).auth.email,
                    name: "email",
                    required: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_UInput, {
                        modelValue: form.email,
                        "onUpdate:modelValue": ($event) => form.email = $event,
                        type: "email",
                        autocomplete: "email",
                        size: "xl",
                        class: "w-full",
                        placeholder: unref(copy).auth.emailPlaceholder
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode(_component_UFormField, {
                    label: unref(copy).auth.password,
                    name: "password",
                    required: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_UInput, {
                        modelValue: form.password,
                        "onUpdate:modelValue": ($event) => form.password = $event,
                        type: showPassword.value ? "text" : "password",
                        autocomplete: "current-password",
                        size: "xl",
                        class: "w-full",
                        placeholder: unref(copy).auth.passwordPlaceholder
                      }, {
                        trailing: withCtx(() => [
                          createVNode("button", {
                            type: "button",
                            tabindex: "-1",
                            class: "flex items-center text-slate-400 hover:text-slate-600 focus:outline-none transition-colors",
                            "aria-label": showPassword.value ? "Hide password" : "Show password",
                            onClick: ($event) => showPassword.value = !showPassword.value
                          }, [
                            createVNode(_component_UIcon, {
                              name: showPassword.value ? "ph:eye-slash-bold" : "ph:eye-bold",
                              class: "h-5 w-5"
                            }, null, 8, ["name"])
                          ], 8, ["aria-label", "onClick"])
                        ]),
                        _: 1
                      }, 8, ["modelValue", "onUpdate:modelValue", "type", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode("div", { class: "flex items-center justify-end" }, [
                    createVNode(_component_NuxtLink, {
                      to: unref(localePath)("/auth/forgot-password"),
                      class: "text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(copy).auth.forgotPassword), 1)
                      ]),
                      _: 1
                    }, 8, ["to"])
                  ]),
                  errorMessage.value ? (openBlock(), createBlock(_component_UAlert, {
                    key: 0,
                    color: "error",
                    variant: "subtle",
                    icon: "ph:warning-circle-bold",
                    description: errorMessage.value,
                    class: "rounded-xl"
                  }, null, 8, ["description"])) : createCommentVNode("", true),
                  createVNode(_component_UButton, {
                    type: "submit",
                    size: "xl",
                    block: "",
                    class: "rounded-xl bg-blue-600 hover:bg-blue-700 py-3.5 text-base font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 cursor-pointer",
                    loading: loading.value,
                    disabled: !form.email || !form.password
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(copy).auth.signIn), 1)
                    ]),
                    _: 1
                  }, 8, ["loading", "disabled"])
                ]),
                _: 1
              }, 8, ["state"]),
              createVNode("div", { class: "mt-6 text-center text-sm text-slate-500" }, [
                createVNode("span", null, toDisplayString(unref(copy).auth.noAccount), 1),
                createVNode(_component_NuxtLink, {
                  to: unref(withRedirect)("/auth/register"),
                  class: "ml-1.5 font-bold text-blue-600 hover:text-blue-700"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(copy).auth.createAccount), 1)
                  ]),
                  _: 1
                }, 8, ["to"])
              ]),
              createVNode("p", { class: "mt-4 text-center text-xs leading-5 text-slate-400" }, [
                createTextVNode(toDisplayString(unref(copy).auth.agreePrefix) + " ", 1),
                createVNode(_component_NuxtLink, {
                  to: unref(localePath)("/page/terms"),
                  target: "_blank",
                  rel: "noopener noreferrer",
                  class: "font-semibold text-blue-600 hover:underline"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(copy).auth.terms), 1)
                  ]),
                  _: 1
                }, 8, ["to"]),
                createTextVNode(" " + toDisplayString(unref(copy).auth.and) + " ", 1),
                createVNode(_component_NuxtLink, {
                  to: unref(localePath)("/page/privacy"),
                  target: "_blank",
                  rel: "noopener noreferrer",
                  class: "font-semibold text-blue-600 hover:underline"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(copy).auth.privacy), 1)
                  ]),
                  _: 1
                }, 8, ["to"])
              ]),
              createVNode(_component_CaptchaSlider, {
                ref_key: "captchaRef",
                ref: captchaRef,
                onSuccess: handleCaptchaSuccess
              }, null, 512)
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/shopark/pages/auth/login.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=login-Bu_6x4rt.mjs.map
