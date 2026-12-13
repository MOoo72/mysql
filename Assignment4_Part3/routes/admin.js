const express = require("express");
const { getPool } = require("../db");

const router = express.Router();

// Add Category column
router.post("/schema/products/add-category", async (req, res, next) => {
  try {
    const pool = getPool();

    const [columns] = await pool.query(
      "SHOW COLUMNS FROM Products LIKE 'Category'"
    );

    if (columns.length === 0) {
      await pool.query(`
        ALTER TABLE Products
        ADD COLUMN Category VARCHAR(100)
      `);
    }

    res.json({
      message: "Category column is available",
    });
  } catch (error) {
    next(error);
  }
});

// Remove Category column
router.delete("/schema/products/category", async (req, res, next) => {
  try {
    const pool = getPool();

    const [columns] = await pool.query(
      "SHOW COLUMNS FROM Products LIKE 'Category'"
    );

    if (columns.length > 0) {
      await pool.query(`
        ALTER TABLE Products
        DROP COLUMN Category
      `);
    }

    res.json({
      message: "Category column removed",
    });
  } catch (error) {
    next(error);
  }
});

// Change ContactNumber to VARCHAR(15)
router.put("/schema/suppliers/contact-number", async (req, res, next) => {
  try {
    const pool = getPool();

    await pool.query(`
      ALTER TABLE Suppliers
      MODIFY ContactNumber VARCHAR(15)
    `);

    res.json({
      message: "ContactNumber changed to VARCHAR(15)",
    });
  } catch (error) {
    next(error);
  }
});

// ProductName NOT NULL
router.put("/schema/products/product-name-not-null", async (req, res, next) => {
  try {
    const pool = getPool();

    await pool.query(`
      ALTER TABLE Products
      MODIFY ProductName VARCHAR(255) NOT NULL
    `);

    res.json({
      message: "ProductName is now NOT NULL",
    });
  } catch (error) {
    next(error);
  }
});

// Seed required data
router.post("/seed", async (req, res, next) => {
  const pool = getPool();
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    let supplierId;

    const [supplierRows] = await connection.execute(
      `
      SELECT SupplierID
      FROM Suppliers
      WHERE SupplierName = ?
      LIMIT 1
      `,
      ["FreshFoods"]
    );

    if (supplierRows.length > 0) {
      supplierId = supplierRows[0].SupplierID;

      await connection.execute(
        `
        UPDATE Suppliers
        SET ContactNumber = ?
        WHERE SupplierID = ?
        `,
        ["01001234567", supplierId]
      );
    } else {
      const [supplierResult] = await connection.execute(
        `
        INSERT INTO Suppliers
          (SupplierName, ContactNumber)
        VALUES (?, ?)
        `,
        ["FreshFoods", "01001234567"]
      );

      supplierId = supplierResult.insertId;
    }

    const products = [
      ["Milk", 15.00, 50],
      ["Bread", 10.00, 30],
      ["Eggs", 20.00, 40],
    ];

    for (const product of products) {
      const [productName, price, stockQuantity] = product;

      const [existingRows] = await connection.execute(
        `
        SELECT ProductID
        FROM Products
        WHERE ProductName = ?
        LIMIT 1
        `,
        [productName]
      );

      if (existingRows.length > 0) {
        await connection.execute(
          `
          UPDATE Products
          SET Price = ?,
              StockQuantity = ?,
              SupplierID = ?
          WHERE ProductID = ?
          `,
          [
            price,
            stockQuantity,
            supplierId,
            existingRows[0].ProductID,
          ]
        );
      } else {
        await connection.execute(
          `
          INSERT INTO Products
            (ProductName, Price, StockQuantity, SupplierID)
          VALUES (?, ?, ?, ?)
          `,
          [
            productName,
            price,
            stockQuantity,
            supplierId,
          ]
        );
      }
    }

    const [milkRows] = await connection.execute(
      `
      SELECT ProductID
      FROM Products
      WHERE ProductName = 'Milk'
      LIMIT 1
      `
    );

    const milkId = milkRows[0].ProductID;

    const [saleRows] = await connection.execute(
      `
      SELECT SaleID
      FROM Sales
      WHERE ProductID = ?
        AND QuantitySold = 2
        AND SaleDate = '2025-05-20'
      LIMIT 1
      `,
      [milkId]
    );

    if (saleRows.length === 0) {
      await connection.execute(
        `
        INSERT INTO Sales
          (ProductID, QuantitySold, SaleDate)
        VALUES (?, 2, '2025-05-20')
        `,
        [milkId]
      );
    }

    await connection.commit();

    res.json({
      message: "Initial data inserted successfully",
    });
  } catch (error) {
    await connection.rollback();
    next(error);
  } finally {
    connection.release();
  }
});

// Update Bread price to 25.00
router.put("/bread-price", async (req, res, next) => {
  try {
    const pool = getPool();

    const [result] = await pool.execute(
      `
      UPDATE Products
      SET Price = 25.00
      WHERE ProductName = 'Bread'
      `
    );

    res.json({
      message: "Bread price updated to 25.00",
      affectedRows: result.affectedRows,
    });
  } catch (error) {
    next(error);
  }
});

// Delete Eggs
router.delete("/eggs", async (req, res, next) => {
  try {
    const pool = getPool();

    const [result] = await pool.execute(
      `
      DELETE FROM Products
      WHERE ProductName = 'Eggs'
      `
    );

    res.json({
      message: "Eggs product deleted",
      affectedRows: result.affectedRows,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
