const express = require("express");
const { getPool } = require("../db");

const router = express.Router();

// Create supplier
router.post("/", async (req, res, next) => {
  try {
    const {
      SupplierName,
      ContactNumber,
    } = req.body;

    const pool = getPool();

    const [result] = await pool.execute(
      `
      INSERT INTO Suppliers
        (SupplierName, ContactNumber)
      VALUES (?, ?)
      `,
      [SupplierName, ContactNumber]
    );

    const [rows] = await pool.execute(
      "SELECT * FROM Suppliers WHERE SupplierID = ?",
      [result.insertId]
    );

    res.status(201).json(rows[0]);
  } catch (error) {
    next(error);
  }
});

// Get all suppliers
router.get("/", async (req, res, next) => {
  try {
    const pool = getPool();

    const [rows] = await pool.query(
      "SELECT * FROM Suppliers ORDER BY SupplierID"
    );

    res.json(rows);
  } catch (error) {
    next(error);
  }
});

// Update supplier
router.put("/:id", async (req, res, next) => {
  try {
    const {
      SupplierName,
      ContactNumber,
    } = req.body;

    const pool = getPool();

    const [result] = await pool.execute(
      `
      UPDATE Suppliers
      SET SupplierName = ?,
          ContactNumber = ?
      WHERE SupplierID = ?
      `,
      [
        SupplierName,
        ContactNumber,
        req.params.id,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Supplier not found",
      });
    }

    const [rows] = await pool.execute(
      "SELECT * FROM Suppliers WHERE SupplierID = ?",
      [req.params.id]
    );

    res.json(rows[0]);
  } catch (error) {
    next(error);
  }
});

// Delete supplier
router.delete("/:id", async (req, res, next) => {
  try {
    const pool = getPool();

    const [result] = await pool.execute(
      "DELETE FROM Suppliers WHERE SupplierID = ?",
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Supplier not found",
      });
    }

    res.json({
      message: "Supplier deleted successfully",
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
