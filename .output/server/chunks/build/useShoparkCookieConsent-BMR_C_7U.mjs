import { computed, ref } from 'vue';

const CONSENT_STORAGE_KEY = "shopark_cookie_consent_v1";
const CONSENT_VERSION = "2026-11-30";
const CONSENT_MODE_BOOTSTRAP_SCRIPT = `(function(){try{var s=localStorage.getItem('${CONSENT_STORAGE_KEY}');var p=s?JSON.parse(s):null;var ok=p&&p.version==='${CONSENT_VERSION}';var a=ok&&p.analytics===true;var m=ok&&p.marketing===true;window.__SHOPARK_COOKIE_CONSENT__={essential:true,analytics:a,marketing:m,decided:!!ok};window.dataLayer=window.dataLayer||[];function g(){window.dataLayer.push(arguments);}g('consent','default',{analytics_storage:a?'granted':'denied',ad_storage:m?'granted':'denied',ad_user_data:m?'granted':'denied',ad_personalization:m?'granted':'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});}catch(e){}})();`;
const consentState = ref(null);
const preferencesOpen = ref(false);
const hydrated = ref(false);
function hydrateOnce() {
  if (hydrated.value || true) return;
}
function persist(analytics, marketing) {
  const next = {
    version: CONSENT_VERSION,
    essential: true,
    analytics,
    marketing,
    decidedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  consentState.value = next;
  preferencesOpen.value = false;
}
function useShoparkCookieConsent() {
  const bannerVisible = computed(() => hydrated.value && consentState.value === null);
  const analyticsAllowed = computed(() => {
    var _a;
    return Boolean((_a = consentState.value) == null ? void 0 : _a.analytics);
  });
  const marketingAllowed = computed(() => {
    var _a;
    return Boolean((_a = consentState.value) == null ? void 0 : _a.marketing);
  });
  return {
    consentState,
    bannerVisible,
    preferencesOpen,
    analyticsAllowed,
    marketingAllowed,
    hydrate: hydrateOnce,
    acceptAll: () => persist(true, true),
    rejectOptional: () => persist(false, false),
    saveCustom: (opts) => persist(opts.analytics, opts.marketing),
    openPreferences: () => {
      hydrateOnce();
      preferencesOpen.value = true;
    },
    closePreferences: () => {
      preferencesOpen.value = false;
    }
  };
}

export { CONSENT_MODE_BOOTSTRAP_SCRIPT as C, useShoparkCookieConsent as u };
//# sourceMappingURL=useShoparkCookieConsent-BMR_C_7U.mjs.map
