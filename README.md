# CommerceOS Admin

Staff-facing operations dashboard for managing the CommerceOS store.

![Admin dashboard](https://raw.githubusercontent.com/Tarikul3639/commerceos-docs/main/screenshots/admin/dashboard.png)

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Redux Toolkit / RTK Query · React Hook Form · Zod · TanStack Table · Recharts · shadcn/ui

## Main features

- **Overview:** dashboard, analytics and product performance
- **Sales:** orders, returns, abandoned checkouts, documents and payment transactions
- **Catalog:** products, variants, categories, brands and size guides
- **Inventory & purchasing:** stock, stock reservations, purchases, purchase returns and suppliers
- **Customers:** customer directory, carts and wishlists
- **Marketing:** discounts, banners and announcements
- **Communication:** messages, notifications and email delivery logs
- **People & access:** users, employees, roles and permissions
- **System:** activity logs, general/payment/shipping/messaging/AI/security settings

## Architecture

- Route entrypoints: `src/app/(dashboard)/dashboard/`
- Feature modules: `src/features/*`
- Shared UI and layout: `src/components/`
- Navigation and access rules: `src/config/`
- API/cache: RTK Query in `src/lib/api/`
- Auth/UI state: Redux store and providers

The dashboard consumes the NestJS API. UI permission checks improve navigation and UX; backend guards and permissions remain the security boundary.

## Development

```bash
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm build
```

Default local URL: http://localhost:4000

## Screenshots

- [Dashboard](https://raw.githubusercontent.com/Tarikul3639/commerceos-docs/main/screenshots/admin/dashboard.png)
- [Orders](https://raw.githubusercontent.com/Tarikul3639/commerceos-docs/main/screenshots/admin/orders.png)
- [Products](https://raw.githubusercontent.com/Tarikul3639/commerceos-docs/main/screenshots/admin/products.png)
- [Order details](https://raw.githubusercontent.com/Tarikul3639/commerceos-docs/main/screenshots/admin/order-details.png)
- [AI settings](https://raw.githubusercontent.com/Tarikul3639/commerceos-docs/main/screenshots/admin/settings-ai.png)
- [Messaging settings](https://raw.githubusercontent.com/Tarikul3639/commerceos-docs/main/screenshots/admin/settings-messaging.png)

See [project documentation](https://github.com/Tarikul3639/commerceos-docs#readme) for architecture, workflows and known implementation constraints.
