# MySQL & Node.js REST API

A backend project built with **Node.js, Express.js, and MySQL** for managing products, suppliers, and sales through a RESTful API.

The repository also includes database design files and SQL scripts for schema creation, reporting, data manipulation, and user permissions.

---

## Tech Stack

- Node.js
- Express.js
- MySQL
- mysql2/promise
- REST API
- SQL
- draw.io

---

## Repository Structure

```text id="fmpfwq"
mysql/
├── Assignment4_Part3/
│   ├── app.js
│   ├── db.js
│   ├── package.json
│   ├── package-lock.json
│   ├── README.md
│   ├── routes/
│   └── sql/
│
├── Musciana_ERD.drawio
├── User_Product_Mapping.drawio
└── README.md
```

---

## Database Design

The repository includes database design work using ERD and relational mapping.

### ERD

The ERD models a music database with entities such as:

- Musicians
- Instruments
- Albums
- Songs

It includes relationships between musicians, instruments, albums, and songs.

File:

```text id="fyt3si"
Musciana_ERD.drawio
```

### Relational Mapping

The mapping file converts an ERD into relational tables including:

- User
- User_Phone
- Product

It demonstrates:

- Primary Keys
- Foreign Keys
- Composite Primary Keys
- One-to-Many relationships
- Multivalued attributes

File:

```text id="6rbm7w"
User_Product_Mapping.drawio
```

---

## REST API

The backend API manages three main resources:

### Products

- Create a product
- Retrieve all products
- Retrieve a product by ID
- Update a product
- Delete a product

### Suppliers

- Create a supplier
- Retrieve all suppliers
- Update supplier information
- Delete a supplier

### Sales

- Record a sale
- Retrieve all sales
- Retrieve sales for a specific product

---

## Database Tables

### Products

- ProductID
- ProductName
- Price
- StockQuantity
- SupplierID

### Suppliers

- SupplierID
- SupplierName
- ContactNumber

### Sales

- SaleID
- ProductID
- QuantitySold
- SaleDate

---

## Database Operations

The project includes SQL operations for:

- Creating the database and tables
- Adding and removing columns
- Modifying column data types
- Adding `NOT NULL` constraints
- Updating records
- Deleting records
- Joining tables
- Aggregate queries
- Filtering data
- Reporting queries

---

## Reporting

The API includes reporting endpoints for:

- Total quantity sold for each product
- Product with the highest stock quantity
- Suppliers whose names start with a specific letter
- Products that have never been sold
- Sales details using SQL JOIN operations

---

## User Permissions

The SQL scripts also demonstrate MySQL user and privilege management, including:

- Creating a database user
- GRANT permissions
- REVOKE permissions
- Table-specific DELETE permissions

---

## Running the Project

Open the backend project folder:

```text id="nmpqg2"
Assignment4_Part3
```

Install dependencies:

```bash id="frbud7"
npm install
```

Start the server:

```bash id="b75bow"
npm run dev
```

The API runs by default on:

```text id="qmfj3x"
http://localhost:3000
```

MySQL should be running locally before starting the application.

---

## API Endpoints

### Products

```text id="dherim"
POST   /api/products
GET    /api/products
GET    /api/products/:id
PUT    /api/products/:id
DELETE /api/products/:id
```

### Suppliers

```text id="8yl4tu"
POST   /api/suppliers
GET    /api/suppliers
PUT    /api/suppliers/:id
DELETE /api/suppliers/:id
```

### Sales

```text id="fk6i0a"
POST /api/sales
GET  /api/sales
GET  /api/sales/product/:productId
```

### Reports

```text id="e830vw"
GET /api/reports/total-quantity-sold
GET /api/reports/highest-stock
GET /api/reports/suppliers-starting-with-f
GET /api/reports/products-never-sold
GET /api/reports/sales-details
```
