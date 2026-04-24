# Orders Integration Status

## Scope implemented

The frontend now integrates these endpoints:

- `POST /orders`
- `GET /orders/store/:storeId`

KPI API integration is postponed on purpose.

## What is done

1. API contracts and typings
- Added strict types for:
  - create order request payload
  - order response model
  - order list by store
- Added typed API methods:
  - `api.createOrder(data)` -> `POST /orders`
  - `api.getOrdersByStore(storeId)` -> `GET /orders/store/:storeId`

2. Auth/store scoping
- `AuthUser` now includes optional `storeId`.
- Store pages use `user.storeId` from `api.me()` data.
- If `storeId` is missing, UI blocks order calls and shows an inline error.

3. Store dashboard wiring
- Replaced mock recurring orders with backend data from `GET /orders/store/:storeId`.
- Kept KPI cards static.
- Added orders section states:
  - loading skeleton
  - API error + retry button
  - empty state when no orders
- Card mapping uses API-safe fallback:
  - title: `trackingId`
  - subtitle: `requestedDate + requestedSlotStartTime/requestedSlotEndTime`
  - status chip from `status`
  - items summary from `items`

4. New order submit wiring
- Submit now calls `POST /orders` with payload:
  - `storeId` from auth user
  - `priority` mapped from UI (`best_price/best_delay`) to API (`BEST_PRICE/BEST_DELAY`)
  - `requestedDate` computed as next selected weekday at slot start
  - `requestedSlotStartTime`, `requestedSlotEndTime`
  - `items` from selected articles (`quantity > 0`)
- Success screen now shows backend values when available:
  - `trackingId`
  - `status`
  - `requestedDate`

## Missing info (required to fully finalize behavior)

1. Auth contract certainty
- Confirm `/auth/me` always returns `storeId` for store users.
- Confirm expected behavior for non-store roles opening store pages.

2. Date/time rules
- Confirm timezone rule for `requestedDate` generation:
  - should frontend send local store timezone converted to UTC ISO?
  - should backend compute final schedule instead?
- Confirm if same-day selected slot in the past should roll to next valid day (current behavior: yes).

3. Orders domain semantics
- Confirm if `POST /orders` is intended for one-time orders, recurring templates, or both.
- Confirm whether `stackable` should be sent in request (currently omitted because not in provided request DTO).
- Confirm expected allowed `status` values for store list UI lifecycle.

4. Data enrichment for store cards
- `GET /orders/store/:storeId` currently lacks business labels for a "recurring card" UX (for example `name`, recurrence metadata).
- Current UI fallback uses technical fields (`trackingId`, `articleId`) until richer fields are provided.

5. Reference data for create flow
- Confirm source of selectable articles for production:
  - currently temporary in-form hardcoded list.
  - expected future endpoint likely `GET /articles`.
- Confirm whether slot/day validation must come from backend constraints before submit.

6. Error contract
- Provide canonical validation error shape for `POST /orders` (field-level errors vs generic message) to improve inline UX.

## Quick backend checklist

- Ensure `/auth/me` includes `storeId` for store users.
- Keep `POST /orders` request/response stable with documented enums.
- Keep `GET /orders/store/:storeId` stable; document pagination if introduced later.
- Share validation error schema and timezone policy.
