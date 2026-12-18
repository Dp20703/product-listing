DROP TABLE IF EXISTS products;

CREATE TABLE products(
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price NUMERIC(10,2) NOT NULL CHECK(price >=0),
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

INSERT INTO products (name, category, price) VALUES
('Wireless Mouse', 'Accessories', 799.00),
('Mechanical Keyboard', 'Accessories', 3499.00),
('27 inch Monitor', 'Displays', 15999.00),
('USB-C Hub', 'Accessories', 1299.00),
('Webcam 1080p', 'Accessories', 2199.00),
('24 inch Monitor', 'Displays', 9999.00),
('Curved Gaming Monitor', 'Displays', 24999.00),
('Laptop Stand', 'Furniture', 1499.00),
('Office Chair', 'Furniture', 8999.00),
('Standing Desk', 'Furniture', 21999.00),
('Bluetooth Headphones', 'Audio', 2999.00),
('Portable Speaker', 'Audio', 1999.00);