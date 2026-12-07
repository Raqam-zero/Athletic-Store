# Supabase Setup — CHALK Athletic Store

## Folder Structure

```text
supabase/
├── migrations/
│   └── 0001_initial_schema.sql   # Tables, constraints, triggers, indexes, and RLS policies
├── seed.sql                      # Idempotent seed data (products, reviews, journal, FAQs, home content)
└── README.md

src/
├── lib/supabase/
│   ├── env.ts                    # Typed environment guards & isSupabaseConfigured()
│   ├── database.types.ts         # TypeScript Database schema definitions
│   ├── server.ts                 # Server-side clients (@supabase/ssr + stateless SSG client)
│   ├── client.ts                 # Browser client (@supabase/ssr)
│   ├── admin.ts                  # Server-only service_role client
│   └── queries/                  # Domain-scoped server queries (products, home, reviews, journal, faq)
└── actions/
    ├── contact.ts                # Server Action -> public.contact_messages
    ├── newsletter.ts             # Server Action -> public.newsletter_subscribers
    └── orders.ts                 # Server Action -> public.orders + public.order_items
```

## Applying Schema & Seed via Supabase MCP

1. Connect the **Supabase** plugin/MCP in your IDE/Customizations and start a new conversation.
2. Run migration `supabase/migrations/0001_initial_schema.sql` using Supabase MCP (`apply_migration`).
3. Run `supabase/seed.sql` using Supabase MCP (`execute_sql`).
4. Copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-only)

> When Supabase env vars are not set locally, server queries automatically fall back to `src/data/*` so local builds and previews never crash.
