# Warranty and Bill Management Project — Review Notes

## Problem addressed
Purchase bills and warranty details are often stored in different places. This system brings product details, bills, warranty dates and reminders into one dashboard.

## Main modules
1. Overview — summary cards, recently added products and upcoming dates.
2. Products — add, edit, view, search, filter and delete purchase records.
3. Warranties — active, expiring-soon and expired warranty overview.
4. Bills and receipts — preview and download attached purchase documents.
5. Reminders — timeline sorted by warranty end date.

## Architecture
```
Browser
  |
  v
HTML + CSS + Vanilla JavaScript
  |
  | Fetch API / JSON
  v
Node.js + Express REST API
  |
  | Validate and read/write
  v
data/products.json
```

## API
- GET /api/health — check server status.
- GET /api/products — retrieve saved records.
- PUT /api/products — validate and save product records.

## Demonstration
1. Run npm install and npm start.
2. Open http://localhost:5000.
3. Add a product with a purchase date and warranty duration.
4. Show the calculated warranty end date.
5. Attach a sample PDF, JPG or PNG bill under 2 MB.
6. Save, refresh and confirm the record remains.
7. Demonstrate search, filtering, edit and delete.
8. Visit Warranties, Bills and Reminders.
9. Open /api/health to show the backend status.

## Honest scope
The backend uses server-side JSON persistence. This student demo has no login, per-user access control, cloud database, encryption at rest or automatic email/SMS/push delivery. It is not a secure multi-user production system.
