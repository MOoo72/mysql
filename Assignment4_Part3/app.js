const express = require("express");
const { initializeDatabase } = require("./db");

const productsRouter = require("./routes/products");
const suppliersRouter = require("./routes/suppliers");
const salesRouter = require("./routes/sales");
const reportsRouter = require("./routes/reports");
const adminRouter = require("./routes/admin");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Assignment 4 - Part 3 API is running",
  });
});

app.use("/api/products", productsRouter);
app.use("/api/suppliers", suppliersRouter);
app.use("/api/sales", salesRouter);
app.use("/api/reports", reportsRouter);
app.use("/api/admin", adminRouter);

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

app.use((err, req, res, next) => {
  console.error(err);

  if (err.code === "ER_DUP_ENTRY") {
    return res.status(409).json({
      message: "Duplicate value",
      error: err.message,
    });
  }

  if (
    err.code === "ER_ROW_IS_REFERENCED_2" ||
    err.code === "ER_NO_REFERENCED_ROW_2"
  ) {
    return res.status(409).json({
      message: "Foreign key constraint error",
      error: err.message,
    });
  }

  return res.status(500).json({
    message: "Internal server error",
    error: err.message,
  });
});

async function startServer() {
  try {
    await initializeDatabase();

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start the application:");
    console.error(error);
    process.exit(1);
  }
}

startServer();
