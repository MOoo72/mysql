USE retail_store;

-- Total quantity sold for each product
SELECT
  p.ProductID,
  p.ProductName,
  COALESCE(SUM(s.QuantitySold), 0) AS TotalQuantitySold
FROM Products AS p
LEFT JOIN Sales AS s
  ON p.ProductID = s.ProductID
GROUP BY p.ProductID, p.ProductName
ORDER BY p.ProductID;

-- Highest stock quantity
SELECT *
FROM Products
ORDER BY StockQuantity DESC
LIMIT 1;

-- Suppliers starting with F
SELECT *
FROM Suppliers
WHERE SupplierName LIKE 'F%';

-- Products never sold
SELECT p.*
FROM Products AS p
LEFT JOIN Sales AS s
  ON p.ProductID = s.ProductID
WHERE s.SaleID IS NULL;

-- ProductName + QuantitySold + SaleDate
SELECT
  p.ProductName,
  s.QuantitySold,
  s.SaleDate
FROM Sales AS s
INNER JOIN Products AS p
  ON s.ProductID = p.ProductID;
