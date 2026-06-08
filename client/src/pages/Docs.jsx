import React, { useMemo, useState } from "react";
import { Navigate, NavLink, useParams } from "react-router-dom";
import Button from "../components/ui/Button";
import * as Icons from "../components/ui/Icons";
import "../styles/docs.css";

const sidebarGroups = [
  {
    title: "Start with AYD",
    links: [
      { label: "Introduction", slug: "introduction" },
      { label: "Create workspace", slug: "create-workspace" },
      { label: "Connect your app", slug: "connect-your-app" },
      { label: "Search everything", slug: "search-everything" },
    ],
  },
  {
    title: "Build",
    links: [
      { label: "Tables", slug: "tables" },
      { label: "Insert data", slug: "insert-data" },
      { label: "API keys", slug: "api-keys" },
      { label: "Filters", slug: "filters" },
    ],
  },
  {
    title: "Operate",
    links: [
      { label: "Security", slug: "security" },
      { label: "Workspaces", slug: "workspaces" },
      { label: "Limits", slug: "limits" },
      { label: "Troubleshooting", slug: "troubleshooting" },
    ],
  },
];

const docPages = {
  introduction: {
    eyebrow: "Start here",
    title: "AYD documentation",
    description:
      "AYD is a powerful, secure data platform designed to help developers build production-grade applications with isolated workspaces, flexible data insertion, and intelligent search capabilities. Whether you're building a SaaS platform, managing customer data, or creating a complex data-driven application, AYD provides a clean API to organize, store, and search your data with enterprise-level security and performance.",
    visual: "quickstart.sh",
    command: `# Initialize your AYD workspace
workspace="storefront_live"
table="products"
query="wireless keyboard"

# AYD provides a unified interface for:
# - Creating isolated workspaces for different environments
# - Defining and managing data tables
# - Performing fast, intelligent searches across all tables`,
    steps: [
      [
        "Create a workspace",
        "Use the dashboard or API to create a clean, isolated boundary for a product, client, or environment. Workspaces act as the top-level container for all your data, ensuring complete separation between different projects, customers, or environments. This isolation is critical for security and data governance.",
      ],
      [
        "Add structured tables",
        "Model your data by creating well-organized tables that reflect your business entities. Define tables for products, customers, orders, and other key entities. AYD automatically handles the underlying schema while keeping your data structure flexible and predictable for your application developers.",
      ],
      [
        "Connect securely",
        "Use JWT-based dashboard sessions for authenticated users and revocable API keys for backend services, scheduled jobs, and autonomous agents. AYD handles all authentication and authorization, so you can focus on building features instead of managing complex security infrastructure.",
      ],
      [
        "Search everything",
        "Send a single query to AYD's global search and receive ranked, relevant results across every table in your workspace. Our intelligent search engine understands context, handles typos, and returns the most relevant results first—all powered by advanced ranking algorithms.",
      ],
    ],
  },
  "create-workspace": {
    eyebrow: "Quickstart",
    title: "Create a workspace",
    description:
      "A workspace is the fundamental organizational unit in AYD—the top-level container that defines the boundary for your schemas, records, search indexes, and API access. Each workspace operates completely independently, with its own data, security policies, and API keys. Workspaces let you cleanly separate development from production, manage multi-tenant applications, and organize data by project or customer with complete isolation and security.",
    visual: "workspace.json",
    command: `# Create a new workspace via API
# This endpoint accepts a workspace name and creates
# a new isolated data container for your application

POST /api/crud/createWorkspace

{
  "workspaceName": "storefront_live",
  "description": "Production workspace for the main storefront",
  "environment": "production"
}

# Response includes:
# - workspaceId: Unique identifier for this workspace
# - createdAt: Timestamp when workspace was created
# - status: Current status of the workspace`,
    steps: [
      [
        "Choose a clear, descriptive name",
        "Use naming conventions that reflect environment and purpose: storefront_live, acme_customer_staging, project_development. Good names make it easy for your team to understand the purpose and scope of each workspace at a glance.",
      ],
      [
        "Create from dashboard",
        "Use the AYD dashboard when you want visual confirmation, want to manage workspace settings, or prefer a graphical interface. The dashboard also provides real-time monitoring of workspace usage and activity.",
      ],
      [
        "Create from API",
        "Use the programmatic API when you need to provision workspaces automatically during onboarding flows, deployments, or for infrastructure-as-code setups. This approach scales well for multi-tenant applications.",
      ],
      [
        "Save and secure the workspace ID",
        "Store the workspace ID in your environment variables or configuration management system. Every single operation—inserting data, searching, managing tables, and authenticating—depends on passing the correct workspace ID. Treat it like a sensitive credential.",
      ],
    ],
  },
  "connect-your-app": {
    eyebrow: "Integration",
    title: "Connect your app",
    description:
      "Connect frontend applications, backend services, internal tools, and AI agents to AYD with clear, predictable authentication patterns. AYD supports multiple authentication methods designed for different use cases: JWT tokens for interactive user sessions, API keys for server-to-server communication, and workspace-scoped access controls for granular permissions. Each method is optimized for security, ease of use, and production reliability.",
    visual: "auth-flow.txt",
    command: `# Example headers for different authentication scenarios

# For interactive dashboard users - use JWT tokens
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
workspaceId: ws_live_29a

# For backend services and servers - use API keys
x-api-key: ayd_live_sk_1a2b3c4d5e6f7g8h9i0j
workspaceId: ws_live_29a

# For scheduled jobs and batch operations
x-api-key: ayd_live_sk_batch_operation
workspaceId: ws_live_29a

# Required headers for all requests:
# Content-Type: application/json
# Accept: application/json`,
    steps: [
      [
        "Use JWT tokens for interactive users",
        "When users authenticate through your dashboard, issue JWT tokens that grant access to AYD. These tokens represent authenticated user sessions and automatically expire, providing secure temporary access. The dashboard UI automatically manages token refresh.",
      ],
      [
        "Use API keys for system-to-system communication",
        "Backend services, scheduled jobs, and autonomous agents should use long-lived but revocable API keys. Each integration gets its own key, allowing you to monitor, audit, and revoke access independently for different services.",
      ],
      [
        "Keep API keys server-side only",
        "Never expose service keys in JavaScript bundles, mobile apps, or any client-side code. API keys should only be stored in secure server environments, environment variables, or secret management systems like HashiCorp Vault or AWS Secrets Manager.",
      ],
      [
        "Test connectivity with a simple operation first",
        "Before implementing complex workflows, make a simple read or search request to verify that your authentication is working correctly. This catches configuration errors early and confirms your environment variables are set properly.",
      ],
    ],
  },
  "search-everything": {
    eyebrow: "Search",
    title: "Search everything",
    description:
      "Global search is AYD's most powerful feature—it lets your app query across all tables simultaneously using natural language, smart filters, and intelligent result ranking. Instead of writing separate queries for each table, send one search request and get back ranked results from products, customers, orders, and any other tables in your workspace. The search engine understands context, handles typos gracefully, and returns results sorted by relevance.",
    visual: "search-request.json",
    command: `# Global search - query across all tables at once
# Perfect for building search features, autocomplete, 
# and discovery experiences in your app

POST /api/search/globalSearch
Authorization: Bearer <jwt>
Content-Type: application/json

{
  "query": "wireless keyboard",           // User's search phrase
  "workspaceId": "ws_live_29a",          // Workspace to search in
  "limit": 10,                            // Maximum results to return
  "offset": 0,                            // Pagination offset
  "tables": ["products", "reviews"],      // Optional: limit to specific tables
  "filters": {                             // Optional: apply additional filters
    "category": "electronics",
    "price": { "between": [40, 200] }
  },
  "sortBy": "relevance"                   // Sort by relevance or date
}

// Response structure:
// {
//   "results": [
//     {
//       "table": "products",
//       "id": "prod_123",
//       "data": { "name": "Wireless Keyboard", "price": 79.99 },
//       "relevanceScore": 0.95
//     }
//   ],
//   "total": 42,
//   "hasMore": true
// }`,
    steps: [
      [
        "Use natural, user-friendly search phrases",
        'Search for the exact phrase a real user would type into your search box—"wireless keyboard" or "blue water bottle"—not internal database codes or abbreviations. AYD\'s engine understands context and intent, not just exact matches.',
      ],
      [
        "Always specify the workspace ID",
        "Pass the workspace ID to ensure results are isolated to the correct workspace and user. This is critical for security and prevents data leakage between different applications or customers.",
      ],
      [
        "Optimize result limits for your use case",
        "Use limit: 5-10 for real-time search UI to keep responses fast and latency low. Use limit: 100-500 for background batch operations, exports, and analytics where speed is less critical than completeness.",
      ],
      [
        "Combine search with filters for precision",
        'Use global search to find relevant results by meaning, then apply filters to narrow the results. For example, search for "keyboard" then filter by category="electronics" and price between 50-150. This two-step approach gives users both discovery and control.',
      ],
    ],
  },
  tables: {
    eyebrow: "Build",
    title: "Tables",
    description:
      "Tables are the core organizational structure in AYD—they give your data stable, predictable schema while keeping search flexible and powerful. Each table represents a business entity like products, customers, orders, or comments. AYD automatically handles indexing, validation, and search optimization for each table, so your application can focus on features instead of infrastructure. Tables can have flexible fields and handle various data types including strings, numbers, dates, and nested objects.",
    visual: "products.table",
    command: `# Define your data structure with clear, descriptive table names
# AYD supports flexible schemas - add fields as needed

TABLE: products
  name: string              // Product display name
  category: string          // Product category
  price: number             // Current price in USD
  stock: number             // Available quantity
  description: string       // Detailed product description
  metadata: object          // Flexible field for custom attributes
  createdAt: date          // When product was added
  updatedAt: date          // Last modification timestamp

TABLE: customers
  email: string            // Unique customer email
  firstName: string        // Customer first name
  lastName: string         // Customer last name
  phone: string           // Contact phone number
  status: string          // active, inactive, suspended
  customerId: string      // External CRM ID
  tags: array             // Custom tags for grouping

TABLE: orders
  orderId: string         // Unique order identifier
  customerId: string      // Link to customer
  items: array            // Array of order items
  total: number          // Order total amount
  status: string         // pending, shipped, delivered
  createdAt: date        // Order creation date`,
    steps: [
      [
        "Use clear, descriptive table and field names",
        'Choose names like "products", "customers", "orders", "reviews" instead of abbreviations like "prod", "cust", "ord". Clear names help frontend developers, data analysts, and API consumers understand your data model instantly without needing documentation.',
      ],
      [
        "Keep field names consistent and predictable",
        "Use consistent naming conventions: camelCase, snake_case, or PascalCase—but pick one and stick with it. Use intuitive names that reflect the data they contain. Avoid overly complex or cryptic field names that require constant context switching.",
      ],
      [
        "Group related records into separate tables",
        "Create separate tables when entities have different lifecycles, access patterns, or search requirements. For example, use separate tables for products and product_reviews even though they're related, because they have different security needs and search patterns.",
      ],
      [
        "Document field purposes and constraints",
        "Record which fields are searchable by the global search engine, which fields are filterable, which fields are indexed for performance, and which fields contain sensitive data. This documentation helps teams use your tables effectively and safely.",
      ],
    ],
  },
  "insert-data": {
    eyebrow: "Build",
    title: "Insert data",
    description:
      "Insert records into your AYD tables from your application, admin workflows, data imports, or backend services. AYD supports both single-record inserts for real-time operations and batch inserts for bulk imports. The insert API is optimized for performance, with automatic indexing and search optimization happening behind the scenes. Each insert is immediately searchable and available through global search.",
    visual: "insert-request.json",
    command: `# Insert single or multiple records into a table
# Records are immediately indexed and searchable

POST /api/crud/insertData
x-api-key: ayd_live_sk_1a2b3c4d5e6f7g8h9i0j
Content-Type: application/json

{
  "workspaceId": "ws_live_29a",
  "tableName": "products",
  "data": [
    {
      "name": "Wireless Mechanical Keyboard",
      "category": "Electronics",
      "price": 129.99,
      "stock": 45,
      "description": "Premium RGB mechanical keyboard with Cherry MX switches",
      "externalId": "stripe_prod_123",  // Track external IDs
      "metadata": {
        "supplier": "TechCorp",
        "sku": "KBD-WM-RGB-001"
      }
    },
    {
      "name": "USB-C Cable",
      "category": "Accessories",
      "price": 14.99,
      "stock": 200,
      "description": "High-speed USB-C to USB-A 3.1 cable"
    }
  ]
}

// Response:
// {
//   "insertedCount": 2,
//   "ids": ["prod_1", "prod_2"],
//   "message": "Records inserted successfully"
// }`,
    steps: [
      [
        "Validate data quality before inserting",
        "Perform validation in your application before sending data to AYD. Check that required fields are present, data types are correct, and values are within expected ranges. This prevents storing invalid data and keeps your search index clean and accurate.",
      ],
      [
        "Batch related records together",
        "When importing data from external systems, group related records into single API calls. This improves performance, makes error handling easier, and maintains data consistency. Typical batch sizes are 50-500 records depending on record size and network latency.",
      ],
      [
        "Maintain traceable external IDs",
        'Store external identifiers in a field like "externalId" when data comes from Stripe, Shopify, your CRM, or other external systems. This creates a bridge between AYD\'s ID system and your external systems, making it easy to keep data in sync and debug issues.',
      ],
      [
        "Test and verify search visibility",
        "After inserting records, run a test search query to confirm that new records appear in results with the correct ranking and relevance. This catches indexing issues early and ensures users will find the data you just inserted.",
      ],
    ],
  },
  "api-keys": {
    eyebrow: "Security",
    title: "API keys",
    description:
      "API keys are long-lived credentials for programmatic access to AYD from backend services, scheduled jobs, autonomous agents, and third-party integrations. Unlike JWT tokens which represent individual user sessions, API keys represent applications or services. AYD lets you create, rotate, and revoke API keys independently for each integration, giving you fine-grained access control and audit trails for security and compliance.",
    visual: "key-policy.txt",
    command: `# API Key Management Strategy

# 1. Create keys per integration/service
x-api-key: ayd_live_sk_production_api
Purpose: Main production backend service
Scope: workspace_production
Permissions: read, write, search
Rotation: Every 90 days

# 2. Separate key for background jobs
x-api-key: ayd_live_sk_batch_import
Purpose: Daily data import jobs
Scope: workspace_production
Permissions: write (append only)
Rotation: Every 180 days

# 3. Key for third-party integrations
x-api-key: ayd_live_sk_zapier_webhook
Purpose: Zapier automation
Scope: workspace_production
Permissions: read, search
Rotation: Every 365 days

# Never hard-code keys in source code
# Store in environment variables or secret manager:
# EXPORT AYD_API_KEY=ayd_live_sk_production_api`,
    steps: [
      [
        "Create individual API keys for each service",
        "Rather than sharing a single key across your entire infrastructure, create separate keys for your backend service, background jobs, external webhooks, and each third-party integration. This approach lets you revoke compromised keys without disrupting everything.",
      ],
      [
        "Store keys securely outside of code",
        "Never commit API keys to version control, Docker images, or configuration files. Use environment variables in production, secret management systems like AWS Secrets Manager or HashiCorp Vault for deployments, and local .env files (in .gitignore) for development.",
      ],
      [
        "Rotate keys on a regular schedule",
        "Establish a key rotation policy—typically every 90-180 days—and rotate keys deliberately when ownership changes or when crossing deployment boundaries (dev to staging, staging to production). Old keys should be marked as deprecated before being revoked.",
      ],
      [
        "Audit and revoke unused keys",
        "Regularly review your active keys in the AYD dashboard. Revoke keys for old experiments, deprecated integrations, and services that are no longer running. Keep an audit log of which keys were active when, for security investigations and compliance.",
      ],
    ],
  },
  filters: {
    eyebrow: "Search",
    title: "Filters",
    description:
      'Filters let you narrow and refine global search results by specific field values, ranges, and conditions. While global search finds relevant results by meaning and context, filters provide precise control over which records are returned. Combine search with filters to build powerful discovery experiences—search for "keyboard" to find results by meaning, then let users filter by price range, brand, or availability to find exactly what they need.',
    visual: "filters.json",
    command: `# Combine global search with filters for refined results
# This example searches for "keyboard" but narrows results
# by category, price range, and availability

POST /api/search/globalSearch
x-api-key: ayd_live_sk_production_api

{
  "query": "mechanical keyboard",
  "workspaceId": "ws_live_29a",
  "limit": 20,
  "filters": {
    // String equality filter
    "category": "electronics",
    
    // Range filter for numeric values
    "price": { 
      "between": [50, 200]  // Min and max price
    },
    
    // Less than / Greater than filters
    "stock": { "greaterThan": 0 },
    
    // Multiple values (OR logic)
    "brand": ["Corsair", "Razer", "Logitech"],
    
    // Date range filter
    "createdAt": {
      "after": "2024-01-01",
      "before": "2024-12-31"
    },
    
    // Exact match with null checks
    "inStock": true
  }
}

// Filters are applied AFTER relevance search
// So results are both relevant AND meet filter criteria`,
    steps: [
      [
        "Use filters to refine after search finds intent",
        'Let global search identify what users are looking for by meaning ("gaming keyboard"), then apply filters to narrow by specific attributes (price, brand, stock status). This two-step approach gives best of both worlds: semantic understanding plus precise control.',
      ],
      [
        "Expose filter UI controls that users understand",
        "Use dropdown selects for categories, price range sliders for numeric values, checkboxes for status fields, and date pickers for date ranges. Match filter UI to the data type, so users intuitively understand how to interact with each filter.",
      ],
      [
        "Avoid hidden complexity and invisible filters",
        "Don't apply filters silently without showing users. If results are filtered by region, inventory location, or permission level, make that visible. Transparent filtering builds trust and prevents user confusion when they don't find expected results.",
      ],
      [
        "Track and monitor empty result states",
        "When filter combinations produce zero results, log this event and analyze patterns. Empty results indicate potential issues with filter defaults, confusing UI, or unrealistic filter combinations. Use this data to improve search defaults and UX.",
      ],
    ],
  },
  security: {
    eyebrow: "Operate",
    title: "Security",
    description:
      "Security in AYD is built on clear principles: workspace isolation prevents data leakage between applications, authentication methods match use cases (JWT for users, API keys for systems), and audit trails provide visibility. AYD implements defense-in-depth with encrypted connections, secure credential storage, and fine-grained access controls. By following AYD's security best practices, you can build applications that are secure by default and maintainable at scale.",
    visual: "security-checklist.txt",
    command: `# AYD Security Best Practices Checklist

☐ WORKSPACE ISOLATION
  - Use separate workspaces for dev, staging, production
  - Use separate workspaces for different customers/tenants
  - Never share workspace IDs across security boundaries

☐ AUTHENTICATION STRATEGY
  - Dashboard users → JWT tokens (short-lived)
  - Backend services → API keys (revocable, tracked)
  - Scheduled jobs → Separate API key from service key
  - Third-party integrations → Limited-scope API keys

☐ CREDENTIAL MANAGEMENT
  - Store API keys in secure secret manager
  - Use environment variables, never commit to code
  - Rotate keys regularly (every 90-180 days)
  - Revoke keys when services are decommissioned

☐ PRE-LAUNCH SECURITY AUDIT
  - Verify workspace boundaries are correct
  - Test that users only access intended workspaces
  - Audit active API keys and integrations
  - Review access logs for suspicious patterns

☐ INCIDENT RESPONSE PLAN
  - Know how to revoke compromised keys instantly
  - Have rollback plan if infrastructure is breached
  - Keep list of all active integrations and services
  - Document escalation contacts for security issues`,
    steps: [
      [
        "Scope every API request with workspace ID",
        "Make the workspace ID a required parameter in every data, search, and table operation. The workspace ID is the primary security boundary in AYD—it ensures requests only access data they're authorized for and prevents cross-contamination between customers.",
      ],
      [
        "Use separate authentication for users vs. systems",
        "Authenticate interactive users with JWT tokens from your login system. Authenticate backend services, jobs, and integrations with API keys. These different methods have different security properties: tokens are short-lived and tied to user identity, while keys are long-lived and tied to service identity.",
      ],
      [
        "Audit integrations and API keys before launch",
        "Before going live, review which API keys exist, what they access, and which services use them. Disable or revoke keys that are no longer needed. Enable audit logging to track API key usage and investigate anomalies.",
      ],
      [
        "Build incident response into your operations",
        "Know exactly how to revoke a compromised API key, disable a rogue integration, and audit what data was accessed. Have documented procedures for security incidents—who to contact, how to investigate, and how to communicate with affected customers.",
      ],
    ],
  },
  workspaces: {
    eyebrow: "Operate",
    title: "Workspaces",
    description:
      "Workspaces are the organizational container for your data in AYD. They keep development separate from production, isolate customer data in multi-tenant applications, and provide clear boundaries for access control and security. A well-organized workspace strategy makes it easy to test changes safely, debug production issues in isolation, manage multiple customers independently, and scale operations without creating security risks or operational chaos.",
    visual: "workspace-map.txt",
    command: `# Workspace Organization Strategy

# 1. Environment-based workspaces
development_app              // For local testing and experiments
staging_app                  // Pre-production testing environment  
production_app               // Live customer data

# 2. Multi-tenant workspace strategy (SaaS)
customer_acme_prod           // Acme Corp's production data
customer_acme_staging        // Acme's staging/testing data
customer_techcorp_prod       // TechCorp's production data
customer_techcorp_staging    // TechCorp's staging data

# 3. Project/feature-based workspaces
project_redesign_v2          // New feature development
project_mobile_app           // Mobile app backend
project_analytics            // Analytics and reporting

# 4. Naming conventions for clarity
# Format: {environment}_{project}_{customer}
# Examples:
staging_search_internal      // Staging search feature, internal
production_search_acme       // Production search feature, Acme customer
development_checkout_all     // Development checkout feature, all customers

# Workspace lifecycle management:
# - Create: When starting new development or onboarding customer
# - Maintain: Regular backups, key rotation, access reviews
# - Archive: When feature/customer is deprecated but might need history
# - Delete: After retention period, if data has been archived`,
    steps: [
      [
        "Separate environments with distinct workspaces",
        "Create a workspace for development (where you test new code), staging (where you do pre-release testing), and production (where real users access data). This separation prevents bugs in development from affecting real customers and makes it easy to test infrastructure changes safely.",
      ],
      [
        "Create separate workspaces for each customer in multi-tenant apps",
        "If you're building a SaaS platform serving multiple customers, create a workspace per customer. This provides complete data isolation—a security breach or bug in one customer's workspace won't affect other customers, and you can apply customer-specific configurations independently.",
      ],
      [
        "Use consistent workspace naming conventions",
        "Adopt a naming pattern your team recognizes instantly: include environment (dev/staging/prod), project/feature name, and customer if applicable. Good naming prevents mistakes when selecting the wrong workspace and makes it easy to navigate the dashboard.",
      ],
      [
        "Archive and clean up experimental workspaces",
        "After prototypes and experiments are done, archive or delete their workspaces. This keeps your workspace list clean, reduces billing for unused resources, and prevents accidental data usage by old code that's still deployed but inactive.",
      ],
    ],
  },
  limits: {
    eyebrow: "Operate",
    title: "Limits",
    description:
      "AYD has sensible limits designed to ensure reliability and predictable performance for all users. These limits cover request payloads, result sizes, and rate limiting. Understanding and designing around these limits helps you build fast, reliable applications. Most limits are generous enough for typical use cases, and most applications operate well within them. When you approach limits, it usually indicates an opportunity to improve your data model or query strategy.",
    visual: "limits.txt",
    command: `# AYD Service Limits and Performance Guidelines

# SEARCH OPERATIONS
searchLimit: 1000            // Max results per search request
searchTimeout: 30 seconds    // Max time for search to complete
queryComplexity: low         // Keep filters/conditions reasonable

// Best practice: Use limit 10-50 for interactive UI
// Background exports/analytics: Up to 500-1000

# INSERT OPERATIONS
batchSize: 10000            // Max records per insert batch
payloadSize: 50MB           // Max total request size
recordSize: 1MB             // Max size per individual record

// Best practice: Insert 100-500 records at a time
// Too small = many requests, too large = long retry times

# WORKSPACE OPERATIONS
maxTablesPerWorkspace: 100  // Tables per workspace
maxFieldsPerTable: 200      // Fields per table
maxWorkspaces: 1000         // Workspaces per account

# RATE LIMITING
Standard: 1000 requests/minute
Burst: Up to 2000 requests over short periods
Backoff: Implement exponential backoff on 429 responses

# STORAGE & RETENTION
maxDataPerWorkspace: Unlimited
Backups: Daily backups retained for 30 days
Retention: Data persists until you delete or workspace expires`,
    steps: [
      [
        "Keep individual search results small for responsive UX",
        "Request only the results you'll display immediately—typically 10-30 for paginated UI. Don't request 1000 results when you'll only show 10. This keeps response times fast and provides responsive user experience. Use pagination or infinite scroll for additional results.",
      ],
      [
        "Batch insert records thoughtfully",
        "For bulk imports, send records in batches of 100-500. Larger batches (up to 10K) are fine for reliable networks, but smaller batches are easier to retry if something fails. Very large batches timeout more easily and provide less useful error messages when things go wrong.",
      ],
      [
        "Make long operations visible to users",
        "Use loading spinners, progress bars, or status messages for operations that take more than a second. Users are patient with long operations if they know something is happening. They get frustrated with operations that appear frozen.",
      ],
      [
        "Build robust retry logic into your clients",
        "Network calls can fail for temporary reasons (network blips, server restarting). Design your client to retry safe operations (reads, searches) automatically with exponential backoff. For writes, check if the operation succeeded on retry before retrying. Report persistent failures clearly to users.",
      ],
    ],
  },
  troubleshooting: {
    eyebrow: "Support",
    title: "Troubleshooting",
    description:
      "When an AYD request fails or behaves unexpectedly, follow this systematic troubleshooting checklist to identify the root cause. Most issues fall into a few categories: authentication errors, workspace mismatches, payload validation errors, or logic errors in queries. By checking each item methodically, you can narrow down where the problem is and fix it quickly. AYD's error messages are designed to be helpful—read them carefully for clues.",
    visual: "debug-flow.txt",
    command: `# Systematic Troubleshooting Checklist

ISSUE: API returns 401 Unauthorized

☐ Check authentication token/key
  - Verify JWT is not expired: jwt.io to decode
  - Verify API key exists in dashboard: AYD Console
  - Verify key hasn't been revoked
  - Confirm Authorization header format is correct
    Header: Authorization: Bearer <jwt>
    Or: x-api-key: <api_key>

☐ Check workspace ID
  - Verify workspace ID is passed in request
  - Verify workspace ID matches your target
  - Most missing data issues: wrong workspace ID
  - Double-check workspace name in dashboard

ISSUE: Search returns empty results

☐ Verify data was inserted
  - Check if records exist in table
  - Run search with no filters first
  - Check created date is correct

☐ Check table name spelling
  - Table names are case-sensitive
  - "products" ≠ "Products"
  - Check spelling matches INSERT request

☐ Simplify the query
  - Remove all filters first
  - Search for broad term like "test"
  - Add filters back one at a time

ISSUE: Insert fails with validation error

☐ Check JSON syntax
  - Use JSON validator tool
  - Verify all strings are quoted
  - Verify arrays/objects are valid

☐ Verify required fields
  - Check which fields are required
  - Don't assume optional vs required

☐ Check data types match
  - Numbers: not strings like "123"
  - Dates: ISO 8601 format YYYY-MM-DD
  - Booleans: true/false not "true"/"false"`,
    steps: [
      [
        "Start with authentication—verify your credentials are valid and not expired",
        "Most failures start with authentication. For JWT tokens, decode them at jwt.io to check expiration. For API keys, verify they exist in your AYD dashboard and haven't been revoked. Check the exact header format: Authorization: Bearer for JWT, x-api-key for API keys.",
      ],
      [
        "Confirm workspace ID in every request",
        "Workspace ID must be passed and must be correct. The most common issue is querying the wrong workspace—you'll get valid responses, but from the wrong data. Check the dashboard to verify which workspace you're trying to access, then compare with your code.",
      ],
      [
        "Inspect request payload structure carefully",
        'Most insert failures come from JSON syntax errors or incorrect field names. Use an online JSON validator to check syntax. Verify field names match exactly (case-sensitive). Check data types: numbers should not be quoted strings, dates should be ISO format, booleans should be true/false not "true"/"false".',
      ],
      [
        "Simplify queries incrementally to isolate the problem",
        "If a complex search returns no results, start with the bare minimum: just the query, no filters. Once that works, add filters one at a time. This isolates whether the problem is with your search term, specific filters, or table configuration.",
      ],
    ],
  },
};

