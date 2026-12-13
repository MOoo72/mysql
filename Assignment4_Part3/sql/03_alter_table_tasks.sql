USE retail_store;

-- Add Category
ALTER TABLE Products
ADD COLUMN Category VARCHAR(100);

-- Remove Category
ALTER TABLE Products
DROP COLUMN Category;

-- Change ContactNumber
ALTER TABLE Suppliers
MODIFY ContactNumber VARCHAR(15);

-- ProductName NOT NULL
ALTER TABLE Products
MODIFY ProductName VARCHAR(255) NOT NULL;
