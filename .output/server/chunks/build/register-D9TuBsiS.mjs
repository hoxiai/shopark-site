import __nuxt_component_0 from './ShoparkAuthShell-B9HW5m23.mjs';
import __nuxt_component_1 from './ShoparkOAuthButtons-D15EyAvc.mjs';
import { bB as useCustomerAuth, v as useLocaleRouter, ay as useRoute, a as useToast, ak as navigateTo, bq as useSeoMeta, an as __nuxt_component_3$3, aq as _sfc_main$z, a1 as _sfc_main$F, g as _sfc_main$D, n as _sfc_main$10, e as _sfc_main$X } from './server.mjs';
import { _ as _sfc_main$1 } from './Form-Bf-Z2NdL.mjs';
import { defineComponent, withAsyncContext, computed, reactive, ref, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, createCommentVNode, withDirectives, vModelCheckbox, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain } from 'vue/server-renderer';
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

const MIN_PASSWORD_LENGTH = 8;
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "register",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { copy } = useShoparkConsoleCopy();
    const { register, loggedIn } = useCustomerAuth();
    const { localePath } = useLocaleRouter();
    const { redirectPath, withRedirect } = useShoparkAuthRedirect();
    const route = useRoute();
    const toast = useToast();
    if (loggedIn.value) [__temp, __restore] = withAsyncContext(() => navigateTo(redirectPath.value, { replace: true })), await __temp, __restore();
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
    const form = reactive({ nickname: "", email: "", password: "", confirmPassword: "" });
    const agreedToPolicies = ref(false);
    const showPassword = ref(false);
    const showConfirmPassword = ref(false);
    const loading = ref(false);
    const errorMessage = ref("");
    const handleRegister = async () => {
      if (loading.value) return;
      errorMessage.value = "";
      if (!agreedToPolicies.value) {
        errorMessage.value = copy.value.auth.agreeRequired;
        return;
      }
      if (form.password.length < MIN_PASSWORD_LENGTH) {
        errorMessage.value = copy.value.auth.passwordTooShort;
        return;
      }
      if (form.password !== form.confirmPassword) {
        errorMessage.value = copy.value.auth.passwordMismatch;
        return;
      }
      loading.value = true;
      try {
        await register({ email: form.email.trim(), password: form.password, nickname: form.nickname.trim() || void 0 });
        if (false) ;
        toast.add({ title: copy.value.auth.registered, color: "success", icon: "ph:envelope-simple-bold" });
        await navigateTo(redirectPath.value, { replace: true });
      } catch (err) {
        const error = err && typeof err === "object" ? err : {};
        errorMessage.value = error.message || error.statusMessage || copy.value.auth.registerFailed;
      } finally {
        loading.value = false;
      }
    };
    useSeoMeta({
      title: () => copy.value.auth.seoRegisterTitle,
      description: () => copy.value.auth.seoRegisterDescription,
      robots: "noindex, nofollow"
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ShoparkAuthShell = __nuxt_component_0;
      const _component_ShoparkOAuthButtons = __nuxt_component_1;
      const _component_NuxtLink = __nuxt_component_3$3;
      const _component_UAlert = _sfc_main$z;
      const _component_UForm = _sfc_main$1;
      const _component_UFormField = _sfc_main$F;
      const _component_UInput = _sfc_main$D;
      const _component_UIcon = _sfc_main$10;
      const _component_UButton = _sfc_main$X;
      _push(ssrRenderComponent(_component_ShoparkAuthShell, mergeProps({
        title: unref(copy).auth.registerTitle,
        subtitle: unref(copy).auth.registerSubtitle,
        "hero-title": unref(copy).auth.registerTitle,
        "hero-subtitle": unref(copy).auth.registerSubtitle
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_ShoparkOAuthButtons, {
              "continue-label": unref(copy).auth.orContinue,
              redirect: redirectTarget.value
            }, null, _parent2, _scopeId));
            _push2(`<p class="-mt-2 mb-5 text-center text-[11px] leading-4 text-slate-400"${_scopeId}>${ssrInterpolate(unref(copy).auth.oauthConsentNote)} `);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: unref(localePath)("/page/terms"),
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
              onSubmit: handleRegister
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_UFormField, {
                    label: unref(copy).auth.nickname,
                    name: "nickname"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_UInput, {
                          modelValue: form.nickname,
                          "onUpdate:modelValue": ($event) => form.nickname = $event,
                          autocomplete: "nickname",
                          size: "xl",
                          class: "w-full",
                          maxlength: 40,
                          placeholder: unref(copy).auth.nicknamePlaceholder
                        }, null, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_component_UInput, {
                            modelValue: form.nickname,
                            "onUpdate:modelValue": ($event) => form.nickname = $event,
                            autocomplete: "nickname",
                            size: "xl",
                            class: "w-full",
                            maxlength: 40,
                            placeholder: unref(copy).auth.nicknamePlaceholder
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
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
                    hint: unref(copy).auth.passwordHint,
                    required: ""
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_UInput, {
                          modelValue: form.password,
                          "onUpdate:modelValue": ($event) => form.password = $event,
                          type: showPassword.value ? "text" : "password",
                          autocomplete: "new-password",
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
                            autocomplete: "new-password",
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
                  _push3(ssrRenderComponent(_component_UFormField, {
                    label: unref(copy).auth.confirmPassword,
                    name: "confirmPassword",
                    required: ""
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_UInput, {
                          modelValue: form.confirmPassword,
                          "onUpdate:modelValue": ($event) => form.confirmPassword = $event,
                          type: showConfirmPassword.value ? "text" : "password",
                          autocomplete: "new-password",
                          size: "xl",
                          class: "w-full",
                          placeholder: unref(copy).auth.confirmPassword
                        }, {
                          trailing: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<button type="button" tabindex="-1" class="flex items-center text-slate-400 hover:text-slate-600 focus:outline-none transition-colors"${ssrRenderAttr("aria-label", showConfirmPassword.value ? "Hide password" : "Show password")}${_scopeId4}>`);
                              _push5(ssrRenderComponent(_component_UIcon, {
                                name: showConfirmPassword.value ? "ph:eye-slash-bold" : "ph:eye-bold",
                                class: "h-5 w-5"
                              }, null, _parent5, _scopeId4));
                              _push5(`</button>`);
                            } else {
                              return [
                                createVNode("button", {
                                  type: "button",
                                  tabindex: "-1",
                                  class: "flex items-center text-slate-400 hover:text-slate-600 focus:outline-none transition-colors",
                                  "aria-label": showConfirmPassword.value ? "Hide password" : "Show password",
                                  onClick: ($event) => showConfirmPassword.value = !showConfirmPassword.value
                                }, [
                                  createVNode(_component_UIcon, {
                                    name: showConfirmPassword.value ? "ph:eye-slash-bold" : "ph:eye-bold",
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
                            modelValue: form.confirmPassword,
                            "onUpdate:modelValue": ($event) => form.confirmPassword = $event,
                            type: showConfirmPassword.value ? "text" : "password",
                            autocomplete: "new-password",
                            size: "xl",
                            class: "w-full",
                            placeholder: unref(copy).auth.confirmPassword
                          }, {
                            trailing: withCtx(() => [
                              createVNode("button", {
                                type: "button",
                                tabindex: "-1",
                                class: "flex items-center text-slate-400 hover:text-slate-600 focus:outline-none transition-colors",
                                "aria-label": showConfirmPassword.value ? "Hide password" : "Show password",
                                onClick: ($event) => showConfirmPassword.value = !showConfirmPassword.value
                              }, [
                                createVNode(_component_UIcon, {
                                  name: showConfirmPassword.value ? "ph:eye-slash-bold" : "ph:eye-bold",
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
                  _push3(`<label class="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-3 text-xs leading-5 text-slate-600 cursor-pointer"${_scopeId2}><input${ssrIncludeBooleanAttr(Array.isArray(agreedToPolicies.value) ? ssrLooseContain(agreedToPolicies.value, null) : agreedToPolicies.value) ? " checked" : ""} type="checkbox" required class="mt-0.5 h-4 w-4 shrink-0 rounded accent-blue-600 cursor-pointer"${_scopeId2}><span${_scopeId2}>${ssrInterpolate(unref(copy).auth.agreePrefix)} `);
                  _push3(ssrRenderComponent(_component_NuxtLink, {
                    to: unref(localePath)("/page/terms"),
                    target: "_blank",
                    rel: "noopener noreferrer",
                    class: "font-semibold text-blue-600 hover:underline"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`${ssrInterpolate(unref(copy).auth.terms)}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(unref(copy).auth.terms), 1)
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(` ${ssrInterpolate(unref(copy).auth.and)} `);
                  _push3(ssrRenderComponent(_component_NuxtLink, {
                    to: unref(localePath)("/page/privacy"),
                    target: "_blank",
                    rel: "noopener noreferrer",
                    class: "font-semibold text-blue-600 hover:underline"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`${ssrInterpolate(unref(copy).auth.privacy)}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(unref(copy).auth.privacy), 1)
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`</span></label>`);
                  _push3(ssrRenderComponent(_component_UButton, {
                    type: "submit",
                    size: "xl",
                    block: "",
                    class: "rounded-xl bg-blue-600 hover:bg-blue-700 py-3.5 text-base font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 cursor-pointer",
                    loading: loading.value,
                    disabled: !form.email || !form.password || !form.confirmPassword || !agreedToPolicies.value
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`${ssrInterpolate(unref(copy).auth.register)}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(unref(copy).auth.register), 1)
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_UFormField, {
                      label: unref(copy).auth.nickname,
                      name: "nickname"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_UInput, {
                          modelValue: form.nickname,
                          "onUpdate:modelValue": ($event) => form.nickname = $event,
                          autocomplete: "nickname",
                          size: "xl",
                          class: "w-full",
                          maxlength: 40,
                          placeholder: unref(copy).auth.nicknamePlaceholder
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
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
                      hint: unref(copy).auth.passwordHint,
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_UInput, {
                          modelValue: form.password,
                          "onUpdate:modelValue": ($event) => form.password = $event,
                          type: showPassword.value ? "text" : "password",
                          autocomplete: "new-password",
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
                    }, 8, ["label", "hint"]),
                    createVNode(_component_UFormField, {
                      label: unref(copy).auth.confirmPassword,
                      name: "confirmPassword",
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_UInput, {
                          modelValue: form.confirmPassword,
                          "onUpdate:modelValue": ($event) => form.confirmPassword = $event,
                          type: showConfirmPassword.value ? "text" : "password",
                          autocomplete: "new-password",
                          size: "xl",
                          class: "w-full",
                          placeholder: unref(copy).auth.confirmPassword
                        }, {
                          trailing: withCtx(() => [
                            createVNode("button", {
                              type: "button",
                              tabindex: "-1",
                              class: "flex items-center text-slate-400 hover:text-slate-600 focus:outline-none transition-colors",
                              "aria-label": showConfirmPassword.value ? "Hide password" : "Show password",
                              onClick: ($event) => showConfirmPassword.value = !showConfirmPassword.value
                            }, [
                              createVNode(_component_UIcon, {
                                name: showConfirmPassword.value ? "ph:eye-slash-bold" : "ph:eye-bold",
                                class: "h-5 w-5"
                              }, null, 8, ["name"])
                            ], 8, ["aria-label", "onClick"])
                          ]),
                          _: 1
                        }, 8, ["modelValue", "onUpdate:modelValue", "type", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    errorMessage.value ? (openBlock(), createBlock(_component_UAlert, {
                      key: 0,
                      color: "error",
                      variant: "subtle",
                      icon: "ph:warning-circle-bold",
                      description: errorMessage.value,
                      class: "rounded-xl"
                    }, null, 8, ["description"])) : createCommentVNode("", true),
                    createVNode("label", { class: "flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-3 text-xs leading-5 text-slate-600 cursor-pointer" }, [
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => agreedToPolicies.value = $event,
                        type: "checkbox",
                        required: "",
                        class: "mt-0.5 h-4 w-4 shrink-0 rounded accent-blue-600 cursor-pointer"
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [vModelCheckbox, agreedToPolicies.value]
                      ]),
                      createVNode("span", null, [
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
                      ])
                    ]),
                    createVNode(_component_UButton, {
                      type: "submit",
                      size: "xl",
                      block: "",
                      class: "rounded-xl bg-blue-600 hover:bg-blue-700 py-3.5 text-base font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 cursor-pointer",
                      loading: loading.value,
                      disabled: !form.email || !form.password || !form.confirmPassword || !agreedToPolicies.value
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(copy).auth.register), 1)
                      ]),
                      _: 1
                    }, 8, ["loading", "disabled"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="mt-6 text-center text-sm text-slate-500"${_scopeId}><span${_scopeId}>${ssrInterpolate(unref(copy).auth.haveAccount)}</span>`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: unref(withRedirect)("/auth/login"),
              class: "ml-1.5 font-bold text-blue-600 hover:text-blue-700"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(copy).auth.signIn)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(copy).auth.signIn), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode(_component_ShoparkOAuthButtons, {
                "continue-label": unref(copy).auth.orContinue,
                redirect: redirectTarget.value
              }, null, 8, ["continue-label", "redirect"]),
              createVNode("p", { class: "-mt-2 mb-5 text-center text-[11px] leading-4 text-slate-400" }, [
                createTextVNode(toDisplayString(unref(copy).auth.oauthConsentNote) + " ", 1),
                createVNode(_component_NuxtLink, {
                  to: unref(localePath)("/page/terms"),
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
                  class: "font-semibold text-blue-600 hover:underline"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(copy).auth.privacy), 1)
                  ]),
                  _: 1
                }, 8, ["to"])
              ]),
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
                onSubmit: handleRegister
              }, {
                default: withCtx(() => [
                  createVNode(_component_UFormField, {
                    label: unref(copy).auth.nickname,
                    name: "nickname"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_UInput, {
                        modelValue: form.nickname,
                        "onUpdate:modelValue": ($event) => form.nickname = $event,
                        autocomplete: "nickname",
                        size: "xl",
                        class: "w-full",
                        maxlength: 40,
                        placeholder: unref(copy).auth.nicknamePlaceholder
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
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
                    hint: unref(copy).auth.passwordHint,
                    required: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_UInput, {
                        modelValue: form.password,
                        "onUpdate:modelValue": ($event) => form.password = $event,
                        type: showPassword.value ? "text" : "password",
                        autocomplete: "new-password",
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
                  }, 8, ["label", "hint"]),
                  createVNode(_component_UFormField, {
                    label: unref(copy).auth.confirmPassword,
                    name: "confirmPassword",
                    required: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_UInput, {
                        modelValue: form.confirmPassword,
                        "onUpdate:modelValue": ($event) => form.confirmPassword = $event,
                        type: showConfirmPassword.value ? "text" : "password",
                        autocomplete: "new-password",
                        size: "xl",
                        class: "w-full",
                        placeholder: unref(copy).auth.confirmPassword
                      }, {
                        trailing: withCtx(() => [
                          createVNode("button", {
                            type: "button",
                            tabindex: "-1",
                            class: "flex items-center text-slate-400 hover:text-slate-600 focus:outline-none transition-colors",
                            "aria-label": showConfirmPassword.value ? "Hide password" : "Show password",
                            onClick: ($event) => showConfirmPassword.value = !showConfirmPassword.value
                          }, [
                            createVNode(_component_UIcon, {
                              name: showConfirmPassword.value ? "ph:eye-slash-bold" : "ph:eye-bold",
                              class: "h-5 w-5"
                            }, null, 8, ["name"])
                          ], 8, ["aria-label", "onClick"])
                        ]),
                        _: 1
                      }, 8, ["modelValue", "onUpdate:modelValue", "type", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  errorMessage.value ? (openBlock(), createBlock(_component_UAlert, {
                    key: 0,
                    color: "error",
                    variant: "subtle",
                    icon: "ph:warning-circle-bold",
                    description: errorMessage.value,
                    class: "rounded-xl"
                  }, null, 8, ["description"])) : createCommentVNode("", true),
                  createVNode("label", { class: "flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-3 text-xs leading-5 text-slate-600 cursor-pointer" }, [
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => agreedToPolicies.value = $event,
                      type: "checkbox",
                      required: "",
                      class: "mt-0.5 h-4 w-4 shrink-0 rounded accent-blue-600 cursor-pointer"
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelCheckbox, agreedToPolicies.value]
                    ]),
                    createVNode("span", null, [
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
                    ])
                  ]),
                  createVNode(_component_UButton, {
                    type: "submit",
                    size: "xl",
                    block: "",
                    class: "rounded-xl bg-blue-600 hover:bg-blue-700 py-3.5 text-base font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 cursor-pointer",
                    loading: loading.value,
                    disabled: !form.email || !form.password || !form.confirmPassword || !agreedToPolicies.value
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(copy).auth.register), 1)
                    ]),
                    _: 1
                  }, 8, ["loading", "disabled"])
                ]),
                _: 1
              }, 8, ["state"]),
              createVNode("div", { class: "mt-6 text-center text-sm text-slate-500" }, [
                createVNode("span", null, toDisplayString(unref(copy).auth.haveAccount), 1),
                createVNode(_component_NuxtLink, {
                  to: unref(withRedirect)("/auth/login"),
                  class: "ml-1.5 font-bold text-blue-600 hover:text-blue-700"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(copy).auth.signIn), 1)
                  ]),
                  _: 1
                }, 8, ["to"])
              ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/shopark/pages/auth/register.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=register-D9TuBsiS.mjs.map
