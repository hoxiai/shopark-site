import { hu as defaultShoparkCases, eE as useRuntimeConfig } from '../nitro/nitro.mjs';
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

const INTERNAL_SLUGS = /* @__PURE__ */ new Set(["test", "demo-test", "diaoyu"]);
const isPublicMarketplaceItem = (item) => {
  if (!item) return false;
  const slug = String(item.slug || "").trim().toLowerCase();
  const uniqueName = String(item.uniqueName || "").trim().toLowerCase();
  if (!slug && !uniqueName) return false;
  return !INTERNAL_SLUGS.has(slug) && !INTERNAL_SLUGS.has(uniqueName);
};

const getSitemapEntries = async (source) => {
  if (source === "shopark-cases") {
    return defaultShoparkCases.filter((item) => item.status === 1).map((item) => {
      var _a;
      return {
        path: `/cases/${item.id}`,
        lastmod: item.updatedAt || item.createdAt,
        title: item.title,
        section: "Customer Case Studies",
        description: item.summary || item.subtitle || item.title,
        markdown: [
          `- Client: ${item.clientName}`,
          `- Category: ${item.categoryLabel || item.category}`,
          ...item.industry ? [`- Industry: ${item.industry}`] : [],
          `- Primary Outcome: ${item.metricValue} (${item.metricLabel})`,
          ...item.secondaryMetricValue && item.secondaryMetricLabel ? [`- Secondary Outcome: ${item.secondaryMetricValue} (${item.secondaryMetricLabel})`] : [],
          ...item.deliveryPeriod ? [`- Delivery Period: ${item.deliveryPeriod}`] : [],
          ...((_a = item.tags) == null ? void 0 : _a.length) ? [`- Tags: ${item.tags.join(", ")}`] : [],
          ...item.content ? ["", item.content] : []
        ].join("\n")
      };
    });
  }
  if (source !== "shopark-apps" && source !== "shopark-themes") return [];
  const apps = source === "shopark-apps";
  const section = apps ? "Shopark Apps" : "Shopark Themes";
  const collection = apps ? "apps" : "themes";
  const config = useRuntimeConfig().public;
  const host = config.apayLocaleDomains[config.apayDefaultLocale] || Object.keys(config.apayDomainLocales)[0];
  const entries = [];
  const pageSize = 100;
  for (let page = 1; ; page++) {
    let result;
    try {
      result = await $fetch(`/api/public/plugins/${collection}/list`, {
        query: { page, pageSize },
        headers: host ? { host } : void 0
      });
    } catch (error) {
      if (error instanceof Error && "statusCode" in error && error.statusCode === 404) return [];
      throw error;
    }
    for (const item of result.data) {
      if (!item.slug || !isPublicMarketplaceItem(item)) continue;
      entries.push({
        path: `/${collection}/${encodeURIComponent(item.slug)}`,
        lastmod: item.updatedAt || item.createdAt || void 0,
        title: item.name,
        section,
        description: item.subtitle || item.name,
        markdown: [
          item.subtitle,
          item.category && `- Category: ${item.category}`,
          item.version && `- Version: ${item.version}`
        ].filter(Boolean).join("\n")
      });
    }
    if (!result.data.length || page * pageSize >= result.total) return entries;
  }
};

export { getSitemapEntries };
//# sourceMappingURL=seo.mjs.map
