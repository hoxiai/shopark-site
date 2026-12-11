import { computed } from 'vue';
import { bB as useCustomerAuth, v as useLocaleRouter } from './server.mjs';

const useShoparkAuthLinks = () => {
  const { loggedIn } = useCustomerAuth();
  const { localePath } = useLocaleRouter();
  const withRedirect = (path, redirect) => `${localePath(path)}?redirect=${encodeURIComponent(localePath(redirect))}`;
  const signInUrl = computed(() => localePath("/auth/login"));
  const consoleUrl = computed(() => localePath("/user/dashboard"));
  const signUpUrl = computed(() => loggedIn.value ? localePath("/user/stores") : withRedirect("/auth/register", "/user/stores"));
  return { loggedIn, signInUrl, signUpUrl, consoleUrl };
};

export { useShoparkAuthLinks as u };
//# sourceMappingURL=useShoparkAuthLinks-Bq7KCNHb.mjs.map
