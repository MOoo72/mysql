const express = require("express");
const { getPool } = require("../db");

const router = express.Router();

// Total quantity sold for each product
router.get("/total-quantity-sold", async (req, res, next) => {
  try {
    const pool = getPool();

    const [rows] = await pool.query(`
      SELECT
        p.ProductID,
        p.ProductName,
        COALESCE(SUM(s.QuantitySold), 0) AS TotalQuantitySold
      FROM Products AS p
      LEFT JOIN Sales AS s
        ON p.ProductID = s.ProductID
      GROUP BY p.ProductID, p.ProductName
      ORDER BY p.ProductID
    `);

    res.json(rows);
  } catch (error) {
    next(error);
  }
});

// Product with highest stock
router.get("/highest-stock", async (req, res, next) => {
  try {
    const pool = getPool();

    const [rows] = await pool.query(`
      SELECT *
      FROM Products
      ORDER BY StockQuantity DESC
      LIMIT 1
    `);

    res.json(rows[0] || null);
  } catch (error) {
    next(error);
  }
});

// Suppliers starting with F
router.get("/suppliers-starting-with-f", async (req, res, next) => {
  try {
    const pool = getPool();

    const [rows] = await pool.query(`
      SELECT *
      FROM Suppliers
      WHERE SupplierName LIKE 'F%'
      ORDER BY SupplierID
    `);

    res.json(rows);
  } catch (error) {
    next(error);
  }
});

// Products never sold
router.get("/products-never-sold", async (req, res, next) => {
  try {
    const pool = getPool();

    const [rows] = await pool.query(`
      SELECT p.*
      FROM Products AS p
      LEFT JOIN Sales AS s
        ON p.ProductID = s.ProductID
      WHERE s.SaleID IS NULL
      ORDER BY p.ProductID
    `);

    res.json(rows);
  } catch (error) {
    next(error);
  }
});

// Sales details
router.get("/sales-details", async (req, res, next) => {
  try {
    const pool = getPool();

    const [rows] = await pool.query(`
      SELECT
        p.ProductName,
        s.QuantitySold,
        s.SaleDate
      FROM Sales AS s
      INNER JOIN Products AS p
        ON s.ProductID = p.ProductID
      ORDER BY s.SaleID
    `);

    res.json(rows);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
