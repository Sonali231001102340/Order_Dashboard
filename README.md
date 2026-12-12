# CartLedger: React analytics dashboard (Assignment 11)

An order management dashboard built with React, Vite, Material UI and Recharts.
Data is saved in the browser's localStorage (there is no backend). The sample orders are made up.

## Run
    npm install
    npm run dev
Open the address shown (usually http://localhost:5173). Needs Node.js 20 or newer.

## Features
- Widgets: Revenue, Sales, Orders, Customers, Recent Orders
- Line chart: revenue / sales trend (daily up to 45 days, weekly beyond)
- Pie chart: order status
- Colored indicators: Completed, Processing, Pending, Cancelled
- Filters: date range, category, status
- Orders page: search, pagination, change status, delete, undo, add order
- Day and night themes, sidebar layout, animations, responsive layout

Revenue and Sales leave out cancelled orders.

## Deploy on Netlify
`netlify.toml` and `public/_redirects` send every path to index.html, so reloading /orders works.
