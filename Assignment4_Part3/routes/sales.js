const express = require("express");
const { getPool } = require("../db");

const router = express.Router();

// Record sale
router.post("/", async (req, res, next) => {
  try {
    const {
      ProductID,
      QuantitySold,
      SaleDate,
    } = req.body;

    const pool = getPool();

    const [result] = await pool.execute(
      `
      INSERT INTO Sales
        (ProductID, QuantitySold, SaleDate)
      VALUES (?, ?, ?)
      `,
      [ProductID, QuantitySold, SaleDate]
    );

    const [rows] = await pool.execute(
      "SELECT * FROM Sales WHERE SaleID = ?",
      [result.insertId]
    );

    res.status(201).json(rows[0]);
  } catch (error) {
    next(error);
  }
});

// Get all sales
router.get("/", async (req, res, next) => {
  try {
    const pool = getPool();

    const [rows] = await pool.query(
      "SELECT * FROM Sales ORDER BY SaleID"
    );

    res.json(rows);
  } catch (error) {
    next(error);
  }
});

// Get sales for one product
router.get("/product/:productId", async (req, res, next) => {
  try {
    const pool = getPool();

    const [rows] = await pool.execute(
      `
      SELECT *
      FROM Sales
      WHERE ProductID = ?
      ORDER BY SaleID
      `,
      [req.params.productId]
    );

    res.json(rows);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
