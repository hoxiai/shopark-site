const STORE_ID_PROP = {
  type: "integer",
  description: "\u76EE\u6807 ShopArk \u5E97\u94FA ID\uFF08\u53EF\u9009\uFF1B\u82E5\u8D26\u53F7\u4EC5 1 \u5BB6\u5E97\u94FA\u6216\u8BF7\u6C42\u5934\u5DF2\u643A\u5E26 X-Hoxi-Store-Id \u5219\u81EA\u52A8\u9009\u4E2D\uFF09"
};
const SHOPARK_PLATFORM_MCP_TOOLS = [
  {
    name: "shopark_account_stores_list",
    title: "List Account Stores",
    description: "\u5217\u51FA\u5F53\u524D APay / ShopArk \u8D26\u53F7\u540D\u4E0B\u7684\u5168\u90E8\u72EC\u7ACB\u7AD9\u5E97\u94FA\u3001\u57DF\u540D\u3001\u5957\u9910/\u8BD5\u7528\u72B6\u6001\u4E0E\u5269\u4F59\u5F00\u5E97\u914D\u989D\u3002",
    requiredScope: "mcp:tools",
    inputSchema: {
      type: "object",
      properties: {
        page: { type: "integer", description: "\u9875\u7801\uFF08\u9ED8\u8BA4 1\uFF09" },
        limit: { type: "integer", description: "\u6BCF\u9875\u6761\u6570\uFF081-50\uFF0C\u9ED8\u8BA4 20\uFF09" },
        keyword: { type: "string", description: "\u6309\u5E97\u540D\u6216\u57DF\u540D\u7B5B\u9009" }
      }
    }
  },
  {
    name: "shopark_store_categories_list",
    title: "List Store Industry Categories",
    description: "\u83B7\u53D6 ShopArk \u5F00\u5E97\u652F\u6301\u7684\u884C\u4E1A\u7C7B\u76EE\u5217\u8868\uFF0C\u7528\u4E8E\u5FEB\u901F\u5F00\u5E97\u8868\u5355\u6216\u5EFA\u5E97\u7B80\u62A5\u9009\u62E9 categoryId\u3002",
    requiredScope: "mcp:tools",
    inputSchema: {
      type: "object",
      properties: {
        language: { type: "string", description: "\u8FD4\u56DE\u8BED\u8A00\uFF08zh / en / zh-HK / ru\uFF09" }
      }
    }
  },
  {
    name: "shopark_store_create",
    title: "Create New ShopArk Store",
    description: "\u4E3A\u5F53\u524D\u8D26\u53F7\u5F00\u901A\u4E00\u5BB6\u65B0\u7684 ShopArk \u72EC\u7ACB\u7AD9\uFF08\u81EA\u52A8\u7EE7\u627F\u5957\u9910\u5E2D\u4F4D\u6216 14 \u5929\u514D\u8D39\u8BD5\u7528\uFF0C\u8FD4\u56DE storeId \u4E0E\u540E\u53F0\u514D\u767B\u5730\u5740\uFF09\u3002",
    requiredScope: "mcp:tools",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", description: "\u5E97\u94FA\u540D\u79F0\uFF082-64 \u5B57\u7B26\uFF09" },
        categoryId: { type: "integer", description: "\u884C\u4E1A\u7C7B\u76EE ID\uFF08\u53EF\u9009\uFF0C\u9ED8\u8BA4 1\uFF09" },
        currency: { type: "string", description: "\u9ED8\u8BA4\u7ED3\u7B97\u5E01\u79CD\uFF0C\u5982 USD / EUR / GBP / CNY" },
        language: { type: "string", description: "\u9ED8\u8BA4\u524D\u53F0\u8BED\u8A00\uFF0C\u5982 en / zh / de / fr / ja" },
        timezone: { type: "string", description: "IANA \u65F6\u533A\uFF0C\u5982 US/Eastern / Asia/Shanghai" },
        domainPrefix: { type: "string", description: "\u53EF\u9009\u5B50\u57DF\u540D\u524D\u7F00\uFF08\u751F\u6210 <prefix>.myshopark.com\uFF09" },
        subscriptionId: { type: "string", description: "\u53EF\u9009\u6307\u5B9A\u7ED1\u5B9A\u7684\u7A7A\u95F2 APay \u8BA2\u9605\u5E2D\u4F4D ID" },
        requestId: { type: "string", description: "\u53EF\u9009\u5E42\u7B49\u8BF7\u6C42 ID" }
      },
      required: ["name"]
    }
  },
  {
    name: "shopark_launch_intake",
    title: "AI Quick Launch Intake",
    description: "\u628A\u5546\u5BB6\u7684\u81EA\u7136\u8BED\u8A00\u5F00\u5E97\u60F3\u6CD5\uFF08\u5982\u4E3B\u8425\u54C1\u7C7B\u3001\u76EE\u6807\u5E02\u573A\u3001B2C/B2B \u6A21\u5F0F\u3001\u98CE\u683C\u504F\u597D\uFF09\u6574\u7406\u4E3A\u7ED3\u6784\u5316\u5EFA\u5E97\u7B80\u62A5 brief\uFF0C\u7528\u4E8E\u4E00\u952E\u5F00\u5E97\u3002",
    requiredScope: "mcp:tools",
    inputSchema: {
      type: "object",
      properties: {
        prompt: { type: "string", description: "\u4E00\u53E5\u8BDD\u63CF\u8FF0\u60F3\u5F00\u7684\u5E97\uFF08\u5982\u201C\u5356\u624B\u5DE5\u6237\u5916\u9732\u8425\u88C5\u5907\uFF0C\u9762\u5411\u5317\u7F8E\uFF0C\u6781\u7B80\u98CE\u683C\u201D\uFF09" },
        messages: {
          type: "array",
          description: '\u53EF\u9009\u591A\u8F6E\u5BF9\u8BDD\u6D88\u606F\u6570\u7EC4 [{role: "user"|"assistant", text: "..."}]',
          items: { type: "object", properties: { role: { type: "string" }, text: { type: "string" } } }
        },
        language: { type: "string", description: "\u56DE\u590D\u8BED\u8A00\uFF08zh / en / zh-HK / ru\uFF0C\u9ED8\u8BA4 zh\uFF09" }
      }
    }
  },
  {
    name: "shopark_launch_start",
    title: "Start AI Store Launch",
    description: '\u542F\u52A8 AI \u6574\u5E97\u642D\u5EFA\uFF1Amode="create" \u65F6\u5148\u81EA\u52A8\u521B\u5EFA\u65B0\u5E97\u94FA\u5E76\u89E6\u53D1 AI \u6574\u5E97\u642D\u5EFA\uFF1Bmode="existing" \u65F6\u9488\u5BF9\u5DF2\u6709 storeId \u53D1\u8D77\u642D\u5EFA\u4F1A\u8BDD\uFF1B\u8FD4\u56DE sessionId\u3001\u540E\u53F0\u76F4\u8FBE\u5730\u5740\u4E0E /ai-decor?launch=<id>\u3002',
    requiredScope: "mcp:tools",
    inputSchema: {
      type: "object",
      properties: {
        mode: { type: "string", enum: ["create", "existing"], description: "create=\u65B0\u5EFA\u5E76\u6574\u5E97\u642D\u5EFA\uFF0Cexisting=\u57FA\u4E8E\u5DF2\u6709\u5E97\u94FA\u642D\u5EFA" },
        storeId: { type: "integer", description: 'mode="existing" \u65F6\u5FC5\u586B\u7684\u76EE\u6807\u5E97\u94FA ID' },
        store: {
          type: "object",
          description: 'mode="create" \u65F6\u7684\u5E97\u94FA\u57FA\u7840\u4FE1\u606F {name, categoryId?, currency?, language?, timezone?, domainPrefix?}'
        },
        brief: {
          type: "object",
          description: "\u5EFA\u5E97\u7B80\u62A5 {storeName, categoryId, businessMode, offering, targetMarket, targetCustomer, tone, archetype, language, currency, timezone, conversationSummary}"
        },
        scope: {
          type: "object",
          description: 'mode="existing" \u65F6\u7684\u8986\u76D6\u8303\u56F4 {storeSetup?: boolean, policies?: boolean}'
        },
        requestId: { type: "string", description: "\u53EF\u9009\u5E42\u7B49\u8BF7\u6C42 ID" }
      },
      required: ["mode", "brief"]
    }
  },
  {
    name: "shopark_launch_status",
    title: "Get AI Launch Progress",
    description: "\u67E5\u8BE2 AI \u6574\u5E97\u642D\u5EFA\u4F1A\u8BDD\u8FDB\u5EA6\uFF08plan / index / product_all / product / page.about\uFF09\uFF0C\u5E76\u5728\u65B0\u5E97\u4E0A\u6E38\u751F\u6210\u5931\u8D25\u65F6\u81EA\u52A8\u89E6\u53D1\u81EA\u6108\u521D\u59CB\u5316\u3002",
    requiredScope: "mcp:tools",
    inputSchema: {
      type: "object",
      properties: {
        storeId: { type: "integer", description: "\u5E97\u94FA ID\uFF08\u4E0E targetStoreId \u4E8C\u9009\u4E00\uFF09" },
        targetStoreId: { type: "integer", description: "\u76EE\u6807\u65B0\u5EFA\u5E97\u94FA ID\uFF08iframe \u8F6E\u8BE2\u65B0\u5E97\u8FDB\u5EA6\u65F6\u4F18\u5148\u4F7F\u7528\u6B64\u5B57\u6BB5\u907F\u514D\u4E0E\u5BBF\u4E3B\u5F53\u524D\u5E97\u51B2\u7A81\uFF09" },
        sessionId: { type: "string", description: "32 \u4F4D\u5341\u516D\u8FDB\u5236\u5EFA\u5E97\u4F1A\u8BDD ID" },
        brief: { type: "object", description: "\u53EF\u9009\u5EFA\u5E97\u7B80\u62A5\uFF0C\u7528\u4E8E\u81EA\u6108\u515C\u5E95\u521D\u59CB\u5316" }
      },
      required: ["sessionId"]
    }
  },
  {
    name: "shopark_store_admin_url",
    title: "Sign Store Admin SSO URL",
    description: "\u4E3A\u5F53\u524D\u8D26\u53F7\u81EA\u6709\u5E97\u94FA\u73B0\u7B7E\u4E00\u6B21\u6027\u514D\u767B\u540E\u53F0\u5730\u5740\uFF08\u53EF\u6307\u5B9A redirect \u8DF3\u8F6C\u81F3 /ai-decor\u3001/product\u3001/order/index\u3001/design/theme \u7B49\u540E\u53F0\u9875\u9762\uFF09\u3002",
    requiredScope: "mcp:tools",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        targetStoreId: { type: "integer", description: "\u53EF\u9009\u76EE\u6807\u5E97\u94FA ID\uFF08\u65B0\u5EFA\u5E97\u94FA\u6253\u5F00\u540E\u53F0\u65F6\u53EF\u4F7F\u7528\u6B64\u5B57\u6BB5\uFF09" },
        redirect: { type: "string", description: "\u53EF\u9009\u540E\u53F0\u76F8\u5BF9\u8DEF\u5F84\uFF08\u5982 /ai-decor\u3001/product\u3001/order/index\u3001/design/theme\uFF09" }
      }
    }
  },
  {
    name: "shopark_legacy_bind_challenge",
    title: "Send Legacy ShopArk Bind Code",
    description: "\u5411\u5DF2\u6709 myshopark.com \u8001\u5546\u6237\u8D26\u53F7\uFF08\u90AE\u7BB1\u6216\u624B\u673A\u53F7\uFF09\u53D1\u9001\u7ED1\u5B9A\u9A8C\u8BC1\u7801\uFF0C\u7528\u4E8E\u628A\u5386\u53F2\u72EC\u7ACB\u7AD9\u7ED1\u5B9A\u5230\u5F53\u524D APay/Hoxi \u8D26\u53F7\u3002",
    requiredScope: "mcp:tools",
    inputSchema: {
      type: "object",
      properties: {
        account: { type: "string", description: "\u8001 ShopArk \u8D26\u53F7\u90AE\u7BB1\u6216\u624B\u673A\u53F7" },
        isdCode: { type: "string", description: "\u624B\u673A\u53F7\u56FD\u9645\u533A\u53F7\uFF08\u90AE\u7BB1\u7559\u7A7A\uFF09" }
      },
      required: ["account"]
    }
  },
  {
    name: "shopark_legacy_bind_verify",
    title: "Verify Legacy ShopArk Bind Code",
    description: "\u6838\u9A8C\u8001\u5546\u6237\u7ED1\u5B9A\u9A8C\u8BC1\u7801\uFF0C\u9884\u89C8\u540D\u4E0B\u53EF\u8FC1\u79FB\u5E97\u94FA\u4E0E\u5957\u9910\u53D8\u52A8\u5E76\u83B7\u53D6\u4E00\u6B21\u6027\u786E\u8BA4\u7968\u636E ticket\u3002",
    requiredScope: "mcp:tools",
    inputSchema: {
      type: "object",
      properties: {
        code: { type: "string", description: "\u6536\u5230\u7684\u7ED1\u5B9A\u9A8C\u8BC1\u7801" }
      },
      required: ["code"]
    }
  },
  {
    name: "shopark_legacy_bind_confirm",
    title: "Confirm Legacy ShopArk Bind",
    description: "\u4F7F\u7528\u6838\u9A8C\u7968\u636E ticket \u6B63\u5F0F\u5B8C\u6210\u8001\u5546\u6237\u8D26\u53F7\u53CA\u540D\u4E0B\u72EC\u7ACB\u7AD9\u7ED1\u5B9A\uFF0C\u5E76\u540C\u6B65\u5957\u9910\u6743\u76CA\u3002",
    requiredScope: "mcp:tools",
    inputSchema: {
      type: "object",
      properties: {
        ticket: { type: "string", description: "shopark_legacy_bind_verify \u8FD4\u56DE\u7684\u4E00\u6B21\u6027\u7968\u636E" },
        acknowledgeDowngrade: { type: "boolean", description: "\u82E5\u5B58\u5728\u5957\u9910\u964D\u7EA7\u63D0\u9192\uFF0C\u9700\u663E\u5F0F\u4F20 true \u786E\u8BA4" }
      },
      required: ["ticket"]
    }
  }
];
const SHOPARK_LIVE_STORE_MCP_TOOLS = [
  // Store profile & launch
  {
    name: "shopark_store_profile_get",
    title: "Get Store Profile",
    description: "\u8BFB\u53D6\u5E97\u94FA\u57FA\u7840\u914D\u7F6E\u3001AI \u54C1\u724C\u80CC\u666F\u3001\u8868\u8FBE\u98CE\u683C\u504F\u597D\u4E0E\u573A\u666F\u5F00\u5173\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP } }
  },
  {
    name: "shopark_launch_status_get",
    title: "Get Store Launch Readiness",
    description: "\u5B9E\u65F6\u76D8\u70B9\u5E97\u94FA\u4E0A\u7EBF\u5C31\u7EEA\u5EA6\uFF08\u57FA\u7840\u8BBE\u7F6E\u30015 \u5927\u5408\u89C4\u653F\u7B56\u9875\u3001\u5546\u54C1\u6570\u91CF\u3001\u5BFC\u822A\u83DC\u5355\u3001\u4E3B\u9898\u53D1\u5E03\u72B6\u6001\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP } }
  },
  {
    name: "shopark_store_setup_save",
    title: "Save Store Setup",
    description: "\u4FDD\u5B58\u5E97\u94FA\u57FA\u7840\u4FE1\u606F\uFF08\u5E97\u540D\u3001\u8054\u7CFB\u90AE\u7BB1/\u7535\u8BDD/\u5730\u5740\u3001\u5E01\u79CD\u3001\u65F6\u533A\u3001\u7ECF\u8425\u6A21\u5F0F retail/inquiry/wholesale/showcase\uFF09\u4E0E AI \u54C1\u724C\u6863\u6848\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        name: { type: "string" },
        companyName: { type: "string" },
        companyEmail: { type: "string" },
        companyPhone: { type: "string" },
        companyAddress: { type: "string" },
        currency: { type: "string" },
        timezone: { type: "string" },
        businessMode: { type: "string" },
        brandIntro: { type: "string" },
        targetMarket: { type: "string" },
        targetCustomer: { type: "string" },
        tone: { type: "string" }
      }
    }
  },
  {
    name: "shopark_policies_setup",
    title: "Setup Compliance Policies",
    description: "\u5E42\u7B49\u751F\u6210\u5E76\u7ED1\u5B9A\u5408\u89C4\u653F\u7B56\u9875\uFF08\u9690\u79C1\u3001\u6761\u6B3E\u3001\u8054\u7CFB\u6211\u4EEC\u3001\u914D\u9001\u3001\u9000\u6B3E\uFF09\u4E0E\u9ED8\u8BA4\u5BFC\u822A\u83DC\u5355\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        policies: { type: "array", items: { type: "string" } }
      }
    }
  },
  {
    name: "shopark_locale_domain_get",
    title: "Get Locales & Domains",
    description: "\u67E5\u8BE2\u5E97\u94FA\u5168\u5C40 SEO\u3001\u542F\u7528\u7684\u591A\u8BED\u8A00/\u591A\u5E01\u79CD\u4E0E\u5DF2\u7ED1\u5B9A\u57DF\u540D\u72B6\u6001\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP } }
  },
  {
    name: "shopark_site_seo_save",
    title: "Save Site SEO & Locales",
    description: "\u66F4\u65B0\u5168\u7AD9 SEO \u5143\u6570\u636E\uFF08title/keywords/description\uFF09\u3001Logo/Favicon/OG \u56FE\u53CA\u591A\u8BED\u8A00\u591A\u5E01\u79CD\u5F00\u5173\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        title: { type: "string" },
        keywords: { type: "string" },
        description: { type: "string" },
        logo: { type: "string" },
        faviconIco: { type: "string" },
        ogImage: { type: "string" },
        defaultLang: { type: "string" },
        enableLangs: { type: "boolean" },
        siteLangs: { type: "array", items: { type: "string" } },
        enableCurrencies: { type: "boolean" },
        siteCurrencies: { type: "array", items: { type: "string" } }
      }
    }
  },
  // Theme, decor & apps
  {
    name: "shopark_theme_list",
    title: "List Store Themes",
    description: "\u67E5\u8BE2\u5F53\u524D\u5E97\u94FA\u5DF2\u5B89\u88C5\u4E0E\u53EF\u7528\u4E3B\u9898\u5217\u8868\u53CA\u5F53\u524D\u6FC0\u6D3B\u4E3B\u9898\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        includeAvailable: { type: "boolean" },
        keyword: { type: "string" }
      }
    }
  },
  {
    name: "shopark_theme_apply",
    title: "Apply Store Theme",
    description: "\u5207\u6362/\u6FC0\u6D3B\u5E97\u94FA\u524D\u53F0\u4E3B\u9898\uFF08\u652F\u6301 dryRun \u9884\u6F14\uFF0C\u771F\u5B9E\u5207\u6362\u53D7 publish \u6743\u9650\u7EA6\u675F\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "publish",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        uniqueName: { type: "string" },
        dryRun: { type: "boolean" }
      },
      required: ["uniqueName"]
    }
  },
  {
    name: "shopark_decor_setup_initialize",
    title: "Initialize Theme Decor Pages",
    description: "\u76D8\u70B9\uFF08dryRun=true \u9ED8\u8BA4\uFF09\u6216\u539F\u5B50\u521D\u59CB\u5316\u4E3B\u9898\u7F3A\u5931\u88C5\u4FEE\u9875\u4E0E\u9ED8\u8BA4\u83DC\u5355\uFF0C\u4E0D\u8986\u76D6\u5546\u5BB6\u5DF2\u6709\u5185\u5BB9\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        theme: { type: "string" },
        dryRun: { type: "boolean" },
        onlyThemePages: { type: "boolean" }
      }
    }
  },
  {
    name: "shopark_decor_page_get",
    title: "Get Decor Page Structure",
    description: "\u8BFB\u53D6\u5E97\u94FA\u524D\u53F0\u88C5\u4FEE\u6A21\u677F\u7ED3\u6784\uFF08index / header / footer / product / collection / settings\uFF09\u4E0E\u5F53\u524D\u8282\u70B9\u6811\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        theme: { type: "string" },
        template: { type: "string" },
        path: { type: "string" }
      }
    }
  },
  {
    name: "shopark_decor_node_patch",
    title: "Patch Decor Nodes",
    description: "\u5B9A\u70B9\u4FEE\u6539\u524D\u53F0\u6A21\u677F\u533A\u5757\u3001\u6587\u6848\u3001\u63D2\u5220\u79FB\u533A\u5757\u6216\u4FEE\u6539\u4E3B\u9898\u914D\u8272/\u5B57\u4F53 token\uFF0C\u9ED8\u8BA4\u5199\u5165\u8349\u7A3F\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        theme: { type: "string" },
        template: { type: "string" },
        path: { type: "string" },
        baseRevision: { type: "integer" },
        publish: { type: "boolean" },
        operations: { type: "array", items: { type: "object" } }
      },
      required: ["operations"]
    }
  },
  {
    name: "shopark_decor_publish",
    title: "Publish Decor Drafts",
    description: "\u5C06\u88C5\u4FEE\u8349\u7A3F\u539F\u5B50\u53D1\u5E03\u5230\u7EBF\u4E0A\u5E76\u5237\u65B0\u524D\u53F0\u7F13\u5B58\uFF08\u9AD8\u5371\u53D1\u5E03\u52A8\u4F5C\uFF0C\u9700\u7ECF\u786E\u8BA4\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "publish",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        theme: { type: "string" },
        templates: { type: "array", items: { type: "string" } },
        documents: { type: "array", items: { type: "object" } }
      }
    }
  },
  {
    name: "shopark_app_list",
    title: "List Installed Plugins",
    description: "\u5217\u51FA\u5F53\u524D\u5E97\u94FA\u5DF2\u5B89\u88C5\u7684\u63D2\u4EF6\u4E0E\u5E94\u7528\uFF08\u4EC5\u5143\u6570\u636E\u4E0E\u72B6\u6001\uFF0C\u7EDD\u4E0D\u66B4\u9732\u5BC6\u94A5\u914D\u7F6E\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        mainType: { type: "string" },
        keyword: { type: "string" },
        status: { type: "integer" },
        limit: { type: "integer" }
      }
    }
  },
  {
    name: "shopark_app_install",
    title: "Install Store Plugin",
    description: "\u5728 SaaS \u5E97\u94FA\u4E2D\u5B89\u88C5\u767D\u540D\u5355\u5185\u7684 ShopArk \u63D2\u4EF6\uFF0C\u6216\u5728\u81EA\u6258\u7BA1\u6A21\u5F0F\u4E0B\u8FD4\u56DE\u63D2\u4EF6\u5E02\u573A\u5B89\u88C5\u6307\u5F15\u3002",
    requiredScope: "mcp:tools",
    storeScope: "publish",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        uniqueName: { type: "string" }
      },
      required: ["uniqueName"]
    }
  },
  // Products, media, categories, collections, pages, menus, articles, translations
  {
    name: "shopark_product_search",
    title: "Search Store Products",
    description: "\u6309\u5173\u952E\u8BCD\u6216\u72B6\u6001\uFF0810=\u8349\u7A3F/\u4E0B\u67B6\uFF0C20=\u5DF2\u4E0A\u67B6\uFF09\u68C0\u7D22\u5E97\u94FA\u771F\u5B9E\u5546\u54C1\u5217\u8868\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        keyword: { type: "string" },
        status: { type: "integer" },
        limit: { type: "integer" }
      }
    }
  },
  {
    name: "shopark_product_save_draft",
    title: "Save Product Draft",
    description: "\u521B\u5EFA\u6216\u66F4\u65B0\u5546\u54C1\u8349\u7A3F\uFF08status=10\uFF0C\u652F\u6301 imageUrls\u3001\u591A SKU variants\u3001\u4EF7\u683C\u5E93\u5B58\u4E0E SEO \u5143\u6570\u636E\uFF1B\u7EDD\u4E0D\u76F4\u63A5\u4E0A\u67B6\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        id: { type: "integer" },
        name: { type: "string" },
        slug: { type: "string" },
        subtitle: { type: "string" },
        categoryId: { type: "integer" },
        attachId: { type: "integer" },
        imageUrls: { type: "array", items: { type: "string" } },
        optionNames: { type: "array", items: { type: "string" } },
        variants: { type: "array", items: { type: "object" } },
        price: { type: "number" },
        linePrice: { type: "number" },
        stock: { type: "integer" },
        skuNo: { type: "string" },
        title: { type: "string" },
        keywords: { type: "string" },
        description: { type: "string" },
        features: { type: "string" },
        content: { type: "string" },
        unit: { type: "string" }
      }
    }
  },
  {
    name: "shopark_media_list",
    title: "List Media Assets",
    description: "\u67E5\u8BE2\u5E97\u94FA\u7D20\u6750\u5E93\uFF08Attach\uFF09\u4E2D\u5DF2\u4E0A\u4F20\u7684\u56FE\u7247\u4E0E\u6587\u4EF6\uFF0C\u8FD4\u56DE attachId \u4E0E\u9884\u89C8\u94FE\u63A5\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        keyword: { type: "string" },
        categoryId: { type: "integer" },
        fileType: { type: "integer" },
        limit: { type: "integer" }
      }
    }
  },
  {
    name: "shopark_media_upload",
    title: "Upload Media Asset",
    description: "\u4E0A\u4F20\u56FE\u7247\u5230\u5E97\u94FA\u7D20\u6750\u5E93\uFF08\u652F\u6301\u516C\u5F00 HTTPS imageUrl \u6216 <=4MiB \u7684 base64 PNG/JPEG/WebP/GIF\uFF09\uFF0C\u8FD4\u56DE attachId \u4E0E\u9884\u89C8 URL\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        imageUrl: { type: "string" },
        base64: { type: "string" },
        fileName: { type: "string" },
        fileAlt: { type: "string" },
        categoryId: { type: "integer" }
      }
    }
  },
  {
    name: "shopark_category_list",
    title: "List Categories",
    description: "\u5217\u51FA\u5E97\u94FA\u5546\u54C1\u5206\u7C7B\uFF08dictId=1\uFF09\u6216\u535A\u5BA2\u5206\u7C7B\uFF08dictId=2\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        dictId: { type: "integer" },
        status: { type: "integer" },
        keyword: { type: "string" },
        limit: { type: "integer" }
      }
    }
  },
  {
    name: "shopark_category_save_draft",
    title: "Save Category Draft",
    description: "\u521B\u5EFA\u6216\u66F4\u65B0\u5546\u54C1/\u535A\u5BA2\u5206\u7C7B\u8349\u7A3F\uFF08status=10\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        id: { type: "integer" },
        dictId: { type: "integer" },
        parentId: { type: "integer" },
        name: { type: "string" },
        slug: { type: "string" },
        subtitle: { type: "string" },
        title: { type: "string" },
        keywords: { type: "string" },
        description: { type: "string" }
      }
    }
  },
  {
    name: "shopark_collection_list",
    title: "List Collections",
    description: "\u5217\u51FA\u5E97\u94FA\u5546\u54C1\u96C6\u5408/\u4E13\u8F91\u5217\u8868\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        keyword: { type: "string" },
        status: { type: "integer" },
        limit: { type: "integer" }
      }
    }
  },
  {
    name: "shopark_collection_save_draft",
    title: "Save Collection Draft",
    description: "\u521B\u5EFA\u6216\u66F4\u65B0\u5546\u54C1\u96C6\u5408\u8349\u7A3F\uFF08status=10\uFF09\u5E76\u7ED1\u5B9A\u5546\u54C1\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        id: { type: "integer" },
        name: { type: "string" },
        slug: { type: "string" },
        subtitle: { type: "string" },
        title: { type: "string" },
        keywords: { type: "string" },
        description: { type: "string" },
        attachId: { type: "integer" },
        imageUrl: { type: "string" },
        appendProducts: { type: "boolean" },
        productIds: { type: "array", items: { type: "integer" } }
      }
    }
  },
  {
    name: "shopark_tag_list",
    title: "List Tags",
    description: "\u5217\u51FA\u5E97\u94FA\u5546\u54C1\u4E0E\u6587\u7AE0\u6807\u7B7E\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, keyword: { type: "string" }, status: { type: "integer" }, limit: { type: "integer" } }
    }
  },
  {
    name: "shopark_tag_save_draft",
    title: "Save Tag Draft",
    description: "\u521B\u5EFA\u6216\u66F4\u65B0\u6807\u7B7E\u8349\u7A3F\uFF08status=10\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        id: { type: "integer" },
        name: { type: "string" },
        slug: { type: "string" },
        title: { type: "string" },
        keywords: { type: "string" },
        description: { type: "string" },
        productIds: { type: "array", items: { type: "integer" } },
        articleIds: { type: "array", items: { type: "integer" } }
      }
    }
  },
  {
    name: "shopark_page_list",
    title: "List CMS Pages",
    description: "\u5217\u51FA\u5E97\u94FA\u81EA\u5B9A\u4E49\u9875\u9762\uFF08About\u3001FAQ\u3001\u653F\u7B56\u9875\u7B49\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, keyword: { type: "string" }, status: { type: "integer" }, limit: { type: "integer" } }
    }
  },
  {
    name: "shopark_page_save_draft",
    title: "Save CMS Page Draft",
    description: "\u521B\u5EFA\u6216\u66F4\u65B0\u81EA\u5B9A\u4E49\u9875\u9762\u8349\u7A3F\uFF08status=10\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        id: { type: "integer" },
        name: { type: "string" },
        slug: { type: "string" },
        subtitle: { type: "string" },
        title: { type: "string" },
        keywords: { type: "string" },
        description: { type: "string" },
        content: { type: "string" },
        template: { type: "string" }
      }
    }
  },
  {
    name: "shopark_menu_get",
    title: "Get Storefront Menus",
    description: "\u67E5\u8BE2\u4E3B\u5BFC\u822A\uFF08main-menu\uFF09\u4E0E\u9875\u811A\u5BFC\u822A\uFF08footer\uFF09\u83DC\u5355\u7ED3\u6784\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP, handle: { type: "string" } } }
  },
  {
    name: "shopark_menu_save",
    title: "Save Storefront Menu",
    description: "\u66F4\u65B0\u5E97\u94FA\u4E3B\u5BFC\u822A\u6216\u9875\u811A\u5BFC\u822A\u94FE\u63A5\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        handle: { type: "string" },
        replace: { type: "boolean" },
        items: { type: "array", items: { type: "object" } }
      },
      required: ["items"]
    }
  },
  {
    name: "shopark_article_list",
    title: "List Blog Articles",
    description: "\u5217\u51FA\u6216\u641C\u7D22\u5E97\u94FA\u535A\u5BA2\u6587\u7AE0\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, keyword: { type: "string" }, status: { type: "integer" }, limit: { type: "integer" } }
    }
  },
  {
    name: "shopark_article_save_draft",
    title: "Save Blog Article Draft",
    description: "\u521B\u5EFA\u6216\u66F4\u65B0\u535A\u5BA2\u6587\u7AE0\u8349\u7A3F\uFF08status=10\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        id: { type: "integer" },
        title: { type: "string" },
        slug: { type: "string" },
        author: { type: "string" },
        attachId: { type: "integer" },
        keywords: { type: "string" },
        description: { type: "string" },
        content: { type: "string" }
      },
      required: ["title"]
    }
  },
  {
    name: "shopark_translation_propose",
    title: "Propose Multilingual Translation",
    description: "\u63D0\u4EA4\u5546\u54C1/\u6587\u7AE0/\u5206\u7C7B/\u96C6\u5408/\u9875\u9762\u7684\u591A\u8BED\u8A00\u8BD1\u6587\u63D0\u6848\u81F3\u4EBA\u5DE5\u5BA1\u6279\u961F\u5217\uFF0C\u4E0D\u8986\u76D6\u7EBF\u4E0A\u7FFB\u8BD1\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        types: { type: "string" },
        pageId: { type: "integer" },
        lang: { type: "string" },
        fields: { type: "object" }
      },
      required: ["types", "pageId", "lang", "fields"]
    }
  },
  // Marketing, shipping, orders, returns, disputes, inventory, inquiries, analytics, health
  {
    name: "shopark_marketing_list",
    title: "List Coupons & Promotions",
    description: "\u5217\u51FA\u5E97\u94FA\u4F18\u60E0\u5238\u4E0E\u6EE1\u51CF\u4FC3\u9500\u6D3B\u52A8\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, kind: { type: "string" }, status: { type: "integer" }, limit: { type: "integer" } }
    }
  },
  {
    name: "shopark_coupon_save_draft",
    title: "Save Coupon Draft",
    description: "\u521B\u5EFA\u6216\u66F4\u65B0\u672A\u5F00\u59CB/\u8349\u7A3F\u6001\u4F18\u60E0\u5238\u6D3B\u52A8\uFF08status=10\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        id: { type: "integer" },
        name: { type: "string" },
        code: { type: "string" },
        discountType: { type: "integer" },
        discountValue: { type: "number" },
        minOrderAmount: { type: "number" }
      }
    }
  },
  {
    name: "shopark_shipping_list",
    title: "List Shipping Templates",
    description: "\u5217\u51FA\u5E97\u94FA\u8FD0\u8D39\u6A21\u677F\u3001\u914D\u9001\u56FD\u5BB6\u4E0E\u8D39\u7387\u65B9\u6848\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, status: { type: "integer" }, limit: { type: "integer" } }
    }
  },
  {
    name: "shopark_shipping_save_draft",
    title: "Save Shipping Template Draft",
    description: "\u521B\u5EFA\u6216\u66F4\u65B0\u8349\u7A3F\u6001\u8FD0\u8D39\u6A21\u677F\uFF08status=10\uFF09\uFF0C\u7EDD\u4E0D\u8986\u76D6\u5DF2\u751F\u6548\u6A21\u677F\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        id: { type: "integer" },
        name: { type: "string" },
        desc: { type: "string" },
        plans: { type: "array", items: { type: "object" } }
      },
      required: ["name"]
    }
  },
  {
    name: "shopark_order_overview_get",
    title: "Get Order Overview",
    description: "\u67E5\u770B\u5F85\u4ED8\u6B3E\u3001\u5F85\u53D1\u8D27\u3001\u4E89\u8BAE\u3001\u552E\u540E\u4E0E\u8FD1 7 \u65E5\u5DF2\u4ED8\u6210\u4EA4\u989D\u6982\u89C8\uFF08\u4E25\u683C\u8131\u654F\u4E70\u5BB6 PII\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, payStatus: { type: "integer" }, deliveryStatus: { type: "integer" }, limit: { type: "integer" } }
    }
  },
  {
    name: "shopark_order_detail_get",
    title: "Get Order Detail (Masked)",
    description: "\u67E5\u770B\u5355\u7B14\u8BA2\u5355\u7684\u5546\u54C1\u660E\u7EC6\u3001\u53D1\u8D27\u8BB0\u5F55\u3001\u53EF\u53D1\u8D27\u72B6\u6001\uFF08canFulfill\uFF09\u4E0E\u8131\u654F\u6536\u8D27\u5730\u533A\u6458\u8981\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, orderId: { type: "integer" }, orderNo: { type: "string" } }
    }
  },
  {
    name: "shopark_order_ship",
    title: "Fulfill & Ship Order",
    description: "\u4E3A\u5DF2\u652F\u4ED8\u4E14\u53EF\u5C65\u7EA6\u7684\u8BA2\u5355\u767B\u8BB0\u627F\u8FD0\u5546\u4E0E\u7269\u6D41\u5355\u53F7\u6267\u884C\u53D1\u8D27\uFF08\u9700 publish \u6743\u9650\uFF0C\u4E8B\u52A1\u539F\u5B50\u66F4\u65B0\u53D1\u8D27\u5355\u4E0E\u65E5\u5FD7\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "publish",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        orderId: { type: "integer" },
        expressName: { type: "string" },
        expressNo: { type: "string" },
        items: { type: "array", items: { type: "object" } }
      },
      required: ["orderId", "expressName", "expressNo"]
    }
  },
  {
    name: "shopark_return_list",
    title: "List Return Requests",
    description: "\u67E5\u770B\u8131\u654F\u540E\u7684\u552E\u540E\u9000\u6362\u8D27\u4E0E\u9000\u6B3E\u7533\u8BF7\u5217\u8868\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, status: { type: "integer" }, auditStatus: { type: "integer" }, limit: { type: "integer" } }
    }
  },
  {
    name: "shopark_return_audit_draft",
    title: "Save Return Audit Draft",
    description: "\u5C06\u552E\u540E\u5BA1\u6838\u5EFA\u8BAE\u8349\u7A3F\u5199\u5165\u9000\u8D27\u65F6\u95F4\u7EBF\uFF0C\u4E0D\u76F4\u63A5\u6267\u884C\u9000\u6B3E\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, returnId: { type: "integer" }, recommendation: { type: "string" }, note: { type: "string" } },
      required: ["returnId", "recommendation", "note"]
    }
  },
  {
    name: "shopark_dispute_list",
    title: "List Payment Disputes",
    description: "\u5217\u51FA\u5E97\u94FA\u652F\u4ED8\u4E89\u8BAE\u4E0E\u62D2\u4ED8\u5355\u53CA\u4E3E\u8BC1\u622A\u6B62\u65F6\u95F4\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP, status: { type: "integer" }, limit: { type: "integer" } } }
  },
  {
    name: "shopark_inventory_low_stock_list",
    title: "List Low Stock SKUs",
    description: "\u5217\u51FA\u5728\u552E\u5546\u54C1\u4E2D\u5E93\u5B58\u4F4E\u4E8E\u5B89\u5168\u9608\u503C\u7684\u5546\u54C1\u4E0E SKU\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP, threshold: { type: "integer" }, limit: { type: "integer" } } }
  },
  {
    name: "shopark_purchase_save_draft",
    title: "Save Restock Purchase Draft",
    description: "\u521B\u5EFA\u6216\u66F4\u65B0\u8865\u8D27\u91C7\u8D2D\u5355\u8349\u7A3F\uFF08status=draft\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        id: { type: "integer" },
        version: { type: "integer" },
        supplierId: { type: "integer" },
        currency: { type: "string" },
        expectedDate: { type: "string" },
        remark: { type: "string" },
        items: { type: "array", items: { type: "object" } }
      },
      required: ["supplierId", "items"]
    }
  },
  {
    name: "shopark_inquiry_list",
    title: "List Customer Inquiries",
    description: "\u67E5\u770B\u8131\u654F\u540E\u7684\u5BA2\u6237\u8BE2\u76D8\u4E0E\u7EBF\u7D22\u5217\u8868\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, followStatus: { type: "integer" }, status: { type: "integer" }, inquiryType: { type: "integer" }, limit: { type: "integer" } }
    }
  },
  {
    name: "shopark_inquiry_follow_draft",
    title: "Save Inquiry Follow-Up Draft",
    description: "\u5C06\u5185\u90E8\u8BE2\u76D8\u8DDF\u8FDB\u5907\u6CE8\u4E0E\u5BA2\u6237\u56DE\u590D\u8349\u7A3F\u5199\u5165\u8DDF\u8FDB\u65E5\u5FD7\uFF08\u4E0D\u76F4\u63A5\u5916\u53D1\u90AE\u4EF6\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        inquiryId: { type: "integer" },
        note: { type: "string" },
        replySubject: { type: "string" },
        replyBody: { type: "string" },
        followStatus: { type: "integer" }
      },
      required: ["inquiryId", "note"]
    }
  },
  {
    name: "shopark_search_terms_insight",
    title: "Analyze Buyer Search Terms",
    description: "\u5206\u6790\u4E70\u5BB6\u641C\u7D22\u70ED\u8BCD\u4E0E\u96F6\u7ED3\u679C\u8BCD\u7F3A\u53E3\uFF0C\u8F85\u52A9\u9009\u54C1\u4E0E SEO \u4F18\u5316\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP, days: { type: "integer" }, limit: { type: "integer" } } }
  },
  {
    name: "shopark_health_issues_list",
    title: "List Store Health Issues",
    description: "\u5DE1\u68C0\u5E97\u94FA\u8FD0\u8425\u3001SEO \u4E0E\u914D\u7F6E\u5065\u5EB7\u95EE\u9898\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, status: { type: "string" }, severity: { type: "string" }, category: { type: "string" }, limit: { type: "integer" } }
    }
  },
  {
    name: "shopark_health_issue_remediate",
    title: "Remediate Store Health Issue",
    description: "\u6309 L1/L2/L3 \u5206\u7EA7\u6CBB\u7406\u4FEE\u590D\u68C0\u6D4B\u51FA\u7684\u5E97\u94FA\u5065\u5EB7\u95EE\u9898\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, issueId: { type: "integer" } },
      required: ["issueId"]
    }
  },
  // Previously unbridged existing ShopArk Go daily-ops MCP tools (8)
  {
    name: "shopark_quotation_list",
    title: "List B2B Quotations",
    description: "\u5217\u51FA\u5E97\u94FA B2B \u62A5\u4EF7\u5355\u5217\u8868\u4E0E\u72B6\u6001\uFF08\u5DF2\u8131\u654F\u4E70\u5BB6 PII\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, status: { type: "integer" }, keyword: { type: "string" }, limit: { type: "integer" } }
    }
  },
  {
    name: "shopark_quotation_save_draft",
    title: "Save B2B Quotation Draft",
    description: "\u521B\u5EFA\u6216\u66F4\u65B0 B2B \u62A5\u4EF7\u5355\u8349\u7A3F\uFF08\u542B\u884C\u9879\u76EE\u3001\u5355\u4EF7\u3001\u8D77\u8BA2\u91CF\u3001\u6709\u6548\u671F\u4E0E\u8D38\u6613\u6761\u6B3E Incoterm\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        id: { type: "integer" },
        inquiryId: { type: "integer" },
        customerName: { type: "string" },
        customerEmail: { type: "string" },
        currency: { type: "string" },
        incoterm: { type: "string" },
        incotermPort: { type: "string" },
        validDays: { type: "integer" },
        remark: { type: "string" },
        items: { type: "array", items: { type: "object" } }
      }
    }
  },
  {
    name: "shopark_abandoned_checkout_get",
    title: "Inspect Abandoned Checkouts",
    description: "\u67E5\u770B\u5F03\u8D2D\u7ED3\u8D26\u5355\u6C47\u603B\u4E0E\u633D\u56DE\u673A\u4F1A\uFF08\u4E25\u683C\u8131\u654F\u4E70\u5BB6 PII\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, days: { type: "integer" }, limit: { type: "integer" } }
    }
  },
  {
    name: "shopark_shipping_tax_diagnostic",
    title: "Diagnose Shipping & Tax Coverage",
    description: "\u5168\u9762\u4F53\u68C0\u5E97\u94FA\u8FD0\u8D39\u6A21\u677F\u3001\u914D\u9001\u56FD\u5BB6\u8986\u76D6\u4E0E\u7A0E\u7387\u914D\u7F6E\u7F3A\u53E3\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP } }
  },
  {
    name: "shopark_b2b_webhook_list",
    title: "List B2B Webhooks",
    description: "\u67E5\u770B B2B/\u6279\u53D1 Webhook \u8BA2\u9605\u4E0E\u8FD1\u671F\u6295\u9012\u72B6\u6001\uFF08\u4E0D\u542B\u7B7E\u540D\u5BC6\u94A5\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP, limit: { type: "integer" } } }
  },
  {
    name: "shopark_review_list",
    title: "List Customer Reviews",
    description: "\u5217\u51FA\u5546\u54C1\u6216\u6587\u7AE0\u7684\u5BA2\u6237\u8BC4\u4EF7\uFF08\u8131\u654F\u4E70\u5BB6 PII\uFF09\u4E0E\u5546\u5BB6\u5DF2\u6709\u56DE\u590D\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, productId: { type: "integer" }, status: { type: "integer" }, score: { type: "integer" }, limit: { type: "integer" } }
    }
  },
  {
    name: "shopark_review_reply_draft",
    title: "Save Review Reply Draft",
    description: "\u4E3A\u5BA2\u6237\u8BC4\u4EF7\u751F\u6210\u672A\u53D1\u5E03\u7684\u5546\u5BB6\u56DE\u590D\u8349\u7A3F\uFF08status=10\uFF09\uFF0C\u5F85\u5BA1\u6279\u53D1\u5E03\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, commentId: { type: "integer" }, content: { type: "string" } },
      required: ["commentId", "content"]
    }
  },
  {
    name: "shopark_seo_audit",
    title: "Audit Store SEO Health",
    description: "\u5BA1\u8BA1\u5168\u7AD9 SEO \u5143\u6570\u636E\u3001\u7F3A\u6F0F\u63CF\u8FF0\u3001\u6B7B\u94FE\u4E0E 301 \u91CD\u5B9A\u5411\u914D\u7F6E\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP, limit: { type: "integer" } } }
  },
  // Controlled live publish, price/stock, analytics, payment, domain, order/return/B2B full-ops tools (21)
  {
    name: "shopark_product_status_set",
    title: "Publish or Unpublish Product",
    description: "\u53D7\u63A7\u4E0A\u67B6\uFF08status=20\uFF09\u6216\u4E0B\u67B6\uFF08status=10\uFF09\u6307\u5B9A\u5546\u54C1\uFF08\u9700 publish \u6743\u9650\u4E0E\u4EBA\u5DE5\u5BA1\u6279\u786E\u8BA4\uFF0C\u81EA\u52A8\u6821\u9A8C SaaS \u914D\u989D\u5E76\u6E05\u524D\u53F0\u7F13\u5B58\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "publish",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, productId: { type: "integer" }, status: { type: "integer", enum: [10, 20] } },
      required: ["productId", "status"]
    }
  },
  {
    name: "shopark_product_price_stock_update",
    title: "Update Product Price, Stock & Cover",
    description: "\u539F\u5B50\u8C03\u6574\u5728\u7EBF\u6216\u8349\u7A3F\u5546\u54C1\u7684\u552E\u4EF7\u3001\u5212\u7EBF\u4EF7\u3001\u603B\u5E93\u5B58\u3001\u4E3B\u56FE attachId \u6216\u591A SKU \u4EF7\u683C\u5E93\u5B58\uFF08\u9700 publish \u6743\u9650\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "publish",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        productId: { type: "integer" },
        salesPrice: { type: "number" },
        linePrice: { type: "number" },
        stockTotal: { type: "integer" },
        attachId: { type: "integer" },
        skuUpdates: { type: "array", items: { type: "object" } }
      },
      required: ["productId"]
    }
  },
  {
    name: "shopark_entity_publish",
    title: "Publish or Unpublish Store Entity",
    description: "\u53D7\u63A7\u53D1\u5E03\uFF0820\uFF09\u6216\u4E0B\u7EBF\uFF0810\uFF09\u535A\u5BA2\u6587\u7AE0\u3001\u5206\u7C7B\u3001\u96C6\u5408\u3001\u81EA\u5B9A\u4E49\u9875\u3001\u4F18\u60E0\u5238\u6216\u8BC4\u4EF7\u56DE\u590D\uFF08\u9700 publish \u6743\u9650\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "publish",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        entityType: { type: "string", enum: ["article", "category", "collection", "page", "coupon", "review_reply"] },
        id: { type: "integer" },
        status: { type: "integer", enum: [10, 20] }
      },
      required: ["entityType", "id"]
    }
  },
  {
    name: "shopark_translation_approve",
    title: "List or Approve Translation Proposals",
    description: "\u67E5\u770B\u5F85\u5BA1\u591A\u8BED\u8A00\u8BD1\u6587\u63D0\u6848\uFF08listOnly=true\uFF09\u6216\u6279\u91CF\u6279\u51C6\u91C7\u7528\u6307\u5B9A\u63D0\u6848 ID \u4E0A\u7EBF\uFF08\u91C7\u7528\u9700 publish \u6743\u9650\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "publish",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        listOnly: { type: "boolean" },
        lang: { type: "string" },
        types: { type: "array", items: { type: "string" } },
        ids: { type: "array", items: { type: "integer" } },
        limit: { type: "integer" }
      }
    }
  },
  {
    name: "shopark_domain_add",
    title: "Bind Custom Store Domain",
    description: "\u4E3A\u5F53\u524D\u5E97\u94FA\u7ED1\u5B9A\u81EA\u5B9A\u4E49\u72EC\u7ACB\u57DF\u540D\u5E76\u8FD4\u56DE\u6240\u9700\u914D\u7F6E\u7684 DNS A/CNAME \u8BB0\u5F55\uFF08\u9700 publish \u6743\u9650\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "publish",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        domain: { type: "string" },
        extraDomains: { type: "string" },
        lang: { type: "string" },
        regionId: { type: "string" },
        remark: { type: "string" }
      },
      required: ["domain"]
    }
  },
  {
    name: "shopark_domain_verify",
    title: "Verify Store Custom Domain & DNS",
    description: "\u67E5\u8BE2\u5DF2\u7ED1\u5B9A\u57DF\u540D\u6E05\u5355\u3001\u671F\u671B DNS \u89E3\u6790\u8BB0\u5F55\u5E76\u53EF\u6267\u884C\u5B9E\u65F6 DNS \u89E3\u6790\u68C0\u6D4B\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, domain: { type: "string" }, regionId: { type: "string" }, checkDns: { type: "boolean" } }
    }
  },
  {
    name: "shopark_indexnow_push",
    title: "Check or Push IndexNow URLs",
    description: "\u68C0\u67E5 IndexNow \u63A8\u9001\u8D44\u683C\u4E0E\u5386\u53F2\u56DE\u6267\uFF0C\u6216\u7ACB\u5373\u63A8\u9001\u5E97\u94FA\u9996\u9875\u4E0E\u5546\u54C1/\u77E5\u8BC6\u6E90\u81F3\u641C\u7D22\u5F15\u64CE\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP, dryRun: { type: "boolean" } } }
  },
  {
    name: "shopark_geo_audit",
    title: "Audit AI Search (GEO) Readiness",
    description: "\u4F53\u68C0\u5E97\u94FA\u9762\u5411 ChatGPT / Perplexity / AI \u641C\u7D22\u7684\u7ED3\u6784\u5316\u4E8B\u5B9E\u3001\u653F\u7B56\u9875\u3001robots.txt \u722C\u866B\u51C6\u5165\u4E0E /llms.txt \u5C31\u7EEA\u5EA6\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP } }
  },
  {
    name: "shopark_customer_summary_get",
    title: "Get Customer Summary (PII-Free)",
    description: "\u83B7\u53D6\u4E25\u683C\u8131\u654F\u7684\u5BA2\u6237\u6C47\u603B\u6307\u6807\uFF08\u603B\u5BA2\u6237\u6570\u3001\u8FD1 7/30 \u65E5\u65B0\u589E\u3001\u590D\u8D2D\u4EBA\u6570\u3001\u56FD\u5BB6\u5206\u5E03\u4E0E\u7D2F\u8BA1\u6D88\u8D39\u989D\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP } }
  },
  {
    name: "shopark_subscriber_stats_get",
    title: "Get Newsletter Subscriber Stats",
    description: "\u83B7\u53D6\u4E25\u683C\u8131\u654F\u7684\u90AE\u4EF6\u8BA2\u9605\u8005\u603B\u6570\u3001\u6D3B\u8DC3\u8BA2\u9605\u6570\u4E0E\u8FD1 7/30 \u65E5\u65B0\u589E\u8D8B\u52BF\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP } }
  },
  {
    name: "shopark_analytics_summary_get",
    title: "Get Store Analytics & Sales Summary",
    description: "\u67E5\u770B\u771F\u5B9E\u5E97\u94FA\u7ECF\u8425\u4E0E\u6D41\u91CF\u8F6C\u5316\u770B\u677F\uFF08UV/PV\u3001GMV\u3001\u8BA2\u5355\u6570\u3001\u5BA2\u5355\u4EF7 AOV\u3001\u8F6C\u5316\u7387\u3001\u8FD1 7 \u65E5\u66F2\u7EBF\u4E0E\u70ED\u9500 Top \u5546\u54C1\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, range: { type: "string", enum: ["today", "7d", "30d"] }, limit: { type: "integer" } }
    }
  },
  {
    name: "shopark_payment_list",
    title: "List Payment Gateways (Redacted)",
    description: "\u67E5\u770B\u5E97\u94FA\u5DF2\u914D\u7F6E\u7684\u652F\u4ED8\u7F51\u5173\uFF08Stripe/PayPal/Airwallex/\u7EBF\u4E0B\u652F\u4ED8\uFF09\u53CA\u542F\u505C\u5C31\u7EEA\u72B6\u6001\uFF0C\u7EDD\u4E0D\u66B4\u9732\u4EFB\u4F55\u5BC6\u94A5\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP, status: { type: "integer" } } }
  },
  {
    name: "shopark_payment_status_set",
    title: "Enable or Disable Payment Gateway",
    description: "\u542F\u7528\uFF0820\uFF09\u6216\u505C\u7528\uFF0810\uFF09\u5E97\u94FA\u5DF2\u914D\u7F6E\u7684\u652F\u4ED8\u7F51\u5173\uFF08\u9700 publish \u6743\u9650\uFF0C\u81EA\u52A8\u7EF4\u62A4 PayPal \u5355\u6D3B\u4E92\u65A5\uFF0C\u4E0D\u4FEE\u6539\u5BC6\u94A5\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "publish",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, paymentId: { type: "integer" }, status: { type: "integer", enum: [10, 20] } },
      required: ["paymentId", "status"]
    }
  },
  {
    name: "shopark_shipping_status_set",
    title: "Enable or Disable Shipping Template",
    description: "\u542F\u7528\uFF0820\uFF09\u6216\u505C\u7528\uFF0810\uFF09\u5E97\u94FA\u8FD0\u8D39\u6A21\u677F\uFF08\u9700 publish \u6743\u9650\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "publish",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, shippingId: { type: "integer" }, status: { type: "integer", enum: [10, 20] } },
      required: ["shippingId", "status"]
    }
  },
  {
    name: "shopark_order_remark_save",
    title: "Save Internal Order Remark",
    description: "\u66F4\u65B0\u8BA2\u5355\u5185\u90E8\u5546\u5BB6\u5907\u6CE8\u5E76\u8BB0\u5F55\u8BA2\u5355\u5BA1\u8BA1\u65E5\u5FD7\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, orderId: { type: "integer" }, remark: { type: "string" } },
      required: ["orderId", "remark"]
    }
  },
  {
    name: "shopark_order_tracking_get",
    title: "Get Order Shipment Tracking",
    description: "\u67E5\u8BE2\u8BA2\u5355\u53D1\u8D27\u5305\u88F9\u3001\u5FEB\u9012\u5355\u53F7\u4E0E\u5B9E\u65F6\u7269\u6D41\u8F68\u8FF9\uFF08\u5DF2\u5B89\u88C5\u7269\u6D41\u63D2\u4EF6\u65F6\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, orderId: { type: "integer" }, deliveryId: { type: "integer" } }
    }
  },
  {
    name: "shopark_order_cancel",
    title: "Cancel Unpaid Order",
    description: "\u53D6\u6D88\u672A\u4ED8\u6B3E\u4E14\u672A\u53D1\u8D27\u7684\u8FDB\u884C\u4E2D\u8BA2\u5355\uFF08\u9700 publish \u6743\u9650\uFF1B\u4E25\u7981\u53D6\u6D88\u5DF2\u4ED8\u6B3E\u8BA2\u5355\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "publish",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, orderId: { type: "integer" }, reason: { type: "string" } },
      required: ["orderId"]
    }
  },
  {
    name: "shopark_return_audit_execute",
    title: "Execute Return Request Audit",
    description: "\u5BF9\u9000\u8D27\u7533\u8BF7\u6267\u884C\u540C\u610F\u9000\u8D27\uFF08\u9700 returnAddressId\uFF09\u6216\u9A73\u56DE\uFF08\u9700 refuseDesc\uFF09\uFF1B\u7EAF\u9000\u6B3E\u6253\u6B3E\u4ECD\u5F3A\u5236\u7559\u540E\u53F0\u4EBA\u5DE5\u786E\u8BA4\uFF08\u9700 publish \u6743\u9650\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "publish",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        returnId: { type: "integer" },
        decision: { type: "string", enum: ["approve", "reject"] },
        returnAddressId: { type: "integer" },
        refuseDesc: { type: "string" }
      },
      required: ["returnId", "decision"]
    }
  },
  {
    name: "shopark_quotation_send",
    title: "Send B2B Quotation",
    description: "\u5411\u5BA2\u6237\u53D1\u9001\u5DF2\u62DF\u597D\u7684 B2B \u62A5\u4EF7\u5355\uFF08\u9700 publish \u6743\u9650\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "publish",
    inputSchema: {
      type: "object",
      properties: { storeId: STORE_ID_PROP, quotationId: { type: "integer" }, channelId: { type: "integer" } },
      required: ["quotationId"]
    }
  },
  {
    name: "shopark_quotation_convert_order",
    title: "Convert Quotation to Order",
    description: "\u5C06\u5BA2\u6237\u5DF2\u63A5\u53D7\u7684 B2B \u62A5\u4EF7\u5355\u6309\u9501\u4EF7\u8F6C\u4E3A\u6B63\u5F0F\u8BA2\u5355\uFF08\u9700 publish \u6743\u9650\uFF0C\u5E42\u7B49\u5B89\u5168\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "publish",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        quotationId: { type: "integer" },
        userId: { type: "integer" },
        addressId: { type: "integer" },
        shippingPlanId: { type: "integer" },
        payMethod: { type: "string" },
        remark: { type: "string" }
      },
      required: ["quotationId"]
    }
  },
  {
    name: "shopark_wholesale_overview_get",
    title: "Get B2B Wholesale Overview",
    description: "\u67E5\u8BE2\u6279\u53D1\u914D\u7F6E\u3001\u5BA2\u6237\u5206\u7EC4\u3001\u4F01\u4E1A\u4E70\u5BB6\u6570\u4E0E\u5F85\u5BA1/\u5DF2\u5BA1\u6279\u53D1\u5BA2\u6237\u6C47\u603B\uFF08\u8131\u654F\u65E0 PII\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP } }
  },
  // Private theme authoring Go MCP tools (11)
  {
    name: "shopark_theme_private_inspect",
    title: "Inspect Private Theme Workspace",
    description: "\u67E5\u770B\u5F53\u524D\u5E97\u94FA\u79C1\u6709\u4E3B\u9898\u4EE3\u7801\u5DE5\u4F5C\u533A\u7ED3\u6784\u3001\u7248\u672C\u4E0E\u6587\u4EF6\u6E05\u5355\u3002",
    requiredScope: "mcp:theme:read",
    storeScope: "read",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP, theme: { type: "string" } } }
  },
  {
    name: "shopark_theme_private_file_read",
    title: "Read Private Theme File",
    description: "\u8BFB\u53D6\u79C1\u6709\u4E3B\u9898\u5DE5\u4F5C\u533A\u5185\u7684\u6307\u5B9A\u6E90\u7801\u6587\u4EF6\u3002",
    requiredScope: "mcp:theme:read",
    storeScope: "read",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP, theme: { type: "string" }, path: { type: "string" } }, required: ["path"] }
  },
  {
    name: "shopark_theme_private_changeset_save",
    title: "Save Private Theme Changeset",
    description: "\u4FDD\u5B58\u79C1\u6709\u4E3B\u9898\u4EE3\u7801\u6539\u52A8\u8349\u7A3F\u53D8\u66F4\u96C6\u3002",
    requiredScope: "mcp:theme:plan",
    storeScope: "draft",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP, theme: { type: "string" }, files: { type: "array", items: { type: "object" } }, summary: { type: "string" } } }
  },
  {
    name: "shopark_theme_private_build",
    title: "Build Private Theme",
    description: "\u6784\u5EFA\u79C1\u6709\u4E3B\u9898\u5DE5\u4F5C\u533A\u4EA7\u7269\u5305\u3002",
    requiredScope: "mcp:theme:plan",
    storeScope: "draft",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP, theme: { type: "string" } } }
  },
  {
    name: "shopark_theme_private_preview",
    title: "Create Private Theme Preview URL",
    description: "\u751F\u6210\u79C1\u6709\u4E3B\u9898\u4E34\u65F6\u9884\u89C8\u5730\u5740\u3002",
    requiredScope: "mcp:theme:plan",
    storeScope: "draft",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP, theme: { type: "string" } } }
  },
  {
    name: "shopark_theme_private_verify",
    title: "Verify Private Theme Bundle",
    description: "\u8FD0\u884C\u79C1\u6709\u4E3B\u9898\u9759\u6001\u4E0E\u6E32\u67D3\u5408\u89C4\u4F53\u68C0\u3002",
    requiredScope: "mcp:theme:plan",
    storeScope: "draft",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP, theme: { type: "string" } } }
  },
  {
    name: "shopark_theme_private_publish",
    title: "Publish Private Theme",
    description: "\u5C06\u901A\u8FC7\u6821\u9A8C\u7684\u79C1\u6709\u4E3B\u9898\u6784\u5EFA\u7248\u672C\u53D1\u5E03\u5230\u7EBF\u4E0A\uFF08\u9700 publish \u6743\u9650\uFF09\u3002",
    requiredScope: "mcp:theme:plan",
    storeScope: "publish",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP, theme: { type: "string" }, version: { type: "string" } } }
  },
  {
    name: "shopark_theme_private_rollback",
    title: "Rollback Private Theme",
    description: "\u5C06\u7EBF\u4E0A\u79C1\u6709\u4E3B\u9898\u56DE\u6EDA\u5230\u6307\u5B9A\u5386\u53F2\u7248\u672C\uFF08\u9700 publish \u6743\u9650\uFF09\u3002",
    requiredScope: "mcp:theme:plan",
    storeScope: "publish",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP, theme: { type: "string" }, version: { type: "string" } } }
  },
  {
    name: "shopark_theme_private_task",
    title: "Manage Private Theme Task",
    description: "\u67E5\u8BE2\u6216\u63A8\u8FDB\u79C1\u6709\u4E3B\u9898 AI \u5B9A\u5236\u4EFB\u52A1\u72B6\u6001\u3002",
    requiredScope: "mcp:theme:plan",
    storeScope: "draft",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP, action: { type: "string" }, taskId: { type: "string" } } }
  },
  {
    name: "shopark_theme_private_upstream_sync",
    title: "Sync Private Theme Upstream",
    description: "\u68C0\u67E5\u6216\u540C\u6B65\u4E0A\u6E38\u5B98\u65B9\u4E3B\u9898\u66F4\u65B0\u5230\u79C1\u6709\u4E3B\u9898\u5DE5\u4F5C\u533A\u3002",
    requiredScope: "mcp:theme:plan",
    storeScope: "draft",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP, theme: { type: "string" } } }
  },
  {
    name: "shopark_theme_private_prune",
    title: "Prune Private Theme Releases",
    description: "\u6E05\u7406\u8FC7\u671F\u7684\u79C1\u6709\u4E3B\u9898\u5386\u53F2\u6784\u5EFA\u7248\u672C\u3002",
    requiredScope: "mcp:theme:plan",
    storeScope: "draft",
    inputSchema: { type: "object", properties: { storeId: STORE_ID_PROP, theme: { type: "string" }, keep: { type: "integer" } } }
  }
];

export { SHOPARK_LIVE_STORE_MCP_TOOLS, SHOPARK_PLATFORM_MCP_TOOLS };
//# sourceMappingURL=mcp-tools-catalog.mjs.map
