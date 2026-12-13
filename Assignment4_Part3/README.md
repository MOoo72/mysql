# Assignment 4 - Part 3

Node.js + Express + MySQL REST API.

## Run

1. Start MySQL from XAMPP.
2. Open this folder in VS Code.
3. Run:

```bash
npm install
npm run dev
```

Default server:

```text
http://localhost:3000
```

Default database settings:

```text
host: localhost
user: root
password: empty
port: 3306
database: retail_store
```

## API Routes

### Products
- POST `/api/products`
- GET `/api/products`
- GET `/api/products/:id`
- PUT `/api/products/:id`
- DELETE `/api/products/:id`

### Suppliers
- POST `/api/suppliers`
- GET `/api/suppliers`
- PUT `/api/suppliers/:id`
- DELETE `/api/suppliers/:id`

### Sales
- POST `/api/sales`
- GET `/api/sales`
- GET `/api/sales/product/:productId`

### Schema Tasks
- POST `/api/admin/schema/products/add-category`
- DELETE `/api/admin/schema/products/category`
- PUT `/api/admin/schema/suppliers/contact-number`
- PUT `/api/admin/schema/products/product-name-not-null`

### Seed / Required Operations
- POST `/api/admin/seed`
- PUT `/api/admin/bread-price`
- DELETE `/api/admin/eggs`

### Reports
- GET `/api/reports/total-quantity-sold`
- GET `/api/reports/highest-stock`
- GET `/api/reports/suppliers-starting-with-f`
- GET `/api/reports/products-never-sold`
- GET `/api/reports/sales-details`

## SQL Files

- `sql/01_schema.sql`
- `sql/02_seed_and_tasks.sql`
- `sql/03_alter_table_tasks.sql`
- `sql/04_reports.sql`
- `sql/05_permissions.sql`

These files provide the SQL version of the required database tasks.
