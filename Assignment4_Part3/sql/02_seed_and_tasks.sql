USE retail_store;

INSERT INTO Suppliers (SupplierName, ContactNumber)
VALUES ('FreshFoods', '01001234567');

SET @FreshFoodsID = LAST_INSERT_ID();

INSERT INTO Products
  (ProductName, Price, StockQuantity, SupplierID)
VALUES
  ('Milk', 15.00, 50, @FreshFoodsID),
  ('Bread', 10.00, 30, @FreshFoodsID),
  ('Eggs', 20.00, 40, @FreshFoodsID);

SET @MilkID = (
  SELECT ProductID
  FROM Products
  WHERE ProductName = 'Milk'
  LIMIT 1
);

INSERT INTO Sales
  (ProductID, QuantitySold, SaleDate)
VALUES
  (@MilkID, 2, '2025-05-20');

UPDATE Products
SET Price = 25.00
WHERE ProductName = 'Bread';

DELETE FROM Products
WHERE ProductName = 'Eggs';
