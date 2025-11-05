CREATE TABLE IF NOT EXISTS Users (
    user_id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(255),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    balance DECIMAL(10, 2) DEFAULT 0.00,
    level_id INT
);

CREATE TABLE IF NOT EXISTS Products (
    product_id SERIAL PRIMARY KEY,
    seller_id INT REFERENCES Users(user_id) ON DELETE CASCADE,
    original_price DECIMAL(10, 2) NOT NULL,
    available_quantity INT NOT NULL,
    condition VARCHAR(50),
    category_id INT,
    images TEXT[]
);

CREATE TABLE IF NOT EXISTS Carts (
    cart_id SERIAL PRIMARY KEY,
    user_id INT REFERENCES Users(user_id) ON DELETE CASCADE,
    product_id INT REFERENCES Products(product_id) ON DELETE CASCADE,
    quantity INT NOT NULL
);

CREATE TABLE IF NOT EXISTS Orders (
    order_id SERIAL PRIMARY KEY,
    buyer_id INT REFERENCES Users(user_id) ON DELETE CASCADE,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    invoice_number VARCHAR(255) UNIQUE NOT NULL,
    shipping_address VARCHAR(255),
    order_status VARCHAR(50)
);