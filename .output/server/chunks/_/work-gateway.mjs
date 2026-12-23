var diagnose_blockers = {
	description: "Scan selected products or current store draft products for launch blockers (category, pricing, packaging/shipping, attributes/seo) and return structured elicitations cards.",
	schema: {
		properties: {
			productIds: {
				description: "Optional product IDs to inspect; omit to scan current store draft products",
				items: {
					type: "integer"
				},
				type: "array"
			}
		},
		type: "object"
	},
	scope: "read"
};
var enqueue_pipeline = {
	description: "After verifying launch blockers are cleared, enqueue real Shopark asynchronous background jobs (multilingual TranslationJob proposal queue and/or IndexNow search indexing push) for the current store.",
	schema: {
		properties: {
			includeStale: {
				description: "When true, re-propose stale translations whose source copy changed",
				type: "boolean"
			},
			lang: {
				description: "Optional target locale for the translation stage (e.g. 'es', 'de', 'ja', 'zh-HK'). Defaults to the first configured non-default store locale in SiteLangs.",
				type: "string"
			},
			productIds: {
				description: "Product IDs to verify before enqueueing async jobs",
				items: {
					type: "integer"
				},
				type: "array"
			},
			stages: {
				description: "Async stages to enqueue once blockers clear: 'translation' (batch TranslationJob proposal queue) and/or 'indexnow' (search engine IndexNow push). Defaults to ['translation'].",
				items: {
					type: "string"
				},
				type: "array"
			},
			targetLang: {
				description: "Alias for lang.",
				type: "string"
			},
			types: {
				description: "Optional TranslationJob content types subset (default ['product']; valid: product, category, collection, article, page, tag, coupon, promotion, locale)",
				items: {
					type: "string"
				},
				type: "array"
			}
		},
		type: "object"
	},
	scope: "draft"
};
var explain_blockers = {
	description: "Alias of diagnose_blockers: scan and explain product & store launch blockers and generate interactive elicitations cards.",
	schema: {
		properties: {
			productIds: {
				description: "Optional product IDs to inspect",
				items: {
					type: "integer"
				},
				type: "array"
			}
		},
		type: "object"
	},
	scope: "read"
};
var intake_source_product = {
	description: "Intake a product from a source link (1688/AliExpress/Shopify) or one-line description into the store as a draft (status=10), and immediately scan launch blockers to return structured elicitations cards.",
	schema: {
		properties: {
			costPrice: {
				description: "Optional cost price",
				type: "number"
			},
			description: {
				description: "Optional SEO meta description",
				type: "string"
			},
			linePrice: {
				description: "Optional compare-at price",
				type: "number"
			},
			price: {
				description: "Optional target sales price",
				type: "number"
			},
			prompt: {
				description: "One-sentence product description or prompt",
				type: "string"
			},
			skuNo: {
				description: "Optional SKU code",
				type: "string"
			},
			slug: {
				description: "Optional URL slug",
				type: "string"
			},
			sourceUrl: {
				description: "Optional source product URL",
				type: "string"
			},
			stock: {
				description: "Optional initial stock",
				type: "integer"
			},
			title: {
				description: "Optional explicit product title",
				type: "string"
			},
			weightGrams: {
				description: "Optional unit weight in grams",
				type: "number"
			}
		},
		type: "object"
	},
	scope: "draft"
};
var refresh_and_submit_draft = {
	description: "Request a proposal for specific draft products. After human approval, submit exactly proposal.productIds and confirmationToken. Does not publish decor.",
	schema: {
		properties: {
			confirmationToken: {
				description: "HMAC confirmation token issued by a prior proposal",
				type: "string"
			},
			productIds: {
				description: "Product IDs to submit",
				items: {
					minimum: 1,
					type: "integer"
				},
				maxItems: 500,
				minItems: 1,
				type: "array",
				uniqueItems: true
			}
		},
		type: "object"
	},
	scope: "publish"
};
var resolve_elicitation = {
	description: "Apply user selections or inline form inputs from an elicitation card to update product/store configuration in-place, immediately chain-reinspect remaining blockers, and optionally auto-continue the AI pipeline.",
	schema: {
		properties: {
			autoContinue: {
				description: "Automatically continue AI pipeline once all blockers are resolved",
				type: "boolean"
			},
			blockerKey: {
				description: "Blocker category being resolved",
				"enum": [
					"category",
					"pricing",
					"packaging",
					"shipping",
					"attributes",
					"seo"
				],
				type: "string"
			},
			productIds: {
				description: "Target product IDs",
				items: {
					type: "integer"
				},
				type: "array"
			},
			selectedValue: {
				description: "Selected option value for radio_cards"
			},
			values: {
				description: "Inline form key-value map (price, compareAtPrice, profitRate, weightGrams, stock, shippingTemplateId, material, variantSpec, seoHandle, seoDescription)",
				type: "object"
			}
		},
		required: [
			"blockerKey"
		],
		type: "object"
	},
	scope: "draft"
};
var retry_failed_tasks = {
	description: "Retry failed background AI pipeline tasks in the current store.",
	schema: {
		properties: {
		},
		type: "object"
	},
	scope: "draft"
};
var shopark_abandoned_checkout_get = {
	description: "Inspect abandoned checkouts and cart recovery task metrics over a lookback window (with customer PII masked) to inform retention coupon or recovery strategies.",
	schema: {
		properties: {
			days: {
				description: "Lookback window in days (1-90, default 30)",
				type: "integer"
			},
			limit: {
				description: "Maximum recent abandoned checkouts to return (1-30, default 15)",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_analytics_summary_get = {
	description: "Inspect real store analytics & sales summary (visitors, page views, GMV, paid orders, AOV, 7d/30d revenue, pending alerts, and top selling products).",
	schema: {
		properties: {
			limit: {
				description: "Top selling products count (1-20, default 5)",
				type: "integer"
			},
			range: {
				description: "Time window: today (default) | 7d | 30d",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_app_install = {
	description: "Install an allowlisted ShopArk plugin/application into the current SaaS store from the platform catalog (requires publish scope), or return Admin Plugin Market installation guidance for standalone instances.",
	schema: {
		properties: {
			uniqueName: {
				description: "Plugin uniqueName (e.g. newsletter, livechat, google-analytics)",
				type: "string"
			}
		},
		required: [
			"uniqueName"
		],
		type: "object"
	},
	scope: "publish"
};
var shopark_app_list = {
	description: "List installed plugins and applications for the current store (metadata and status only; never exposes secret configuration keys).",
	schema: {
		properties: {
			keyword: {
				description: "Optional filter by uniqueName or display name",
				type: "string"
			},
			limit: {
				description: "Maximum items to return (1-100, default 50)",
				type: "integer"
			},
			mainType: {
				description: "Optional filter by mainType (e.g. payment, marketing, shipping, customer_service)",
				type: "string"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			},
			status: {
				description: "Optional status filter (10=disabled/failed, 20=installed/active)",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_article_list = {
	description: "Search or list blog articles in the current store by keyword or status (10=draft, 20=published).",
	schema: {
		properties: {
			keyword: {
				description: "Filter by article title or slug",
				type: "string"
			},
			limit: {
				description: "Maximum items to return (1-50, default 20)",
				type: "integer"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			},
			status: {
				description: "Optional status filter: 10 for draft, 20 for published",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_article_save_draft = {
	description: "Create or update a blog article draft (status=10) for merchant review.",
	schema: {
		properties: {
			attachId: {
				description: "Optional cover image Attach ID from shopark_media_list",
				type: "integer"
			},
			author: {
				description: "Optional author name",
				type: "string"
			},
			content: {
				description: "Article HTML content",
				type: "string"
			},
			description: {
				description: "Article summary / SEO description",
				type: "string"
			},
			id: {
				description: "Optional existing draft article ID to update; omit or 0 to create a new draft",
				type: "integer"
			},
			keywords: {
				description: "SEO keywords",
				type: "string"
			},
			slug: {
				description: "Optional URL slug",
				type: "string"
			},
			title: {
				description: "Article title",
				type: "string"
			}
		},
		required: [
			"title"
		],
		type: "object"
	},
	scope: "draft"
};
var shopark_b2b_webhook_list = {
	description: "Inspect store-level B2B real-time follow-up webhook endpoints (WeCom, Feishu, DingTalk, Custom CRM) and recent delivery status counts without exposing signing secrets.",
	schema: {
		properties: {
		},
		type: "object"
	},
	scope: "read"
};
var shopark_catalog_item_list = {
	description: "List and filter B2B sourcing catalog items (catalog_item) in the current store using a strict safe whitelist projection. Never exposes internal cost (exw_price), supplier_id, supplier_code, internal_ref_code, or raw import rows.",
	schema: {
		properties: {
			category: {
				description: "Optional exact category code filter",
				type: "string"
			},
			color: {
				description: "Optional exact color code filter",
				type: "string"
			},
			keyword: {
				description: "Optional search keyword matching external_sku, name, or subtitle (never matches supplier_code/internal_ref_code)",
				type: "string"
			},
			limit: {
				description: "Maximum items to return (1-50, default 20)",
				type: "integer"
			},
			material: {
				description: "Optional exact material code filter",
				type: "string"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			},
			publishedOnly: {
				description: "When true, only return items already published to a storefront product (productId > 0)",
				type: "boolean"
			},
			status: {
				description: "Optional status filter: 10=draft, 20=active, 30=archived",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_category_list = {
	description: "List product or blog categories in the current store (dictId: 2=product categories [default], 1=blog/article categories; status: 10=draft/hidden, 20=visible).",
	schema: {
		properties: {
			dictId: {
				description: "Category dictionary ID: 2=product (default), 1=blog/article",
				type: "integer"
			},
			keyword: {
				description: "Optional keyword filter by name or slug",
				type: "string"
			},
			limit: {
				description: "Maximum items to return (1-50, default 30)",
				type: "integer"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			},
			status: {
				description: "Optional status filter: 10=hidden/draft, 20=visible",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_category_save_draft = {
	description: "Create or update a category draft (status=10) and its SEO metadata (title, keywords, description). Online categories (status=20) cannot be overwritten directly.",
	schema: {
		properties: {
			description: {
				description: "SEO meta description",
				type: "string"
			},
			dictId: {
				description: "Dictionary ID: 2=product (default), 1=blog/article",
				type: "integer"
			},
			id: {
				description: "Optional existing draft category ID to update; omit or 0 to create",
				type: "integer"
			},
			keywords: {
				description: "SEO meta keywords",
				type: "string"
			},
			name: {
				description: "Category display name",
				type: "string"
			},
			parentId: {
				description: "Optional parent category ID",
				type: "integer"
			},
			slug: {
				description: "Optional URL slug",
				type: "string"
			},
			subtitle: {
				description: "Optional category subtitle",
				type: "string"
			},
			title: {
				description: "SEO meta title",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "draft"
};
var shopark_collection_list = {
	description: "List product/content collections (featured series, seasonal campaigns, curated groups) in the current store.",
	schema: {
		properties: {
			keyword: {
				description: "Optional keyword filter by name or slug",
				type: "string"
			},
			limit: {
				description: "Maximum items to return (1-50, default 20)",
				type: "integer"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			},
			status: {
				description: "Optional status filter: 10=draft/hidden, 20=visible",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_collection_save_draft = {
	description: "Create or update a product/content collection draft (status=10) and optionally bind store products into the collection.",
	schema: {
		properties: {
			appendProducts: {
				description: "When true, merges productIds into existing collection bindings without removing previously bound products",
				type: "boolean"
			},
			attachId: {
				description: "Optional cover image Attach ID from shopark_media_list",
				type: "integer"
			},
			description: {
				description: "SEO meta description",
				type: "string"
			},
			id: {
				description: "Optional existing draft collection ID to update; omit or 0 to create",
				type: "integer"
			},
			imageUrl: {
				description: "Optional external HTTP(S) cover image URL; automatically validated and bound into store Attach when attachId is omitted",
				type: "string"
			},
			keywords: {
				description: "SEO meta keywords",
				type: "string"
			},
			name: {
				description: "Collection display name (e.g. Summer Sale, New Arrivals)",
				type: "string"
			},
			productIds: {
				description: "Optional list of product IDs in the current store to bind to this collection",
				items: {
					type: "integer"
				},
				type: "array"
			},
			slug: {
				description: "Optional URL slug",
				type: "string"
			},
			subtitle: {
				description: "Optional collection subtitle",
				type: "string"
			},
			title: {
				description: "SEO meta title",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "draft"
};
var shopark_country_list = {
	description: "Search or list countries/regions (with numeric countryId, ISO2, ISO3, regionName, currency) so agents can accurately populate shipping template countryIds and return addresses without guessing IDs.",
	schema: {
		properties: {
			iso2: {
				description: "Optional list of ISO2 country codes (e.g. [\"US\", \"CA\", \"GB\", \"DE\"])",
				items: {
					type: "string"
				},
				type: "array"
			},
			keyword: {
				description: "Optional search by country name, native name, or ISO2/ISO3 code (e.g. United States, US, DE, Japan)",
				type: "string"
			},
			limit: {
				description: "Maximum items to return (1-100, default 30)",
				type: "integer"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			},
			region: {
				description: "Optional region filter (e.g. Americas, Europe, Asia, Oceania)",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_coupon_save_draft = {
	description: "Create or update an unstarted/draft coupon campaign (status=10) for merchant review. Active coupons (status=20) cannot be overwritten directly.",
	schema: {
		properties: {
			code: {
				description: "Coupon redemption code (e.g. WELCOME10)",
				type: "string"
			},
			conditionType: {
				description: "Condition type: 10=no threshold, 20=min quantity, 30=min subtotal amount",
				type: "integer"
			},
			conditionValue: {
				description: "Minimum quantity or minimum order subtotal required",
				type: "number"
			},
			discountType: {
				description: "Discount type: 10=percentage off (e.g. 10 for 10% off), 20=fixed amount off",
				type: "integer"
			},
			discountValue: {
				description: "Discount percentage or fixed amount",
				type: "number"
			},
			id: {
				description: "Optional existing draft coupon ID to update; omit or 0 to create",
				type: "integer"
			},
			name: {
				description: "Coupon campaign name",
				type: "string"
			},
			oncePerUser: {
				description: "Redemption limit per customer (0=unlimited, default 1)",
				type: "integer"
			},
			subtitle: {
				description: "Optional coupon subtitle",
				type: "string"
			},
			totalNum: {
				description: "Total redemption limit (0=unlimited)",
				type: "integer"
			}
		},
		required: [
			"name",
			"code",
			"discountValue"
		],
		type: "object"
	},
	scope: "draft"
};
var shopark_customer_summary_get = {
	description: "Inspect aggregated, strictly PII-free store customer metrics (total buyers, 7d/30d new signups, verified emails, repeat buyers, top countries, and aggregate spend).",
	schema: {
		properties: {
		},
		type: "object"
	},
	scope: "read"
};
var shopark_decor_node_patch = {
	description: "Targeted modification of specific storefront template sections, blocks, or theme settings (update_node, insert_node, remove_node, move_node, update_theme_settings). Writes validated schema changes to draft and optionally publishes.",
	schema: {
		properties: {
			baseRevision: {
				description: "Optional expected base revision for optimistic concurrency check",
				type: "integer"
			},
			operations: {
				description: "List of targeted node or themeSettings operations",
				items: {
					properties: {
						anchorNodeId: {
							description: "Reference nodeId when position is before or after",
							type: "string"
						},
						baseRevision: {
							description: "Optional expected revision for this document",
							type: "integer"
						},
						nodeId: {
							description: "Target node ID (e.g. carousel, hero, announcement, header, footer, image-single)",
							type: "string"
						},
						nodeType: {
							description: "Target or inserted PascalCase block type (e.g. Hero, Slideshow, ImageText, RichText, Faq, FeatureList, AnnouncementBar, SiteHeader, SiteFooter)",
							type: "string"
						},
						op: {
							description: "update_node | insert_node | remove_node | move_node | update_theme_settings",
							type: "string"
						},
						path: {
							description: "Optional target path for custom layouts",
							type: "string"
						},
						position: {
							description: "Placement or move position: end, start, before, after, up, down, top, bottom",
							type: "string"
						},
						props: {
							description: "Node properties to update or initialize (e.g. heading, subheading, body, text, buttonLabel, buttonUrl, items)",
							type: "object"
						},
						reason: {
							description: "Short description of this modification",
							type: "string"
						},
						template: {
							description: "Target template: index, header, footer, product, collection, settings, or custom template",
							type: "string"
						},
						themeSettings: {
							description: "Global themeSettings tokens to update when op=update_theme_settings (e.g. primaryColor, headingFont, bodyFont, colorSchemes)",
							type: "object"
						}
					},
					required: [
						"op"
					],
					type: "object"
				},
				type: "array"
			},
			path: {
				description: "Optional template path for custom layouts (e.g. page, product, collection, article)",
				type: "string"
			},
			publish: {
				description: "If true, publishes the updated drafts atomically after validation; defaults to false (draft only)",
				type: "boolean"
			},
			template: {
				description: "Default target template (index, header, footer, product, collection, settings, or custom template)",
				type: "string"
			},
			theme: {
				description: "Optional theme uniqueName; defaults to active theme",
				type: "string"
			}
		},
		required: [
			"operations"
		],
		type: "object"
	},
	scope: "draft"
};
var shopark_decor_page_get = {
	description: "Inspect the store's storefront template structure (index, header, footer, product, collection, settings), returning each section/node ID, type, summary, props, revision, and themeSettings.",
	schema: {
		properties: {
			path: {
				description: "Optional template path for custom layouts",
				type: "string"
			},
			template: {
				description: "Template name: index (default), header, footer, product, collection, settings",
				type: "string"
			},
			theme: {
				description: "Optional theme uniqueName; defaults to the store's currently active theme",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_decor_publish = {
	description: "Publish the current storefront decoration drafts (index, header, footer, settings, or custom {template, path, baseRevision} documents) atomically to live production and invalidate storefront HTML cache.",
	schema: {
		properties: {
			documents: {
				description: "Optional explicit documents with custom path and expected baseRevision",
				items: {
					properties: {
						baseRevision: {
							type: "integer"
						},
						path: {
							type: "string"
						},
						template: {
							type: "string"
						}
					},
					required: [
						"template"
					],
					type: "object"
				},
				type: "array"
			},
			templates: {
				description: "Templates to publish (e.g. [\"index\", \"header\", \"footer\", \"settings\"])",
				items: {
					type: "string"
				},
				type: "array"
			},
			theme: {
				description: "Optional theme uniqueName; defaults to active theme",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "publish"
};
var shopark_decor_setup_initialize = {
	description: "Inspect (dryRun=true, default) or initialize missing storefront decor pages and default navigation menus for a theme without overwriting existing merchant pages (dryRun=false requires publish scope).",
	schema: {
		properties: {
			dryRun: {
				description: "Default true (report only); set false with publish scope to seed missing pages and ensure default menus",
				type: "boolean"
			},
			onlyThemePages: {
				description: "Default true: only seed pages shipped by the theme plus required shells (index, header, footer, settings)",
				type: "boolean"
			},
			theme: {
				description: "Optional theme uniqueName; defaults to the store's currently active theme",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "draft"
};
var shopark_dispute_list = {
	description: "List payment disputes and chargebacks in the current store with masked identifiers, evidence deadlines, and Admin review links.",
	schema: {
		properties: {
			limit: {
				description: "Max items to return (1-50, default 20)",
				type: "integer"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			},
			status: {
				description: "Optional dispute status filter (10=needs response, 20=under review, 30=won, 40=lost, 50=accepted)",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_domain_add = {
	description: "Bind a custom domain to the current store (requires publish scope), sync reverse-proxy config when available, and return required DNS A/CNAME records.",
	schema: {
		properties: {
			domain: {
				description: "Custom domain hostname (e.g. shop.example.com or example.com)",
				type: "string"
			},
			extraDomains: {
				description: "Optional comma-separated extra domains (e.g. www.example.com)",
				type: "string"
			},
			lang: {
				description: "Optional bound storefront locale code",
				type: "string"
			},
			regionId: {
				description: "Optional SaaS region ID for DNS/proxy routing",
				type: "string"
			},
			remark: {
				description: "Optional remark",
				type: "string"
			}
		},
		required: [
			"domain"
		],
		type: "object"
	},
	scope: "publish"
};
var shopark_domain_verify = {
	description: "Inspect bound domains, expected DNS A/CNAME records, and optionally run live DNS resolution verification for a custom domain.",
	schema: {
		properties: {
			checkDns: {
				description: "Whether to perform live DNS lookup (default true when domain is provided)",
				type: "boolean"
			},
			domain: {
				description: "Optional domain to verify DNS resolution against expected records",
				type: "string"
			},
			regionId: {
				description: "Optional SaaS region ID",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_draft_delete = {
	description: "Delete a draft (status=10 only) in the current store. Products referenced by catalog items, quotations or orders cannot be deleted.",
	schema: {
		properties: {
			entityType: {
				description: "Entity type: product | article | category | collection | tag | page | coupon | promotion",
				type: "string"
			},
			id: {
				description: "Target draft entity ID in the current store",
				type: "integer"
			}
		},
		required: [
			"entityType",
			"id"
		],
		type: "object"
	},
	scope: "draft"
};
var shopark_entity_publish = {
	description: "Publish (status=20) or unpublish/hide (status=10, or 11 for hidden review) a store content/marketing entity (article, category, collection, tag, page, coupon, promotion, review, review_reply) in the current store (requires publish scope).",
	schema: {
		properties: {
			entityType: {
				description: "Entity type: article | category | collection | tag | page | coupon | promotion | review | review_reply",
				type: "string"
			},
			id: {
				description: "Target entity ID in the current store",
				type: "integer"
			},
			status: {
				description: "Target status: 20=publish/active (default), 10=draft/pending, 11=hidden (review only)",
				type: "integer"
			}
		},
		required: [
			"entityType",
			"id"
		],
		type: "object"
	},
	scope: "publish"
};
var shopark_geo_audit = {
	description: "Audit store Generative Engine Optimization (GEO) readiness: site description, return/shipping policy visibility, robots.txt AI crawler access, catalog spec coverage, and /llms.txt endpoints.",
	schema: {
		properties: {
		},
		type: "object"
	},
	scope: "read"
};
var shopark_health_issue_remediate = {
	description: "Execute tiered AI governance on a detected store HealthIssue: L1 fills blank SEO/media fields with audit logs, L2 creates status=10 drafts for merchant approval, and L3 blocks automatic writes.",
	schema: {
		properties: {
			issueId: {
				description: "Target HealthIssue ID in the current store",
				type: "integer"
			}
		},
		required: [
			"issueId"
		],
		type: "object"
	},
	scope: "draft"
};
var shopark_health_issues_list = {
	description: "List store operational, SEO, and configuration health issues (HealthIssue) detected in the current store.",
	schema: {
		properties: {
			category: {
				description: "Optional category filter",
				type: "string"
			},
			limit: {
				description: "Maximum items to return (1-50, default 20)",
				type: "integer"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			},
			severity: {
				description: "Optional severity filter (e.g. high, medium, low)",
				type: "string"
			},
			status: {
				description: "Filter by status: open (default), resolved, or all",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_indexnow_push = {
	description: "Check IndexNow eligibility/status or trigger an immediate IndexNow push of the store's homepage and public SEO/GEO URLs.",
	schema: {
		properties: {
			dryRun: {
				description: "When true, only returns IndexNow readiness and last receipt without pushing",
				type: "boolean"
			}
		},
		type: "object"
	},
	scope: "draft"
};
var shopark_inquiry_follow_draft = {
	description: "Save an internal inquiry follow-up note and draft customer reply into the inquiry follow-up log for merchant review (never sends external email/SMS directly).",
	schema: {
		properties: {
			followStatus: {
				description: "Optional non-terminal follow status update: 10=pending, 20=following",
				type: "integer"
			},
			inquiryId: {
				description: "Target inquiry ID in the current store",
				type: "integer"
			},
			note: {
				description: "Internal follow-up summary or requirement analysis",
				type: "string"
			},
			replyBody: {
				description: "Optional suggested customer reply draft for merchant review",
				type: "string"
			},
			replySubject: {
				description: "Optional suggested email reply subject for merchant review",
				type: "string"
			}
		},
		required: [
			"inquiryId",
			"note"
		],
		type: "object"
	},
	scope: "draft"
};
var shopark_inquiry_list = {
	description: "List or filter customer inquiries and leads in the current store (with customer PII masked). Returns inquiry summary, requested products, follow-up status, and Admin review URL.",
	schema: {
		properties: {
			followStatus: {
				description: "Optional follow-up status filter: 10=pending, 20=following, 30=won, 40=lost",
				type: "integer"
			},
			inquiryType: {
				description: "Optional inquiry type filter: 10=contact, 20=product, 30=wholesale, 40=form",
				type: "integer"
			},
			limit: {
				description: "Maximum items to return (1-50, default 20)",
				type: "integer"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			},
			status: {
				description: "Optional read status filter: 10=unread, 20=read",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_inventory_low_stock_list = {
	description: "List published products and SKUs in the current store whose available stock is at or below a safety threshold for replenishment planning.",
	schema: {
		properties: {
			limit: {
				description: "Max low-stock items to return (1-50, default 20)",
				type: "integer"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			},
			threshold: {
				description: "Stock threshold (default 5, max 500)",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_launch_status_get = {
	description: "Inspect current store launch readiness across basic settings, compliance policy pages, products, navigation menus, and theme.",
	schema: {
		properties: {
		},
		type: "object"
	},
	scope: "read"
};
var shopark_locale_domain_get = {
	description: "Inspect the store's global SEO settings, active languages/currencies (Locale config), custom locale entry counts, and bound domains.",
	schema: {
		properties: {
		},
		type: "object"
	},
	scope: "read"
};
var shopark_marketing_list = {
	description: "List store marketing coupons and promotions with discount rules, status (10=unstarted/draft, 20=active, 30=ended), and usage metrics.",
	schema: {
		properties: {
			kind: {
				description: "Filter by campaign type: all (default), coupon, promotion",
				type: "string"
			},
			limit: {
				description: "Maximum items per type (1-50, default 20)",
				type: "integer"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			},
			status: {
				description: "Optional status filter: 10=unstarted/draft, 20=active, 30=ended",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_media_list = {
	description: "Search or list uploaded media library assets (images/files in Attach) in the current store so drafts and decor blocks can reference real store asset IDs and preview URLs.",
	schema: {
		properties: {
			categoryId: {
				description: "Optional media folder/category ID",
				type: "integer"
			},
			fileType: {
				description: "Optional file type filter (e.g. 10 for image)",
				type: "integer"
			},
			keyword: {
				description: "Optional keyword filter by fileName or fileAlt",
				type: "string"
			},
			limit: {
				description: "Maximum items to return (1-50, default 20)",
				type: "integer"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_media_upload = {
	description: "Upload an image asset into the current store's media library (Attach) from either a validated public HTTPS imageUrl or a base64 PNG/JPEG/WebP/GIF payload (<= 4 MiB), with per-store MD5 deduplication.",
	schema: {
		properties: {
			base64: {
				description: "Base64 or data:image/*;base64,... payload (PNG/JPEG/WebP/GIF, max 4 MiB)",
				type: "string"
			},
			categoryId: {
				description: "Optional media folder/category ID",
				type: "integer"
			},
			fileAlt: {
				description: "Optional alt text for SEO & accessibility",
				type: "string"
			},
			fileName: {
				description: "Optional filename (e.g. hero-white-bg.png)",
				type: "string"
			},
			imageUrl: {
				description: "Validated public HTTPS image URL to register into the store media library",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "draft"
};
var shopark_menu_get = {
	description: "Inspect the store's storefront navigation menus (e.g. main-menu, footer) and their ordered navigation links.",
	schema: {
		properties: {
			handle: {
				description: "Optional menu handle filter: main-menu or footer",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_menu_save = {
	description: "Update or replace top-level navigation links in a live storefront menu (main-menu or footer) and immediately invalidate storefront HTML cache.",
	schema: {
		properties: {
			handle: {
				description: "Target menu handle: main-menu (default) or footer",
				type: "string"
			},
			items: {
				description: "Navigation link items ({name, path, types})",
				items: {
					properties: {
						name: {
							description: "Navigation link label",
							type: "string"
						},
						path: {
							description: "Target URL path (e.g. /, /products, /pages/about-us)",
							type: "string"
						},
						types: {
							description: "Optional route type: home, product_all, page, category, collection, custom",
							type: "string"
						}
					},
					required: [
						"name",
						"path"
					],
					type: "object"
				},
				type: "array"
			},
			replace: {
				description: "If true, replaces existing top-level links in the menu; if false (default), upserts by path/name",
				type: "boolean"
			}
		},
		required: [
			"items"
		],
		type: "object"
	},
	scope: "draft"
};
var shopark_order_cancel = {
	description: "Cancel an unpaid, unshipped in-progress order (requires publish scope). Atomically releases reserved stock and coupon usage. Refuses paid or shipped orders.",
	schema: {
		properties: {
			orderId: {
				description: "Target unpaid order ID in the current store",
				type: "integer"
			},
			reason: {
				description: "Optional cancellation reason written to OrderLog",
				type: "string"
			}
		},
		required: [
			"orderId"
		],
		type: "object"
	},
	scope: "publish"
};
var shopark_order_detail_get = {
	description: "Inspect a single order's line items, shipment records, fulfillment readiness (canFulfill), and masked destination summary (strictly enforces customer PII masking).",
	schema: {
		properties: {
			orderId: {
				description: "Order ID in the current store",
				type: "integer"
			},
			orderNo: {
				description: "Optional order number lookup if orderId is omitted",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_order_overview_get = {
	description: "Inspect current store order fulfillment counters (unpaid, to-ship, disputes, pending returns, 7-day paid revenue) and recent PII-redacted order summaries.",
	schema: {
		properties: {
			deliveryStatus: {
				description: "Optional filter for recent orders: 10=unshipped, 20=shipped, 30=partial",
				type: "integer"
			},
			keyword: {
				description: "Order ID, full order number or last four characters, country code or exact amount",
				type: "string"
			},
			limit: {
				description: "Maximum recent orders to return (1-30, default 10)",
				type: "integer"
			},
			page: {
				minimum: 1,
				type: "integer"
			},
			payStatus: {
				description: "Optional filter for recent orders: 10=unpaid, 20=paid",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_order_remark_save = {
	description: "Save or update the internal merchant remark on an order in the current store and record an audit OrderLog entry.",
	schema: {
		properties: {
			orderId: {
				description: "Target order ID in the current store",
				type: "integer"
			},
			remark: {
				description: "Internal merchant remark (max 500 chars)",
				type: "string"
			}
		},
		required: [
			"orderId",
			"remark"
		],
		type: "object"
	},
	scope: "draft"
};
var shopark_order_ship = {
	description: "Execute controlled shipment fulfillment for a paid, fulfillable order (requires publish scope). Creates OrderDelivery, updates shipped item counters & OrderLog atomically inside a transaction.",
	schema: {
		properties: {
			expressName: {
				description: "Carrier / express company name (e.g. DHL, UPS, YunExpress)",
				type: "string"
			},
			expressNo: {
				description: "Tracking number",
				type: "string"
			},
			items: {
				description: "Optional line items to ship; omit to ship all remaining unshipped non-refunding items",
				items: {
					properties: {
						deliveryNum: {
							type: "integer"
						},
						orderProductId: {
							type: "integer"
						}
					},
					required: [
						"orderProductId",
						"deliveryNum"
					],
					type: "object"
				},
				type: "array"
			},
			orderId: {
				description: "Target Order ID in the current store",
				type: "integer"
			}
		},
		required: [
			"orderId",
			"expressName",
			"expressNo"
		],
		type: "object"
	},
	scope: "publish"
};
var shopark_order_tracking_get = {
	description: "Inspect shipment packages, carrier tracking numbers, and live tracking events (when logistics gateway is installed) for an order or deliveryId.",
	schema: {
		properties: {
			deliveryId: {
				description: "Optional specific OrderDelivery ID",
				type: "integer"
			},
			orderId: {
				description: "Order ID in the current store",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_page_list = {
	description: "List custom CMS pages (About Us, FAQ, Contact, Policies, Custom Landing Pages) in the current store.",
	schema: {
		properties: {
			keyword: {
				description: "Filter by page name or slug",
				type: "string"
			},
			limit: {
				description: "Maximum items to return (1-50, default 20)",
				type: "integer"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			},
			status: {
				description: "Optional status filter: 10=draft, 20=published",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_page_save_draft = {
	description: "Create or update a custom CMS page draft (status=10, rich text HTML sanitized) for merchant review.",
	schema: {
		properties: {
			content: {
				description: "Page HTML body content",
				type: "string"
			},
			description: {
				description: "SEO meta description",
				type: "string"
			},
			id: {
				description: "Optional existing draft page ID to update; omit or 0 to create",
				type: "integer"
			},
			keywords: {
				description: "SEO meta keywords",
				type: "string"
			},
			name: {
				description: "Page display title",
				type: "string"
			},
			slug: {
				description: "Optional URL slug (e.g. about-us, faq, warranty)",
				type: "string"
			},
			subtitle: {
				description: "Optional subtitle",
				type: "string"
			},
			template: {
				description: "Optional AI Decor template binding (e.g. page, page.about, page.contact)",
				type: "string"
			},
			title: {
				description: "SEO meta title",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "draft"
};
var shopark_payment_list = {
	description: "List configured payment gateways (Stripe, PayPal, Airwallex, offline) and their active/readiness status in the current store. Strictly redacts all API keys and secrets.",
	schema: {
		properties: {
			status: {
				description: "Optional status filter: 10=disabled, 20=active",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_payment_status_set = {
	description: "Enable (status=20) or disable (status=10) an already-configured payment gateway in the current store (requires publish scope; enforces PayPal single-active exclusivity; never modifies credentials).",
	schema: {
		properties: {
			paymentId: {
				description: "Payment gateway record ID in the current store",
				type: "integer"
			},
			status: {
				description: "Target status: 20=enable, 10=disable",
				type: "integer"
			}
		},
		required: [
			"paymentId",
			"status"
		],
		type: "object"
	},
	scope: "publish"
};
var shopark_policies_setup = {
	description: "Idempotently generate and bind required store compliance policy pages (privacy, terms, contact, plus shipping and refund for retail/wholesale) and initialize default navigation menus.",
	schema: {
		properties: {
			policies: {
				description: "Optional list of policy slots to generate: privacy, terms, contact, shipping, refund",
				items: {
					type: "string"
				},
				type: "array"
			}
		},
		type: "object"
	},
	scope: "draft"
};
var shopark_product_price_stock_update = {
	description: "Update live or draft product price, compare-at linePrice, stockTotal, primary attachId, and/or individual SKU prices & stock quantities atomically (requires publish scope).",
	schema: {
		properties: {
			attachId: {
				description: "Optional cover media attachId from shopark_media_upload / shopark_media_list",
				type: "integer"
			},
			linePrice: {
				description: "Optional updated compare-at / line price",
				type: "number"
			},
			productId: {
				description: "Target product ID in the current store",
				type: "integer"
			},
			salesPrice: {
				description: "Optional updated sales price",
				type: "number"
			},
			skuUpdates: {
				description: "Optional per-SKU price/stock updates",
				items: {
					properties: {
						linePrice: {
							type: "number"
						},
						salesPrice: {
							type: "number"
						},
						skuId: {
							type: "integer"
						},
						skuNo: {
							type: "string"
						},
						stockNum: {
							type: "integer"
						}
					},
					type: "object"
				},
				type: "array"
			},
			stockTotal: {
				description: "Optional updated total stock (-1 for unlimited, or >= 0)",
				type: "integer"
			}
		},
		required: [
			"productId"
		],
		type: "object"
	},
	scope: "publish"
};
var shopark_product_save_draft = {
	description: "Create or update a product draft (status=10), including optional external gallery imageUrls, multi-SKU variants, structured technical specifications (extends -> ProductDetail.Extends for storefront spec sheet, Pdf catalog & GEO), and optional B2B customs/carton & sample settings (trade -> product_trade / product_sku_trade). External agents can never publish directly to status=20.",
	schema: {
		properties: {
			attachId: {
				description: "Optional primary image Attach ID from shopark_media_list",
				type: "integer"
			},
			categoryId: {
				description: "Optional product category ID",
				type: "integer"
			},
			content: {
				description: "Product main description (HTML)",
				type: "string"
			},
			description: {
				description: "SEO meta description",
				type: "string"
			},
			"extends": {
				description: "Optional structured technical specifications [{name, value, unit, group}] written to ProductDetail.Extends for spec sheet, Pdf catalog & GEO",
				items: {
					properties: {
						group: {
							type: "string"
						},
						key: {
							type: "string"
						},
						name: {
							type: "string"
						},
						unit: {
							type: "string"
						},
						value: {
							type: "string"
						}
					},
					required: [
						"name",
						"value"
					],
					type: "object"
				},
				type: "array"
			},
			features: {
				description: "Product selling points (HTML or plain text)",
				type: "string"
			},
			id: {
				description: "Optional existing draft product ID to update; omit or 0 to create a new draft",
				type: "integer"
			},
			imageUrls: {
				description: "Optional public HTTP/HTTPS product gallery image URLs (first URL becomes primary cover when attachId is omitted)",
				items: {
					type: "string"
				},
				type: "array"
			},
			keywords: {
				description: "SEO meta keywords",
				type: "string"
			},
			linePrice: {
				description: "Optional draft compare-at / line price",
				type: "number"
			},
			name: {
				description: "Product name",
				type: "string"
			},
			optionNames: {
				description: "Optional variant option group names (e.g. [\"Color\", \"Size\"])",
				items: {
					type: "string"
				},
				type: "array"
			},
			price: {
				description: "Optional draft sales price",
				type: "number"
			},
			skuNo: {
				description: "Optional SKU / product code",
				type: "string"
			},
			slug: {
				description: "Optional URL slug",
				type: "string"
			},
			stock: {
				description: "Optional initial stock quantity for draft",
				type: "integer"
			},
			subtitle: {
				description: "Product subtitle / short summary",
				type: "string"
			},
			title: {
				description: "SEO meta title",
				type: "string"
			},
			trade: {
				description: "Optional B2B customs/carton & sample configuration written to product_trade extension table",
				properties: {
					cartonHeight: {
						type: "number"
					},
					cartonLength: {
						type: "number"
					},
					cartonWidth: {
						type: "number"
					},
					grossWeight: {
						type: "number"
					},
					hsCode: {
						type: "string"
					},
					netWeight: {
						type: "number"
					},
					packQty: {
						type: "integer"
					},
					sampleEnabled: {
						type: "boolean"
					},
					sampleMaxQty: {
						type: "integer"
					},
					samplePrice: {
						type: "number"
					},
					sampleRebateEnabled: {
						type: "boolean"
					},
					sampleRebateMinAmount: {
						type: "number"
					}
				},
				type: "object"
			},
			unit: {
				description: "Optional unit",
				type: "string"
			},
			variants: {
				description: "Optional single or multi-SKU variants list",
				items: {
					properties: {
						imageUrl: {
							description: "Optional public HTTP/HTTPS variant image URL",
							type: "string"
						},
						linePrice: {
							description: "Optional variant compare-at / line price",
							type: "number"
						},
						optionValues: {
							description: "Option values aligned with optionNames",
							items: {
								type: "string"
							},
							type: "array"
						},
						price: {
							description: "Variant sales price",
							type: "number"
						},
						skuNo: {
							description: "Variant SKU code",
							type: "string"
						},
						stock: {
							description: "Optional variant stock quantity",
							type: "integer"
						},
						title: {
							description: "Variant display title (e.g. Black / M)",
							type: "string"
						},
						trade: {
							description: "Optional SKU-level carton/customs override stored in product_sku_trade",
							properties: {
								cartonHeight: {
									type: "number"
								},
								cartonLength: {
									type: "number"
								},
								cartonWidth: {
									type: "number"
								},
								grossWeight: {
									type: "number"
								},
								hsCode: {
									type: "string"
								},
								netWeight: {
									type: "number"
								},
								packQty: {
									type: "integer"
								}
							},
							type: "object"
						},
						weightGrams: {
							description: "Optional variant weight in grams",
							type: "number"
						}
					},
					type: "object"
				},
				type: "array"
			}
		},
		type: "object"
	},
	scope: "draft"
};
var shopark_product_search = {
	description: "Search products in the current store by keyword or status (10=draft/offline, 20=online).",
	schema: {
		properties: {
			keyword: {
				description: "Filter by product name, slug, or SKU",
				type: "string"
			},
			limit: {
				description: "Maximum items to return (1-50, default 20)",
				type: "integer"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			},
			status: {
				description: "Optional status filter: 10 for draft/offline, 20 for online",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_product_status_set = {
	description: "Publish (status=20) or unpublish/draft (status=10) a product in the current store (requires publish scope; enforces SaaS published product quota and storefront cache invalidation).",
	schema: {
		properties: {
			productId: {
				description: "Target product ID in the current store",
				type: "integer"
			},
			status: {
				description: "Target status: 20=online/published, 10=draft/offline",
				type: "integer"
			}
		},
		required: [
			"productId",
			"status"
		],
		type: "object"
	},
	scope: "publish"
};
var shopark_product_update_live = {
	description: "Controlled partial update of a live (status=20) or draft product's title, subtitle, categoryId, SEO metadata, features, HTML content, or gallery media without taking the product offline (requires publish scope).",
	schema: {
		properties: {
			attachId: {
				description: "Optional primary cover Attach ID from shopark_media_list / shopark_media_upload",
				type: "integer"
			},
			categoryId: {
				description: "Optional product category ID (dictId=2) in the current store",
				type: "integer"
			},
			content: {
				description: "Optional product main description (HTML sanitized)",
				type: "string"
			},
			description: {
				description: "Optional SEO meta description",
				type: "string"
			},
			"extends": {
				description: "Optional structured technical specifications [{name, value, unit, group}] stored in ProductDetail.Extends for storefront spec sheet, Pdf catalog & GEO",
				items: {
					properties: {
						group: {
							type: "string"
						},
						key: {
							type: "string"
						},
						name: {
							type: "string"
						},
						unit: {
							type: "string"
						},
						value: {
							type: "string"
						}
					},
					required: [
						"name",
						"value"
					],
					type: "object"
				},
				type: "array"
			},
			features: {
				description: "Optional product selling points (HTML sanitized)",
				type: "string"
			},
			imageUrls: {
				description: "Optional validated public HTTPS gallery image URLs to replace product gallery",
				items: {
					type: "string"
				},
				type: "array"
			},
			keywords: {
				description: "Optional SEO meta keywords",
				type: "string"
			},
			name: {
				description: "Optional updated product display name",
				type: "string"
			},
			productId: {
				description: "Target product ID in the current store",
				type: "integer"
			},
			subtitle: {
				description: "Optional updated product subtitle",
				type: "string"
			},
			title: {
				description: "Optional SEO meta title",
				type: "string"
			},
			trade: {
				description: "Optional customs, carton and sample configuration. Omitted sample fields keep their existing values.",
				properties: {
					cartonHeight: {
						type: "number"
					},
					cartonLength: {
						type: "number"
					},
					cartonWidth: {
						type: "number"
					},
					grossWeight: {
						type: "number"
					},
					hsCode: {
						type: "string"
					},
					netWeight: {
						type: "number"
					},
					packQty: {
						type: "integer"
					},
					sampleEnabled: {
						type: "boolean"
					},
					sampleMaxQty: {
						type: "integer"
					},
					samplePrice: {
						type: "number"
					},
					sampleRebateEnabled: {
						type: "boolean"
					},
					sampleRebateMinAmount: {
						type: "number"
					}
				},
				type: "object"
			},
			unit: {
				description: "Optional unit",
				type: "string"
			}
		},
		required: [
			"productId"
		],
		type: "object"
	},
	scope: "publish"
};
var shopark_promotion_save_draft = {
	description: "Create or update an automatic store promotion draft (status=10: spend-X-save-Y, spend-X-get-Y%-off, buy-N-save-Y, or buy-N-get-Y%-off tiered bundles) for merchant review. Active promotions (status=20) cannot be overwritten directly.",
	schema: {
		properties: {
			allowRepeat: {
				description: "Whether discount tier repeats on multiples (default false)",
				type: "boolean"
			},
			conditions: {
				description: "Tiered discount rules [{threshold, value}] (e.g. [{threshold:2, value:15}, {threshold:3, value:25}])",
				items: {
					properties: {
						threshold: {
							description: "Minimum subtotal amount or quantity",
							minimum: 0.01,
							type: "number"
						},
						value: {
							description: "Discount percentage (0.01-99.99) or fixed amount off",
							minimum: 0.01,
							type: "number"
						}
					},
					required: [
						"threshold",
						"value"
					],
					type: "object"
				},
				type: "array"
			},
			description: {
				description: "Optional SEO description",
				type: "string"
			},
			discountType: {
				description: "10=spend amount fixed off, 11=spend amount % off, 20=buy quantity fixed off, 21=buy quantity % off (default 21)",
				type: "integer"
			},
			id: {
				description: "Optional existing draft promotion ID to update; omit or 0 to create",
				type: "integer"
			},
			keywords: {
				description: "Optional SEO keywords",
				type: "string"
			},
			name: {
				description: "Promotion campaign name (e.g. Buy 2 Save 15% / Buy 3 Save 25%)",
				type: "string"
			},
			productIds: {
				description: "All specified IDs must belong to this store. Omit for all store products",
				items: {
					minimum: 1,
					type: "integer"
				},
				minItems: 1,
				type: "array"
			},
			slug: {
				description: "Optional URL slug",
				type: "string"
			},
			subtitle: {
				description: "Optional promotion subtitle",
				type: "string"
			},
			title: {
				description: "Optional SEO title",
				type: "string"
			}
		},
		required: [
			"name",
			"conditions"
		],
		type: "object"
	},
	scope: "draft"
};
var shopark_purchase_save_draft = {
	description: "Create or update a draft restock purchase order (status=draft) in the current store. Never confirms or receives stock directly (Draft-First).",
	schema: {
		properties: {
			currency: {
				description: "Three-letter currency code (e.g. USD)",
				type: "string"
			},
			expectedDate: {
				description: "Optional expected arrival date (YYYY-MM-DD)",
				type: "string"
			},
			id: {
				description: "Optional existing draft purchase order ID to update",
				type: "integer"
			},
			items: {
				description: "Line items to include in the draft purchase order",
				items: {
					properties: {
						catalogItemId: {
							type: "integer"
						},
						productSkuId: {
							type: "integer"
						},
						quantity: {
							type: "integer"
						},
						specification: {
							type: "string"
						},
						stockInventory: {
							type: "boolean"
						},
						unitPrice: {
							type: "string"
						}
					},
					required: [
						"catalogItemId",
						"quantity",
						"unitPrice"
					],
					type: "object"
				},
				type: "array"
			},
			remark: {
				description: "Optional restock note",
				type: "string"
			},
			supplierId: {
				description: "Active supplier ID in the current store",
				type: "integer"
			},
			version: {
				description: "Current version when updating an existing draft purchase order",
				type: "integer"
			}
		},
		required: [
			"supplierId",
			"items"
		],
		type: "object"
	},
	scope: "draft"
};
var shopark_quotation_convert_order = {
	description: "Convert an accepted B2B quotation into a formal order using locked quotation prices (requires publish scope; idempotent if already converted).",
	schema: {
		properties: {
			addressId: {
				description: "Optional buyer shipping address ID",
				type: "integer"
			},
			payMethod: {
				description: "Optional payment method",
				type: "string"
			},
			quotationId: {
				description: "Target accepted quotation ID in the current store",
				type: "integer"
			},
			remark: {
				description: "Optional order remark",
				type: "string"
			},
			shippingPlanId: {
				description: "Optional shipping plan ID",
				type: "integer"
			},
			userId: {
				description: "Optional buyer user ID (defaults to quotation userId)",
				type: "integer"
			}
		},
		required: [
			"quotationId"
		],
		type: "object"
	},
	scope: "publish"
};
var shopark_quotation_list = {
	description: "List B2B formal quotations in the current store (with customer PII masked). Returns quotation number, linked inquiryId, currency, tradeTerm, paymentMethod, subtotal, line items, and Admin review URL.",
	schema: {
		properties: {
			inquiryId: {
				description: "Optional inquiry ID filter",
				type: "integer"
			},
			limit: {
				description: "Maximum items to return (1-30, default 15)",
				type: "integer"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			},
			status: {
				description: "Optional status filter: 10=draft, 20=sent, 30=accepted, 40=rejected, 50=expired, 60=converted",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_quotation_save_draft = {
	description: "Create or update a B2B formal quotation draft (status=10) with structured trade terms, payment terms, validity window, and priced line items. Never sends external emails or overwrites sent/accepted quotations.",
	schema: {
		properties: {
			currency: {
				description: "3-letter currency code (defaults to store base currency)",
				type: "string"
			},
			depositRate: {
				description: "Deposit rate in basis points (e.g. 3000 = 30%)",
				type: "integer"
			},
			id: {
				description: "Optional existing draft quotation ID to update; omit or 0 to create",
				type: "integer"
			},
			inquiryId: {
				description: "Optional linked inquiry ID in the current store",
				type: "integer"
			},
			items: {
				description: "Quotation line items",
				items: {
					properties: {
						externalSku: {
							description: "Optional SKU code",
							type: "string"
						},
						itemSpec: {
							description: "Optional specification",
							type: "string"
						},
						leadTime: {
							description: "Optional line-item lead time",
							type: "string"
						},
						moq: {
							description: "Optional minimum order quantity",
							type: "integer"
						},
						moqUnit: {
							description: "Optional MOQ unit",
							type: "string"
						},
						name: {
							description: "Product / item name",
							type: "string"
						},
						productId: {
							description: "Optional store product ID",
							type: "integer"
						},
						quantity: {
							description: "Quoted quantity (>= 1)",
							type: "integer"
						},
						remark: {
							description: "Optional line-item remark",
							type: "string"
						},
						unitPrice: {
							description: "Quoted unit price (>= 0)",
							type: "number"
						}
					},
					required: [
						"name",
						"quantity",
						"unitPrice"
					],
					type: "object"
				},
				type: "array"
			},
			leadTime: {
				description: "Estimated lead time (e.g. 15-20 business days)",
				type: "string"
			},
			paymentMethod: {
				description: "Payment method: tt, lc, dp, da, online",
				type: "string"
			},
			paymentTerm: {
				description: "Payment terms description",
				type: "string"
			},
			remark: {
				description: "Quotation note or customer remark",
				type: "string"
			},
			tradeTerm: {
				description: "Incoterms trade term: EXW, FOB, CIF, DDP",
				type: "string"
			},
			validDays: {
				description: "Quotation validity in days (1-90, default 14)",
				type: "integer"
			}
		},
		required: [
			"items"
		],
		type: "object"
	},
	scope: "draft"
};
var shopark_quotation_send = {
	description: "Send a draft B2B quotation to the buyer using the store's configured notification channel (requires publish scope).",
	schema: {
		properties: {
			channelId: {
				description: "Optional notification channel ID",
				type: "integer"
			},
			quotationId: {
				description: "Target quotation ID in the current store",
				type: "integer"
			}
		},
		required: [
			"quotationId"
		],
		type: "object"
	},
	scope: "publish"
};
var shopark_return_address_list = {
	description: "List configured store return warehouse addresses (addressType=20) so agents can supply a valid returnAddressId when calling shopark_return_audit_execute(decision=\"approve\").",
	schema: {
		properties: {
			limit: {
				description: "Maximum addresses to return (1-30, default 20)",
				type: "integer"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_return_address_save = {
	description: "Create or update a merchant return warehouse address (addressType=20) in the current store for RMA return approvals.",
	schema: {
		properties: {
			address: {
				description: "Street address line 1",
				type: "string"
			},
			address2: {
				description: "Optional street address line 2 / suite",
				type: "string"
			},
			cityName: {
				description: "City name",
				type: "string"
			},
			countryCode: {
				description: "ISO2 country code (e.g. US, GB, DE, CN)",
				type: "string"
			},
			countryId: {
				description: "Optional countryId from shopark_country_list",
				type: "integer"
			},
			countryName: {
				description: "Country name (e.g. United States)",
				type: "string"
			},
			firstName: {
				description: "Recipient / warehouse contact first name",
				type: "string"
			},
			id: {
				description: "Optional existing return address ID to update; omit or 0 to create",
				type: "integer"
			},
			isDefault: {
				description: "Set as default return address",
				type: "boolean"
			},
			lastName: {
				description: "Optional recipient last name",
				type: "string"
			},
			phone: {
				description: "Warehouse receiving phone number",
				type: "string"
			},
			postalCode: {
				description: "Postal / ZIP code",
				type: "string"
			},
			stateCode: {
				description: "Optional state code (e.g. CA, NY)",
				type: "string"
			},
			stateName: {
				description: "State / province name",
				type: "string"
			}
		},
		required: [
			"firstName",
			"countryCode",
			"cityName",
			"address"
		],
		type: "object"
	},
	scope: "draft"
};
var shopark_return_audit_draft = {
	description: "Save an internal AI return/refund audit recommendation draft onto a store return request timeline without executing refund or changing return audit status (Draft-First).",
	schema: {
		properties: {
			note: {
				description: "Structured audit reasoning and merchant verification checklist",
				type: "string"
			},
			recommendation: {
				description: "Audit recommendation: approve, reject, or request_more_info",
				type: "string"
			},
			returnId: {
				description: "Target OrderReturn ID in the current store",
				type: "integer"
			}
		},
		required: [
			"returnId",
			"recommendation",
			"note"
		],
		type: "object"
	},
	scope: "draft"
};
var shopark_return_audit_execute = {
	description: "Execute controlled merchant audit on a pending return request (requires publish scope): approve return-goods with returnAddressId or reject with refuseDesc. Blocks instant financial payout so monetary refunds remain human-confirmed in Admin.",
	schema: {
		properties: {
			decision: {
				description: "approve | reject",
				type: "string"
			},
			refuseDesc: {
				description: "Required when decision=reject",
				type: "string"
			},
			returnAddressId: {
				description: "Required when decision=approve on a return-goods request",
				type: "integer"
			},
			returnId: {
				description: "Target OrderReturn ID in the current store",
				type: "integer"
			}
		},
		required: [
			"returnId",
			"decision"
		],
		type: "object"
	},
	scope: "publish"
};
var shopark_return_list = {
	description: "List after-sales return and refund requests in the current store (with customer PII masked). Returns return status, audit status, refund amount, reason, and Admin review URL.",
	schema: {
		properties: {
			auditStatus: {
				description: "Optional merchant audit status: 10=pending, 20=approved, 30=rejected",
				type: "integer"
			},
			limit: {
				description: "Maximum items to return (1-30, default 15)",
				type: "integer"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			},
			status: {
				description: "Optional return status filter: 10=pending, 20=approved, 30=rejected, 40=completed",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_review_list = {
	description: "List customer product or article reviews in the current store (with customer PII masked) and existing merchant replies.",
	schema: {
		properties: {
			limit: {
				description: "Maximum reviews to return (1-50, default 20)",
				type: "integer"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			},
			productId: {
				description: "Optional filter by product ID",
				type: "integer"
			},
			score: {
				description: "Optional star rating filter (1-5)",
				type: "integer"
			},
			status: {
				description: "Optional status filter: 10=pending review, 11=hidden, 20=published",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_review_reply_draft = {
	description: "Save an unpublished merchant reply draft (status=10) on a customer review for merchant approval.",
	schema: {
		properties: {
			commentId: {
				description: "Target review/comment ID in the current store",
				type: "integer"
			},
			content: {
				description: "Draft merchant reply text (max 500 chars)",
				type: "string"
			}
		},
		required: [
			"commentId",
			"content"
		],
		type: "object"
	},
	scope: "draft"
};
var shopark_search_terms_insight = {
	description: "Analyze storefront buyer search queries (StatSearch) over a time window, including top searched keywords and zero-result search gaps.",
	schema: {
		properties: {
			days: {
				description: "Lookback window in days (1-90, default 30)",
				type: "integer"
			},
			limit: {
				description: "Maximum keywords to return per list (1-30, default 15)",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_seo_audit = {
	description: "Run a zero-token deterministic SEO & GEO health audit on a specific product/article (by id) or scan store items for missing Title/Meta Description lengths, missing image alt attributes, broken H-tag hierarchy, and missing Detail.Extends structured specifications.",
	schema: {
		properties: {
			id: {
				description: "Optional specific product or article ID to audit; omit or 0 for batch store scan",
				type: "integer"
			},
			kind: {
				description: "Target content type: product, article, or all (default all for batch scan, product when id > 0)",
				type: "string"
			},
			limit: {
				description: "Maximum items to return in batch scan mode (1-50, default 20)",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_shipping_list = {
	description: "List shipping templates, destination areas, and shipping rate plans configured in the current store.",
	schema: {
		properties: {
			limit: {
				description: "Maximum templates to return (1-50, default 20)",
				type: "integer"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			},
			status: {
				description: "Optional status filter: 10=draft/disabled, 20=active",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_shipping_save_draft = {
	description: "Create or update a draft/disabled shipping template (status=10) with rate plans for merchant review. Active templates (status=20) cannot be overwritten directly (Draft-First).",
	schema: {
		properties: {
			countryIds: {
				description: "Destination region country IDs covered by this shipping template (creates ShippingArea records required for checkout matching)",
				items: {
					type: "integer"
				},
				type: "array"
			},
			desc: {
				description: "Optional description",
				type: "string"
			},
			id: {
				description: "Optional existing draft shipping template ID to update; omit or 0 to create",
				type: "integer"
			},
			name: {
				description: "Shipping template name (e.g. US & EU Standard Shipping)",
				type: "string"
			},
			plans: {
				description: "Shipping rate plans inside this draft template",
				items: {
					properties: {
						deliveryTimeMax: {
							type: "integer"
						},
						deliveryTimeMin: {
							type: "integer"
						},
						deliveryTimeUnit: {
							description: "day (default) | hour | minute",
							type: "string"
						},
						desc: {
							type: "string"
						},
						name: {
							type: "string"
						},
						rateAmount: {
							description: "Flat or base shipping fee",
							type: "number"
						},
						rateType: {
							description: "10=flat rate (default), 20=by weight, 30=by quantity",
							type: "integer"
						}
					},
					required: [
						"name"
					],
					type: "object"
				},
				type: "array"
			}
		},
		required: [
			"name"
		],
		type: "object"
	},
	scope: "draft"
};
var shopark_shipping_status_set = {
	description: "Enable (status=20) or disable (status=10) a shipping template in the current store (requires publish scope).",
	schema: {
		properties: {
			shippingId: {
				description: "Shipping template ID in the current store",
				type: "integer"
			},
			status: {
				description: "Target status: 20=active, 10=draft/disabled",
				type: "integer"
			}
		},
		required: [
			"shippingId",
			"status"
		],
		type: "object"
	},
	scope: "publish"
};
var shopark_shipping_tax_diagnostic = {
	description: "Run a read-only diagnostic on store shipping templates, rate plans, covered destination countries, and tax rules to detect fulfillment configuration gaps.",
	schema: {
		properties: {
		},
		type: "object"
	},
	scope: "read"
};
var shopark_site_seo_save = {
	description: "Update storefront global SEO metadata (title, keywords, description), brand logo/favicon URLs, and enabled storefront languages/currencies.",
	schema: {
		properties: {
			defaultLang: {
				description: "Optional default storefront language code (e.g. en, de, fr, ja, zh-HK)",
				type: "string"
			},
			description: {
				description: "Global storefront SEO meta description",
				type: "string"
			},
			enableCurrencies: {
				description: "Optional toggle for multi-currency switcher",
				type: "boolean"
			},
			enableLangs: {
				description: "Optional toggle for multilingual switcher",
				type: "boolean"
			},
			faviconIco: {
				description: "Optional favicon URL",
				type: "string"
			},
			keywords: {
				description: "Global storefront SEO meta keywords",
				type: "string"
			},
			logo: {
				description: "Optional storefront logo URL",
				type: "string"
			},
			ogImage: {
				description: "Optional OpenGraph social share image URL",
				type: "string"
			},
			siteCurrencies: {
				description: "Optional enabled storefront currency codes (e.g. USD, EUR, GBP)",
				items: {
					type: "string"
				},
				type: "array"
			},
			siteLangs: {
				description: "Optional enabled storefront language codes",
				items: {
					type: "string"
				},
				type: "array"
			},
			title: {
				description: "Global storefront SEO meta title",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "draft"
};
var shopark_store_profile_get = {
	description: "Read current store basic settings, AI brand profile, expression preferences, and scenario switches.",
	schema: {
		properties: {
		},
		type: "object"
	},
	scope: "read"
};
var shopark_store_setup_save = {
	description: "Configure store basic settings (name, companyEmail, companyPhone, companyAddress, currency, timezone, businessMode: retail|inquiry|wholesale|showcase) and AI brand profile (brandIntro, targetMarket, targetCustomer, tone, outputLength: short|medium|detailed, avoidPhrases).",
	schema: {
		properties: {
			avoidPhrases: {
				description: "Brand forbidden words or expressions to avoid in AI-generated copy",
				type: "string"
			},
			brandIntro: {
				description: "AI brand positioning & overview",
				type: "string"
			},
			businessMode: {
				description: "Business mode: retail | inquiry | wholesale | showcase",
				type: "string"
			},
			companyAddress: {
				description: "Business address",
				type: "string"
			},
			companyEmail: {
				description: "Public customer support / inquiry email",
				type: "string"
			},
			companyName: {
				description: "Legal or brand company name",
				type: "string"
			},
			companyPhone: {
				description: "Public customer support phone",
				type: "string"
			},
			currency: {
				description: "3-letter ISO currency code (e.g. USD, EUR, GBP, CNY, HKD)",
				type: "string"
			},
			name: {
				description: "Store display name",
				type: "string"
			},
			outputLength: {
				description: "Preferred AI copy output length (short | medium | detailed)",
				"enum": [
					"short",
					"medium",
					"detailed"
				],
				type: "string"
			},
			targetCustomer: {
				description: "Target buyer persona",
				type: "string"
			},
			targetMarket: {
				description: "Primary target geographic markets",
				type: "string"
			},
			timezone: {
				description: "IANA timezone (e.g. US/Eastern, Europe/London, Asia/Shanghai)",
				type: "string"
			},
			tone: {
				description: "Brand voice tone (professional, friendly, luxury, concise, enthusiastic)",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "draft"
};
var shopark_subscriber_stats_get = {
	description: "Inspect aggregated, strictly PII-free newsletter subscriber metrics (active subscribers, unsubscribed count, 7d/30d growth).",
	schema: {
		properties: {
		},
		type: "object"
	},
	scope: "read"
};
var shopark_supplier_list = {
	description: "List configured procurement suppliers (CatalogSupplier) in the current store so agents can pick valid supplierId values when drafting restock purchase orders (shopark_purchase_save_draft). Strictly isolates tenant and masks contact email/phone.",
	schema: {
		properties: {
			keyword: {
				description: "Optional filter by supplier code or name",
				type: "string"
			},
			limit: {
				description: "Maximum suppliers to return (1-50, default 20)",
				type: "integer"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			},
			status: {
				description: "Optional status filter: 10=disabled, 20=active",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_tag_list = {
	description: "List product and blog tags in the current store along with bound product/article counts.",
	schema: {
		properties: {
			keyword: {
				description: "Optional keyword filter by tag name or slug",
				type: "string"
			},
			limit: {
				description: "Maximum items to return (1-50, default 30)",
				type: "integer"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			},
			status: {
				description: "Optional status filter: 10=draft/hidden, 20=visible",
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_tag_save_draft = {
	description: "Create or update a tag draft (status=10) with SEO metadata and optionally bind products or articles.",
	schema: {
		properties: {
			articleIds: {
				description: "Optional article IDs in the current store to associate with this tag",
				items: {
					type: "integer"
				},
				type: "array"
			},
			description: {
				description: "SEO meta description",
				type: "string"
			},
			id: {
				description: "Optional existing draft tag ID to update; omit or 0 to create",
				type: "integer"
			},
			keywords: {
				description: "SEO meta keywords",
				type: "string"
			},
			name: {
				description: "Tag name",
				type: "string"
			},
			productIds: {
				description: "Optional product IDs in the current store to associate with this tag",
				items: {
					type: "integer"
				},
				type: "array"
			},
			slug: {
				description: "Optional URL slug",
				type: "string"
			},
			title: {
				description: "SEO meta title",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "draft"
};
var shopark_theme_apply = {
	description: "Activate/switch the store's active storefront theme (requires publish scope). Supports dryRun preview before switching.",
	schema: {
		properties: {
			dryRun: {
				description: "When true, previews the switch without modifying live theme config",
				type: "boolean"
			},
			uniqueName: {
				description: "Target theme uniqueName (e.g. default, artisan, electronics)",
				type: "string"
			}
		},
		required: [
			"uniqueName"
		],
		type: "object"
	},
	scope: "publish"
};
var shopark_theme_list = {
	description: "List installed storefront themes for the current store, identify the active theme, and optionally include available platform themes.",
	schema: {
		properties: {
			includeAvailable: {
				description: "When true, also lists installable platform/disk themes",
				type: "boolean"
			},
			keyword: {
				description: "Optional filter by theme uniqueName or display name",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_theme_private_build = {
	description: "Compile the store's private theme changeset into an isolated client+SSR release package, archive its immutable source snapshot, and validate combined catalog + page compatibility.",
	schema: {
		properties: {
			changesetKey: {
				description: "Changeset key to build",
				type: "string"
			},
			forceBuild: {
				description: "Force package build even if only candidate pages changed",
				type: "boolean"
			},
			theme: {
				description: "Optional theme uniqueName",
				type: "string"
			}
		},
		required: [
			"changesetKey"
		],
		type: "object"
	},
	scope: "draft"
};
var shopark_theme_private_changeset_save = {
	description: "Create or update a store-isolated private theme changeset combining private Vue/CSS/catalog source patches and candidate page content modifications without affecting live traffic or other stores.",
	schema: {
		properties: {
			assetRefs: {
				description: "Referenced media asset URLs",
				items: {
					type: "string"
				},
				type: "array"
			},
			candidatePages: {
				description: "Candidate page schema overrides or targeted node operations ({template, path, baseRevision, data, operations})",
				type: "array"
			},
			changesetKey: {
				description: "Optional existing changesetKey to update",
				type: "string"
			},
			instruction: {
				description: "Merchant instruction",
				type: "string"
			},
			sourceFiles: {
				description: "Private theme source file patches ({path, action, contents})",
				type: "array"
			},
			summary: {
				description: "Short summary of the changeset",
				type: "string"
			},
			theme: {
				description: "Optional theme uniqueName",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "draft"
};
var shopark_theme_private_file_read = {
	description: "Read a file from the store's private theme source tree or active changeset overlay (e.g. theme-package.json, decor/catalog.json, decor/sections/Hero.vue).",
	schema: {
		properties: {
			changesetKey: {
				description: "Optional changeset key to read overlay from",
				type: "string"
			},
			path: {
				description: "Relative path inside the theme source directory",
				type: "string"
			},
			theme: {
				description: "Optional theme uniqueName",
				type: "string"
			}
		},
		required: [
			"path"
		],
		type: "object"
	},
	scope: "read"
};
var shopark_theme_private_inspect = {
	description: "Inspect the store's private theme branch, baseline source status, active changeset, source file inventory, and storefront page revision state.",
	schema: {
		properties: {
			changesetKey: {
				description: "Optional specific changeset key to inspect",
				type: "string"
			},
			theme: {
				description: "Optional theme uniqueName; defaults to the store's active theme",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_theme_private_preview = {
	description: "Generate a store-isolated, read-only combined preview URL for the candidate private theme release and candidate page modifications.",
	schema: {
		properties: {
			changesetKey: {
				description: "Changeset key to preview",
				type: "string"
			},
			theme: {
				description: "Optional theme uniqueName",
				type: "string"
			}
		},
		required: [
			"changesetKey"
		],
		type: "object"
	},
	scope: "draft"
};
var shopark_theme_private_prune = {
	description: "Garbage-collect unpinned, unreferenced private theme release packages for the current store while preserving active pins, branch heads, rollback targets, and the most recent releases.",
	schema: {
		properties: {
			dryRun: {
				description: "Report prunable releases without deleting files or DB records",
				type: "boolean"
			},
			keepRecent: {
				description: "Number of most recent private releases to retain unconditionally (default 3)",
				type: "integer"
			},
			theme: {
				description: "Optional theme uniqueName",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "draft"
};
var shopark_theme_private_publish = {
	description: "Atomically publish a verified private theme changeset (private release pin + candidate page revisions) in a single transaction. Requires 'publish' token scope.",
	schema: {
		properties: {
			changesetKey: {
				description: "Verified changeset key to publish",
				type: "string"
			},
			expectedPinRevision: {
				description: "Optional expected theme release pin revision",
				type: "integer"
			},
			idempotencyKey: {
				description: "Optional idempotency key for safe retries",
				type: "string"
			},
			theme: {
				description: "Optional theme uniqueName",
				type: "string"
			}
		},
		required: [
			"changesetKey"
		],
		type: "object"
	},
	scope: "publish"
};
var shopark_theme_private_rollback = {
	description: "Atomically roll back a published private theme changeset (both code pin and affected page contents) to its pre-publish snapshot. Requires 'publish' token scope.",
	schema: {
		properties: {
			changesetKey: {
				description: "Published changeset key to roll back",
				type: "string"
			},
			theme: {
				description: "Optional theme uniqueName",
				type: "string"
			}
		},
		required: [
			"changesetKey"
		],
		type: "object"
	},
	scope: "publish"
};
var shopark_theme_private_task = {
	description: "Run an end-to-end private theme authoring task (discover files -> save changeset -> build -> preview -> verify -> optional publish).",
	schema: {
		properties: {
			assetRefs: {
				items: {
					type: "string"
				},
				type: "array"
			},
			autoPublishRequested: {
				type: "boolean"
			},
			candidatePages: {
				type: "array"
			},
			changesetKey: {
				type: "string"
			},
			idempotencyKey: {
				type: "string"
			},
			instruction: {
				type: "string"
			},
			sourceFiles: {
				type: "array"
			},
			summary: {
				type: "string"
			},
			theme: {
				type: "string"
			}
		},
		required: [
			"instruction"
		],
		type: "object"
	},
	scope: "draft"
};
var shopark_theme_private_upstream_sync = {
	description: "Run a three-way file diff between the store's upstream base snapshot, current private head source, and official theme source; optionally create a candidate changeset with non-conflicting upstream updates.",
	schema: {
		properties: {
			allowPartialWithConflicts: {
				description: "Save clean upstream updates into a candidate changeset even when conflicting files exist",
				type: "boolean"
			},
			saveChangeset: {
				description: "Create a candidate changeset containing clean upstream updates",
				type: "boolean"
			},
			theme: {
				description: "Optional theme uniqueName",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "draft"
};
var shopark_theme_private_verify = {
	description: "Verify the candidate private theme changeset across desktop (1440px), tablet (768px), and mobile (390px) viewports, asset paths, and SSR/hydration bundle integrity.",
	schema: {
		properties: {
			changesetKey: {
				description: "Changeset key to verify",
				type: "string"
			},
			theme: {
				description: "Optional theme uniqueName",
				type: "string"
			}
		},
		required: [
			"changesetKey"
		],
		type: "object"
	},
	scope: "draft"
};
var shopark_theme_uninstall = {
	description: "Uninstall an inactive installed storefront theme from the current SaaS store (archives the store installation record to free theme quota without deleting shared disk packages or store decor layouts; requires publish scope). Active live themes cannot be uninstalled, and standalone or platform super-store instances must uninstall shared theme packages in Admin.",
	schema: {
		properties: {
			dryRun: {
				description: "When true, validates uninstall eligibility without modifying store theme records",
				type: "boolean"
			},
			uniqueName: {
				description: "Inactive installed theme uniqueName to uninstall from the current store",
				type: "string"
			}
		},
		required: [
			"uniqueName"
		],
		type: "object"
	},
	scope: "publish"
};
var shopark_trade_document_export = {
	description: "Enqueue a controlled B2B trade document PDF export task via the installed Pdf application: quotation catalog PDF ('quotation'), Proforma Invoice ('pi'), Commercial Invoice ('ci'), or Packing List ('pl'). Enforces store ownership, Pdf app availability, and wholesale freight-quote confirmation gates; returns async taskId and Admin download/review approvalUrl without exposing cost/supplier fields or raw PDF bytes.",
	schema: {
		properties: {
			docType: {
				description: "Document type to export: 'quotation' (quotation PDF catalog), 'pi' (Proforma Invoice), 'ci' (Commercial Invoice), or 'pl' (Packing List)",
				"enum": [
					"quotation",
					"pi",
					"ci",
					"pl"
				],
				type: "string"
			},
			id: {
				description: "Target quotation ID or order ID in the current store",
				type: "integer"
			},
			sourceType: {
				description: "Source entity type: 'quotation' (supports 'quotation' or 'pi') or 'order' (supports 'pi', 'ci', 'pl'). Defaults to 'quotation' when docType='quotation'.",
				"enum": [
					"quotation",
					"order"
				],
				type: "string"
			}
		},
		required: [
			"docType",
			"id"
		],
		type: "object"
	},
	scope: "draft"
};
var shopark_translation_approve = {
	description: "List pending multilingual translation proposals (listOnly=true, allowed with read scope) or adopt/approve specified proposal IDs into live store translations (requires publish scope when adopting).",
	schema: {
		properties: {
			ids: {
				description: "TranslationProposal IDs to approve and adopt into live translations",
				items: {
					type: "integer"
				},
				type: "array"
			},
			lang: {
				description: "Optional locale filter when listing (e.g. en, de, ja)",
				type: "string"
			},
			limit: {
				description: "Maximum pending proposals to list (1-50, default 20)",
				type: "integer"
			},
			listOnly: {
				description: "When true, lists pending translation proposals without adopting",
				type: "boolean"
			},
			page: {
				description: "Optional 1-based page number when listing (default 1)",
				type: "integer"
			},
			types: {
				description: "Optional entity types filter when listing",
				items: {
					type: "string"
				},
				type: "array"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_translation_propose = {
	description: "Submit a multilingual translation proposal into the merchant review queue (TranslationProposal status=pending) without overwriting live translations.",
	schema: {
		properties: {
			fields: {
				description: "Translated key-value pairs (e.g. name, title, subtitle, keywords, description, features, content)",
				type: "object"
			},
			lang: {
				description: "Target locale code (e.g. en, fr, de, ja, zh-HK)",
				type: "string"
			},
			pageId: {
				description: "Target entity ID in the current store",
				type: "integer"
			},
			types: {
				description: "Entity type: product, article, category, collection, page, tag, coupon, promotion, locale",
				type: "string"
			}
		},
		required: [
			"types",
			"pageId",
			"lang",
			"fields"
		],
		type: "object"
	},
	scope: "draft"
};
var shopark_wholesale_customer_audit = {
	description: "Approve, reject, or suspend a B2B wholesale buyer application in the current store and optionally assign a wholesale pricing group (requires publish scope).",
	schema: {
		properties: {
			companyId: {
				description: "Optional buyer company ID",
				type: "integer"
			},
			companyRole: {
				description: "Optional company role: buyer | engineer | finance | admin",
				type: "string"
			},
			customerId: {
				description: "WholesaleCustomer record ID in the current store",
				type: "integer"
			},
			groupId: {
				description: "Optional wholesale pricing group ID",
				type: "integer"
			},
			status: {
				description: "Target review status: approved | rejected | suspended",
				type: "string"
			}
		},
		required: [
			"customerId",
			"status"
		],
		type: "object"
	},
	scope: "publish"
};
var shopark_wholesale_customer_list = {
	description: "List B2B wholesale buyer applications and accounts in the current store (strictly PII-redacted: masked email and company summary only).",
	schema: {
		properties: {
			limit: {
				description: "Maximum records to return (1-50, default 20)",
				type: "integer"
			},
			page: {
				description: "Optional 1-based page number (default 1)",
				type: "integer"
			},
			status: {
				description: "Optional status filter: pending | approved | rejected | suspended",
				type: "string"
			}
		},
		type: "object"
	},
	scope: "read"
};
var shopark_wholesale_overview_get = {
	description: "Inspect B2B wholesale program configuration, pricing tiers/groups, buyer company counts, and pending/approved wholesale customer application counts (PII-free).",
	schema: {
		properties: {
		},
		type: "object"
	},
	scope: "read"
};
var test_model_connection = {
	description: "Test AI model channel connectivity and deterministic fallback readiness for the current store.",
	schema: {
		properties: {
		},
		type: "object"
	},
	scope: "read"
};
var test_store_connection = {
	description: "Test storefront domain, payment gateway, and shipping template connectivity for the current store.",
	schema: {
		properties: {
		},
		type: "object"
	},
	scope: "read"
};
const schemas = {
	"commerce.draft.publish": {
	description: "HW-MCP v2.0 canonical commerce tool: submit draft for live publication with publish scope and HMAC confirmationToken gate.",
	schema: {
		properties: {
			confirmationToken: {
				type: "string"
			},
			productIds: {
				items: {
					minimum: 1,
					type: "integer"
				},
				maxItems: 500,
				minItems: 1,
				type: "array",
				uniqueItems: true
			}
		},
		type: "object"
	},
	scope: "publish"
},
	"commerce.elicitation.resolve": {
	description: "HW-MCP v2.0 canonical commerce tool: resolve an elicitation card in-place and immediately chain-reinspect remaining blockers.",
	schema: {
		properties: {
			autoContinue: {
				type: "boolean"
			},
			blockerKey: {
				"enum": [
					"category",
					"pricing",
					"packaging",
					"shipping",
					"attributes",
					"seo"
				],
				type: "string"
			},
			productIds: {
				items: {
					type: "integer"
				},
				type: "array"
			},
			selectedValue: {
			},
			values: {
				type: "object"
			}
		},
		required: [
			"blockerKey"
		],
		type: "object"
	},
	scope: "draft"
},
	"commerce.order.overview": {
	description: "HW-MCP v2.0 canonical commerce tool: inspect store order fulfillment, pending shipments, 7d paid revenue, and after-sales returns.",
	schema: {
		properties: {
			deliveryStatus: {
				type: "integer"
			},
			keyword: {
				type: "string"
			},
			limit: {
				type: "integer"
			},
			page: {
				minimum: 1,
				type: "integer"
			},
			payStatus: {
				type: "integer"
			}
		},
		type: "object"
	},
	scope: "read"
},
	"commerce.product.diagnose_blockers": {
	description: "HW-MCP v2.0 canonical commerce tool: scan draft products for launch blockers and return structured elicitations cards.",
	schema: {
		properties: {
			productIds: {
				items: {
					type: "integer"
				},
				type: "array"
			}
		},
		type: "object"
	},
	scope: "read"
},
	"commerce.product.intake_draft": {
	description: "HW-MCP v2.0 canonical commerce tool: intake a product as a safe draft (status=10) and return structured elicitations cards.",
	schema: {
		properties: {
			costPrice: {
				type: "number"
			},
			description: {
				type: "string"
			},
			linePrice: {
				type: "number"
			},
			price: {
				type: "number"
			},
			prompt: {
				type: "string"
			},
			skuNo: {
				type: "string"
			},
			slug: {
				type: "string"
			},
			sourceUrl: {
				type: "string"
			},
			stock: {
				type: "integer"
			},
			title: {
				type: "string"
			},
			weightGrams: {
				type: "number"
			}
		},
		type: "object"
	},
	scope: "draft"
},
	"commerce.store.status": {
	description: "HW-MCP v2.0 canonical commerce tool: inspect storefront connectivity, domain readiness, currency, and store status.",
	schema: {
		properties: {
		},
		type: "object"
	},
	scope: "read"
},
	diagnose_blockers: diagnose_blockers,
	enqueue_pipeline: enqueue_pipeline,
	explain_blockers: explain_blockers,
	intake_source_product: intake_source_product,
	refresh_and_submit_draft: refresh_and_submit_draft,
	resolve_elicitation: resolve_elicitation,
	retry_failed_tasks: retry_failed_tasks,
	shopark_abandoned_checkout_get: shopark_abandoned_checkout_get,
	shopark_analytics_summary_get: shopark_analytics_summary_get,
	shopark_app_install: shopark_app_install,
	shopark_app_list: shopark_app_list,
	shopark_article_list: shopark_article_list,
	shopark_article_save_draft: shopark_article_save_draft,
	shopark_b2b_webhook_list: shopark_b2b_webhook_list,
	shopark_catalog_item_list: shopark_catalog_item_list,
	shopark_category_list: shopark_category_list,
	shopark_category_save_draft: shopark_category_save_draft,
	shopark_collection_list: shopark_collection_list,
	shopark_collection_save_draft: shopark_collection_save_draft,
	shopark_country_list: shopark_country_list,
	shopark_coupon_save_draft: shopark_coupon_save_draft,
	shopark_customer_summary_get: shopark_customer_summary_get,
	shopark_decor_node_patch: shopark_decor_node_patch,
	shopark_decor_page_get: shopark_decor_page_get,
	shopark_decor_publish: shopark_decor_publish,
	shopark_decor_setup_initialize: shopark_decor_setup_initialize,
	shopark_dispute_list: shopark_dispute_list,
	shopark_domain_add: shopark_domain_add,
	shopark_domain_verify: shopark_domain_verify,
	shopark_draft_delete: shopark_draft_delete,
	shopark_entity_publish: shopark_entity_publish,
	shopark_geo_audit: shopark_geo_audit,
	shopark_health_issue_remediate: shopark_health_issue_remediate,
	shopark_health_issues_list: shopark_health_issues_list,
	shopark_indexnow_push: shopark_indexnow_push,
	shopark_inquiry_follow_draft: shopark_inquiry_follow_draft,
	shopark_inquiry_list: shopark_inquiry_list,
	shopark_inventory_low_stock_list: shopark_inventory_low_stock_list,
	shopark_launch_status_get: shopark_launch_status_get,
	shopark_locale_domain_get: shopark_locale_domain_get,
	shopark_marketing_list: shopark_marketing_list,
	shopark_media_list: shopark_media_list,
	shopark_media_upload: shopark_media_upload,
	shopark_menu_get: shopark_menu_get,
	shopark_menu_save: shopark_menu_save,
	shopark_order_cancel: shopark_order_cancel,
	shopark_order_detail_get: shopark_order_detail_get,
	shopark_order_overview_get: shopark_order_overview_get,
	shopark_order_remark_save: shopark_order_remark_save,
	shopark_order_ship: shopark_order_ship,
	shopark_order_tracking_get: shopark_order_tracking_get,
	shopark_page_list: shopark_page_list,
	shopark_page_save_draft: shopark_page_save_draft,
	shopark_payment_list: shopark_payment_list,
	shopark_payment_status_set: shopark_payment_status_set,
	shopark_policies_setup: shopark_policies_setup,
	shopark_product_price_stock_update: shopark_product_price_stock_update,
	shopark_product_save_draft: shopark_product_save_draft,
	shopark_product_search: shopark_product_search,
	shopark_product_status_set: shopark_product_status_set,
	shopark_product_update_live: shopark_product_update_live,
	shopark_promotion_save_draft: shopark_promotion_save_draft,
	shopark_purchase_save_draft: shopark_purchase_save_draft,
	shopark_quotation_convert_order: shopark_quotation_convert_order,
	shopark_quotation_list: shopark_quotation_list,
	shopark_quotation_save_draft: shopark_quotation_save_draft,
	shopark_quotation_send: shopark_quotation_send,
	shopark_return_address_list: shopark_return_address_list,
	shopark_return_address_save: shopark_return_address_save,
	shopark_return_audit_draft: shopark_return_audit_draft,
	shopark_return_audit_execute: shopark_return_audit_execute,
	shopark_return_list: shopark_return_list,
	shopark_review_list: shopark_review_list,
	shopark_review_reply_draft: shopark_review_reply_draft,
	shopark_search_terms_insight: shopark_search_terms_insight,
	shopark_seo_audit: shopark_seo_audit,
	shopark_shipping_list: shopark_shipping_list,
	shopark_shipping_save_draft: shopark_shipping_save_draft,
	shopark_shipping_status_set: shopark_shipping_status_set,
	shopark_shipping_tax_diagnostic: shopark_shipping_tax_diagnostic,
	shopark_site_seo_save: shopark_site_seo_save,
	shopark_store_profile_get: shopark_store_profile_get,
	shopark_store_setup_save: shopark_store_setup_save,
	shopark_subscriber_stats_get: shopark_subscriber_stats_get,
	shopark_supplier_list: shopark_supplier_list,
	shopark_tag_list: shopark_tag_list,
	shopark_tag_save_draft: shopark_tag_save_draft,
	shopark_theme_apply: shopark_theme_apply,
	shopark_theme_list: shopark_theme_list,
	shopark_theme_private_build: shopark_theme_private_build,
	shopark_theme_private_changeset_save: shopark_theme_private_changeset_save,
	shopark_theme_private_file_read: shopark_theme_private_file_read,
	shopark_theme_private_inspect: shopark_theme_private_inspect,
	shopark_theme_private_preview: shopark_theme_private_preview,
	shopark_theme_private_prune: shopark_theme_private_prune,
	shopark_theme_private_publish: shopark_theme_private_publish,
	shopark_theme_private_rollback: shopark_theme_private_rollback,
	shopark_theme_private_task: shopark_theme_private_task,
	shopark_theme_private_upstream_sync: shopark_theme_private_upstream_sync,
	shopark_theme_private_verify: shopark_theme_private_verify,
	shopark_theme_uninstall: shopark_theme_uninstall,
	shopark_trade_document_export: shopark_trade_document_export,
	shopark_translation_approve: shopark_translation_approve,
	shopark_translation_propose: shopark_translation_propose,
	shopark_wholesale_customer_audit: shopark_wholesale_customer_audit,
	shopark_wholesale_customer_list: shopark_wholesale_customer_list,
	shopark_wholesale_overview_get: shopark_wholesale_overview_get,
	test_model_connection: test_model_connection,
	test_store_connection: test_store_connection
};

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
        unit: { type: "string" },
        extends: { type: "array", items: { type: "object" } },
        trade: { type: "object" }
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
    description: "\u53D7\u63A7\u53D1\u5E03\uFF0820\uFF09\u6216\u4E0B\u7EBF/\u9690\u85CF\uFF0810\uFF0C\u8BC4\u4EF7\u652F\u6301 11\uFF09\u535A\u5BA2\u6587\u7AE0\u3001\u5206\u7C7B\u3001\u96C6\u5408\u3001\u6807\u7B7E\u3001\u81EA\u5B9A\u4E49\u9875\u3001\u4F18\u60E0\u5238\u3001\u4FC3\u9500\u6D3B\u52A8\u3001\u8BC4\u4EF7\u6216\u8BC4\u4EF7\u56DE\u590D\uFF08\u9700 publish \u6743\u9650\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "publish",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        entityType: { type: "string", enum: ["article", "category", "collection", "tag", "page", "coupon", "promotion", "review", "review_reply"] },
        id: { type: "integer" },
        status: { type: "integer", enum: [10, 11, 20] }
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
  // Commerce gap, live product update, theme uninstall & B2B trade MCP tools (12)
  {
    name: "shopark_theme_uninstall",
    title: "Uninstall Inactive Store Theme",
    description: "\u5378\u8F7D\u5F53\u524D SaaS \u5E97\u94FA\u4E2D\u672A\u6FC0\u6D3B\u7684\u5DF2\u5B89\u88C5\u4E3B\u9898\u4EE5\u91CA\u653E\u4E3B\u9898\u5E2D\u4F4D\uFF08\u652F\u6301 dryRun \u9884\u6F14\uFF0C\u9700 publish \u6743\u9650\uFF1B\u4E0D\u53EF\u5378\u8F7D\u5F53\u524D\u6FC0\u6D3B\u4E3B\u9898\uFF09\u3002",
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
    name: "shopark_country_list",
    title: "List Countries & Regions",
    description: "\u68C0\u7D22\u56FD\u5BB6\u4E0E\u5730\u533A\u5217\u8868\uFF08\u542B countryId\u3001ISO2/ISO3\u3001\u533A\u57DF\u4E0E\u9ED8\u8BA4\u5E01\u79CD\uFF09\uFF0C\u7528\u4E8E\u914D\u7F6E\u8FD0\u8D39\u6A21\u677F\u4E0E\u9000\u8D27\u5730\u5740\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        keyword: { type: "string" },
        iso2: { type: "array", items: { type: "string" } },
        region: { type: "string" },
        limit: { type: "integer" }
      }
    }
  },
  {
    name: "shopark_product_update_live",
    title: "Update Live Product Copy & SEO",
    description: "\u5728\u4E0D\u4E2D\u65AD\u5728\u552E\u72B6\u6001\u7684\u524D\u63D0\u4E0B\uFF0C\u53D7\u63A7\u5C40\u90E8\u66F4\u65B0\u5728\u552E\u6216\u8349\u7A3F\u5546\u54C1\u7684\u6807\u9898\u3001\u526F\u6807\u9898\u3001\u5206\u7C7B\u3001SEO\u3001\u5356\u70B9\u3001\u8BE6\u60C5\u3001\u4E3B\u56FE/\u76F8\u518C\u3001\u89C4\u683C\u53C2\u6570\u53CA\u8D38\u6613\u5305\u88C5\u4FE1\u606F\uFF08\u9700 publish \u6743\u9650\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "publish",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        productId: { type: "integer" },
        name: { type: "string" },
        subtitle: { type: "string" },
        categoryId: { type: "integer" },
        attachId: { type: "integer" },
        imageUrls: { type: "array", items: { type: "string" } },
        title: { type: "string" },
        keywords: { type: "string" },
        description: { type: "string" },
        features: { type: "string" },
        content: { type: "string" },
        unit: { type: "string" },
        extends: { type: "array", items: { type: "object" } },
        trade: { type: "object" }
      },
      required: ["productId"]
    }
  },
  {
    name: "shopark_promotion_save_draft",
    title: "Save Automatic Promotion Draft",
    description: "\u521B\u5EFA\u6216\u66F4\u65B0\u6EE1\u51CF/\u6EE1\u6298/\u6EE1\u4EF6\u9636\u68AF\u81EA\u52A8\u4FC3\u9500\u8349\u7A3F\uFF08status=10\uFF0C\u7EDD\u4E0D\u76F4\u63A5\u8986\u5199\u5728\u7EBF\u6D3B\u52A8\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        id: { type: "integer" },
        name: { type: "string" },
        subtitle: { type: "string" },
        slug: { type: "string" },
        discountType: { type: "integer" },
        allowRepeat: { type: "boolean" },
        conditions: { type: "array", items: { type: "object" } },
        productIds: { type: "array", items: { type: "integer" } },
        title: { type: "string" },
        keywords: { type: "string" },
        description: { type: "string" }
      },
      required: ["name", "conditions"]
    }
  },
  {
    name: "shopark_draft_delete",
    title: "Delete Draft Entity",
    description: "\u5220\u9664\u5F53\u524D\u5E97\u94FA\u5185\u6307\u5B9A\u8349\u7A3F\u5B9E\u4F53\uFF08\u4EC5\u9650 status=10\uFF1B\u5DF2\u88AB\u76EE\u5F55\u3001\u62A5\u4EF7\u6216\u8BA2\u5355\u5F15\u7528\u7684\u5546\u54C1\u4E0D\u53EF\u5220\u9664\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        entityType: { type: "string", enum: ["product", "article", "category", "collection", "tag", "page", "coupon", "promotion"] },
        id: { type: "integer" }
      },
      required: ["entityType", "id"]
    }
  },
  {
    name: "shopark_supplier_list",
    title: "List Procurement Suppliers",
    description: "\u67E5\u8BE2\u5F53\u524D\u5E97\u94FA\u5DF2\u914D\u7F6E\u7684\u91C7\u8D2D\u4F9B\u5E94\u5546\u5217\u8868\uFF08\u8131\u654F\u8054\u7CFB\u90AE\u7BB1\u4E0E\u624B\u673A\u53F7\uFF09\uFF0C\u4F9B\u8865\u8D27\u91C7\u8D2D\u8349\u7A3F\u9009\u62E9 supplierId\u3002",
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
    name: "shopark_return_address_list",
    title: "List Return Warehouse Addresses",
    description: "\u5217\u51FA\u5F53\u524D\u5E97\u94FA\u5DF2\u914D\u7F6E\u7684\u9000\u8D27\u4ED3\u5730\u5740\uFF08addressType=20\uFF09\uFF0C\u7528\u4E8E\u5BA1\u6279\u9000\u8D27\u65F6\u9009\u62E9 returnAddressId\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        limit: { type: "integer" }
      }
    }
  },
  {
    name: "shopark_return_address_save",
    title: "Save Return Warehouse Address",
    description: "\u65B0\u589E\u6216\u66F4\u65B0\u5F53\u524D\u5E97\u94FA\u9000\u8D27\u4ED3\u5730\u5740\uFF08addressType=20\uFF09\uFF0C\u7528\u4E8E RMA \u552E\u540E\u9000\u8D27\u5BA1\u6279\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        id: { type: "integer" },
        firstName: { type: "string" },
        lastName: { type: "string" },
        phone: { type: "string" },
        countryId: { type: "integer" },
        countryCode: { type: "string" },
        countryName: { type: "string" },
        stateName: { type: "string" },
        stateCode: { type: "string" },
        cityName: { type: "string" },
        postalCode: { type: "string" },
        address: { type: "string" },
        address2: { type: "string" },
        isDefault: { type: "boolean" }
      },
      required: ["firstName", "countryCode", "cityName", "address"]
    }
  },
  {
    name: "shopark_wholesale_customer_list",
    title: "List B2B Wholesale Customers",
    description: "\u5217\u51FA\u5F53\u524D\u5E97\u94FA B2B \u6279\u53D1\u4E70\u5BB6\u7533\u8BF7\u4E0E\u8D26\u6237\u5217\u8868\uFF08\u4E25\u683C\u8131\u654F PII\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        status: { type: "string", enum: ["pending", "approved", "rejected", "suspended"] },
        limit: { type: "integer" }
      }
    }
  },
  {
    name: "shopark_wholesale_customer_audit",
    title: "Audit B2B Wholesale Customer",
    description: "\u5BA1\u6838\u901A\u8FC7\u3001\u62D2\u7EDD\u6216\u505C\u7528\u5F53\u524D\u5E97\u94FA B2B \u6279\u53D1\u4E70\u5BB6\u7533\u8BF7\uFF0C\u5E76\u53EF\u9009\u5206\u914D\u6279\u53D1\u4EF7\u683C\u7EC4\u4E0E\u4F01\u4E1A\u89D2\u8272\uFF08\u9700 publish \u6743\u9650\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "publish",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        customerId: { type: "integer" },
        status: { type: "string", enum: ["approved", "rejected", "suspended"] },
        groupId: { type: "integer" },
        companyId: { type: "integer" },
        companyRole: { type: "string", enum: ["buyer", "engineer", "finance", "admin"] }
      },
      required: ["customerId", "status"]
    }
  },
  {
    name: "shopark_catalog_item_list",
    title: "List B2B Sourcing Catalog Items",
    description: "\u6309\u5B89\u5168\u767D\u540D\u5355\u5B57\u6BB5\u5217\u51FA\u5F53\u524D\u5E97\u94FA B2B \u9009\u54C1\u8D44\u6599\u5E93\u6761\u76EE\uFF08\u7EDD\u4E0D\u66B4\u9732\u51FA\u5382\u6210\u672C\u3001\u4F9B\u5E94\u5546\u7F16\u53F7\u4E0E\u5185\u90E8\u53C2\u8003\u7801\uFF09\u3002",
    requiredScope: "mcp:tools",
    storeScope: "read",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        keyword: { type: "string" },
        category: { type: "string" },
        material: { type: "string" },
        color: { type: "string" },
        status: { type: "integer", enum: [10, 20, 30] },
        publishedOnly: { type: "boolean" },
        limit: { type: "integer" }
      }
    }
  },
  {
    name: "shopark_trade_document_export",
    title: "Export B2B Trade Document PDF",
    description: "\u901A\u8FC7\u5DF2\u5B89\u88C5\u7684 Pdf \u5E94\u7528\u5165\u961F\u5BFC\u51FA\u62A5\u4EF7\u5355\u76EE\u5F55\u3001\u5F62\u5F0F\u53D1\u7968\uFF08PI\uFF09\u3001\u5546\u4E1A\u53D1\u7968\uFF08CI\uFF09\u6216\u88C5\u7BB1\u5355\uFF08PL\uFF09PDF \u4EFB\u52A1\u5E76\u8FD4\u56DE\u540E\u53F0\u4E0B\u8F7D\u94FE\u63A5\u3002",
    requiredScope: "mcp:tools",
    storeScope: "draft",
    inputSchema: {
      type: "object",
      properties: {
        storeId: STORE_ID_PROP,
        docType: { type: "string", enum: ["quotation", "pi", "ci", "pl"] },
        sourceType: { type: "string", enum: ["quotation", "order"] },
        id: { type: "integer" }
      },
      required: ["docType", "id"]
    }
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

const metadata = new Map(SHOPARK_LIVE_STORE_MCP_TOOLS.map((spec) => [spec.name, spec]));
const storeId = { type: "integer", minimum: 1, description: "\u5DF2\u6388\u6743\u5E97\u94FA ID\uFF0C\u5FC5\u987B\u4E0E\u5F53\u524D\u5E97\u94FA\u4E00\u81F4" };
const storeTools = Object.entries(schemas).map(([name, entry]) => {
  const local = metadata.get(name);
  if (!local && name.startsWith("shopark_")) throw new Error(`Missing ShopArk gateway metadata: ${name}`);
  const input = entry.schema;
  return {
    name,
    title: (local == null ? void 0 : local.title) || name,
    description: entry.description,
    requiredScope: (local == null ? void 0 : local.requiredScope) || "mcp:tools",
    storeScope: entry.scope,
    inputSchema: { ...input, properties: { ...input.properties, storeId } }
  };
});
const uuid = { type: "string", format: "uuid", description: "\u6BCF\u6B21\u65B0\u5EFA\u4F7F\u7528\u552F\u4E00 UUID\uFF0C\u540C\u4E00\u6B21\u91CD\u8BD5\u5FC5\u987B\u590D\u7528\u539F\u503C" };
const fields = {
  name: { type: "string" },
  categoryId: { type: "integer", minimum: 1 },
  currency: { type: "string" },
  lang: { type: "string", enum: ["en", "zh", "zh-HK", "ru", "id"] },
  timezone: { type: "string", description: "IANA\uFF0C\u5982 America/New_York" },
  domain: { type: "string", description: "\u53EF\u9009\u5B50\u57DF\u540D\u524D\u7F00" }
};
const platformTools = SHOPARK_PLATFORM_MCP_TOOLS.map((spec) => {
  const schema = spec.inputSchema;
  if (spec.name === "shopark_store_create") return { ...spec, inputSchema: {
    ...schema,
    properties: { ...fields, subscriptionId: schema.properties.subscriptionId, requestId: uuid },
    required: ["name", "categoryId", "requestId"]
  } };
  if (spec.name === "shopark_launch_start") return {
    ...spec,
    description: "\u65B0\u5E97\u4F20 mode=create\u3001store\u3001brief\uFF08\u53EF\u542B theme\uFF09\u548C\u5E42\u7B49 requestId\u3002\u5DF2\u6709\u5E97\u4F20 mode=existing\u3001brief \u4E0E\u786E\u8BA4\u7684 scope\u3002\u8FD4\u56DE\u4F1A\u8BDD ID\uFF0C\u8FDB\u5EA6\u7528 launch_status\uFF0C\u540E\u53F0\u94FE\u63A5\u6309\u9700\u7528 store_admin_url\u3002",
    inputSchema: { ...schema, properties: {
      ...schema.properties,
      store: { type: "object", properties: fields, required: ["name", "categoryId"] },
      requestId: uuid
    } }
  };
  if (spec.name === "shopark_launch_status") return {
    ...spec,
    description: "\u53EA\u8BFB\u67E5\u8BE2\u6307\u5B9A\u5E97\u94FA\u5EFA\u5E97\u4F1A\u8BDD\u8FDB\u5EA6\u3002\u5931\u8D25\u65F6\u5148\u62A5\u544A\u539F\u56E0\uFF0C\u4E0D\u81EA\u52A8\u91CD\u5EFA\u6216\u53D1\u5E03\u3002",
    inputSchema: { ...schema, properties: { storeId, targetStoreId: schema.properties.targetStoreId, sessionId: schema.properties.sessionId } }
  };
  return spec;
});
function targetStore(args, header) {
  var _a, _b;
  const raw = Array.isArray(header) ? header[0] : header;
  const id = (_b = (_a = args.storeId) != null ? _a : args.targetStoreId) != null ? _b : raw;
  if (id == null || id === "" && args.storeId == null && args.targetStoreId == null) return void 0;
  if (!["string", "number"].includes(typeof id) || !/^\d+$/.test(String(id)) || !Number.isSafeInteger(Number(id)) || Number(id) <= 0 || raw != null && raw !== "" && Number(raw) !== Number(id) || args.targetStoreId != null && Number(args.targetStoreId) !== Number(id)) {
    throw new Error("STORE_MISMATCH: \u5F53\u524D\u6388\u6743\u4E0E\u76EE\u6807\u5E97\u94FA\u4E0D\u4E00\u81F4");
  }
  return Number(id);
}
function storeArguments(name, args) {
  const data = { ...args };
  delete data.storeId;
  delete data.targetStoreId;
  if (name === "refresh_and_submit_draft" || name === "commerce.draft.publish") {
    const ids = data.productIds;
    if (!Array.isArray(ids) || !ids.length || ids.length > 500 || ids.some((id) => !Number.isSafeInteger(id) || id < 1) || new Set(ids).size !== ids.length) {
      throw new Error("\u8BF7\u5148\u9009\u62E9\u672C\u5E97 1\u2013500 \u4E2A\u5177\u4F53\u8349\u7A3F ID\uFF0C\u518D\u9010\u6279\u5BA1\u6279\u3002");
    }
    if (data.scope && data.scope !== "products") throw new Error("\u5546\u54C1\u4E0A\u67B6\u4E0D\u5305\u542B\u88C5\u4FEE\u53D1\u5E03");
  } else delete data.confirmationToken;
  return data;
}
function requiredStoreScope(spec, args) {
  if (spec.name === "shopark_decor_node_patch" && args.publish === true) return "publish";
  if (spec.name === "shopark_decor_setup_initialize" && args.dryRun === false) return "publish";
  if (spec.name === "shopark_translation_approve") {
    return args.listOnly !== true && Array.isArray(args.ids) && args.ids.length ? "publish" : "read";
  }
  return spec.storeScope || "read";
}
async function allOwnedStores(first, next) {
  const rows = [...first.list];
  const seen = new Set(rows.map((row) => row.id));
  if (!Number.isSafeInteger(first.total) || seen.size !== rows.length || first.total < rows.length || first.total > 5e3) throw new Error("Store list inconsistent or too large");
  for (let page = 2; rows.length < first.total; page++) {
    const result = await next(page);
    if (!result.list.length || result.total !== first.total || result.list.length + rows.length > first.total) throw new Error("Store list changed");
    for (const item of result.list) {
      if (seen.has(item.id)) throw new Error("Duplicate store page");
      seen.add(item.id);
      rows.push(item);
    }
  }
  return rows;
}

export { allOwnedStores, platformTools, requiredStoreScope, storeArguments, storeTools, targetStore };
//# sourceMappingURL=work-gateway.mjs.map