const snippets = [
  {
    label: "Create workspace",
    code: `// Create a new isolated workspace for your application
// This is the first step - all other operations depend on having a workspace

curl -X POST http://localhost:3001/api/crud/createWorkspace \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE" \\
  -H "Content-Type: application/json" \\
  -d '{
    "workspaceName": "storefront_live",
    "description": "Production workspace for e-commerce platform",
    "environment": "production"
  }'

// Response includes the workspace ID you'll use in all future requests:
// {
//   "workspaceId": "ws_live_29a",
//   "workspaceName": "storefront_live",
//   "createdAt": "2024-01-15T10:30:00Z"
// }

// Save the workspaceId - you'll need it for every API call!`,
  },
  {
    label: "Insert data",
    code: `// Insert product records into your workspace
// Records are immediately indexed and searchable

curl -X POST http://localhost:3001/api/crud/insertData \\
  -H "x-api-key: ayd_live_sk_YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "workspaceId": "ws_live_29a",
    "tableName": "products",
    "data": [
      {
        "name": "Wireless Mechanical Keyboard",
        "category": "Electronics",
        "price": 129.99,
        "stock": 45,
        "description": "Premium RGB mechanical keyboard with Cherry MX switches",
        "brand": "Corsair",
        "inStock": true,
        "externalId": "stripe_prod_abc123"
      },
      {
        "name": "USB-C Charging Cable",
        "category": "Accessories",
        "price": 14.99,
        "stock": 200,
        "description": "High-speed USB-C 3.1 cable for fast charging",
        "brand": "Anker",
        "inStock": true,
        "externalId": "stripe_prod_def456"
      }
    ]
  }'

// Response:
// {
//   "success": true,
//   "insertedCount": 2,
//   "ids": ["prod_1", "prod_2"],
//   "message": "Records inserted successfully and are now searchable"
// }`,
  },
  {
    label: "Search globally",
    code: `// Search across all tables in your workspace at once
// Get ranked results from products, reviews, customers, orders - everything!

curl -X POST http://localhost:3001/api/search/globalSearch \\
  -H "x-api-key: ayd_live_sk_YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "query": "wireless keyboard",          // What to search for
    "workspaceId": "ws_live_29a",         // Which workspace
    "limit": 10,                           // Max results to return
    "offset": 0,                           // For pagination
    "tables": ["products", "reviews"],     // Optional: limit to specific tables
    "filters": {                           // Optional: narrow results
      "category": "electronics",
      "price": {
        "between": [50, 200]               // Price range in USD
      },
      "inStock": true                      // Only products in stock
    },
    "sortBy": "relevance"                  // Sort by relevance or date
  }'

// Response - ranked results from all tables:
// {
//   "results": [
//     {
//       "table": "products",
//       "id": "prod_1",
//       "data": {
//         "name": "Wireless Mechanical Keyboard",
//         "price": 129.99
//       },
//       "relevanceScore": 0.95
//     }
//   ],
//   "total": 42,           // Total matches (before limit)
//   "hasMore": true        // More results available
// }`,
  },
];

