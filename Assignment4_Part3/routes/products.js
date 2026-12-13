const express = require("express");
const { getPool } = require("../db");

const router = express.Router();

// Create product
router.post("/", async (req, res, next) => {
  try {
    const {
      ProductName,
      Price,
      StockQuantity,
      SupplierID,
    } = req.body;

    const pool = getPool();

    const [result] = await pool.execute(
      `
      INSERT INTO Products
        (ProductName, Price, StockQuantity, SupplierID)
      VALUES (?, ?, ?, ?)
      `,
      [ProductName, Price, StockQuantity, SupplierID ?? null]
    );

    const [rows] = await pool.execute(
      "SELECT * FROM Products WHERE ProductID = ?",
      [result.insertId]
    );

    res.status(201).json(rows[0]);
  } catch (error) {
    next(error);
  }
});

// Get all products
router.get("/", async (req, res, next) => {
  try {
    const pool = getPool();

    const [rows] = await pool.query(
      "SELECT * FROM Products ORDER BY ProductID"
    );

    res.json(rows);
  } catch (error) {
    next(error);
  }
});

// Get product by id
router.get("/:id", async (req, res, next) => {
  try {
    const pool = getPool();

    const [rows] = await pool.execute(
      "SELECT * FROM Products WHERE ProductID = ?",
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json(rows[0]);
  } catch (error) {
    next(error);
  }
});

// Update product
router.put("/:id", async (req, res, next) => {
  try {
    const {
      ProductName,
      Price,
      StockQuantity,
      SupplierID,
    } = req.body;

    const pool = getPool();

    const [result] = await pool.execute(
      `
      UPDATE Products
      SET ProductName = ?,
          Price = ?,
          StockQuantity = ?,
          SupplierID = ?
      WHERE ProductID = ?
      `,
      [
        ProductName,
        Price,
        StockQuantity,
        SupplierID ?? null,
        req.params.id,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    const [rows] = await pool.execute(
      "SELECT * FROM Products WHERE ProductID = ?",
      [req.params.id]
    );

    res.json(rows[0]);
  } catch (error) {
    next(error);
  }
});

// Delete product
router.delete("/:id", async (req, res, next) => {
  try {
    const pool = getPool();

    const [result] = await pool.execute(
      "DELETE FROM Products WHERE ProductID = ?",
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