export default function Docs() {
  const { docSlug = "introduction" } = useParams();
  const [activeSnippet, setActiveSnippet] = useState(0);
  const [copied, setCopied] = useState(false);
  const page = docPages[docSlug];
  const snippet = snippets[activeSnippet];

  const nextPage = useMemo(() => {
    const links = sidebarGroups.flatMap((group) => group.links);
    const currentIndex = links.findIndex((link) => link.slug === docSlug);
    return links[currentIndex + 1] || links[0];
  }, [docSlug]);

  if (!page) {
    return <Navigate to="/docs/introduction" replace />;
  }

  const copyCode = () => {
    navigator.clipboard.writeText(snippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="docs-page">
      <aside className="docs-sidebar" aria-label="Documentation navigation">
        <NavLink to="/docs/introduction" className="docs-sidebar-logo">
          <Icons.Logo size={22} />
          <span>AYD Docs</span>
        </NavLink>
        {sidebarGroups.map((group) => (
          <div className="docs-sidebar-group" key={group.title}>
            <strong>{group.title}</strong>
            {group.links.map((link) => (
              <NavLink key={link.slug} to={`/docs/${link.slug}`}>
                {link.label}
              </NavLink>
            ))}
          </div>
        ))}
      </aside>

      <main className="docs-main">
        <article className="docs-article">
          <section className="docs-hero">
            <div className="docs-hero-copy">
              <span className="docs-crumb">{page.eyebrow}</span>
              <h1>{page.title}</h1>
              <p>{page.description}</p>
              <div className="docs-hero-actions">
                <Button href="/register" variant="primary" size="md">
                  Start building <Icons.ChevronRight size={16} />
                </Button>
                <NavLink className="docs-ghost-link" to="/docs/api-keys">
                  API access
                </NavLink>
              </div>
            </div>

            <div className="docs-command-center">
              <div className="command-top">
                <span />
                <span />
                <span />
                <strong>{page.visual}</strong>
              </div>
              <pre>{page.command}</pre>
            </div>
          </section>

          <section className="docs-section">
            <div className="docs-section-head">
              <span>Professional steps</span>
              <h2>Follow this path</h2>
              <p>
                Each step is intentionally small, practical, and designed for a
                production app workflow.
              </p>
            </div>

            <div className="docs-steps">
              {page.steps.map(([title, body], index) => (
                <article className="docs-step" key={title}>
                  <span className="step-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="docs-section docs-api-panel">
            <div className="docs-api-copy">
              <span>API examples</span>
              <h2>Copy-ready requests</h2>
              <p>
                Use these examples as a starting point, then adapt workspace
                ids, table names, and payloads to your app.
              </p>
            </div>

            <div className="docs-api-window">
              <div className="docs-api-tabs">
                {snippets.map((item, index) => (
                  <button
                    className={index === activeSnippet ? "active" : ""}
                    key={item.label}
                    onClick={() => setActiveSnippet(index)}
                    type="button"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="docs-code-head">
                <strong>{snippet.label}</strong>
                <button
                  type="button"
                  onClick={copyCode}
                  title="Copy code to clipboard"
                >
                  <Icons.Copy size={14} /> {copied ? "Copied!" : "Copy"}
                </button>
              </div>
              <pre>{snippet.code}</pre>
            </div>
          </section>

          <NavLink className="docs-next" to={`/docs/${nextPage.slug}`}>
            <span>Next</span>
            <Icons.ChevronRight size={18} />
          </NavLink>
        </article>
      </main>
    </div>
  );
}
