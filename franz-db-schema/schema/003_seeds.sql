INSERT INTO users (name, address, email, password_hash, balance, level_id) VALUES
('John Doe', '123 Main St, Anytown, USA', 'john.doe@example.com', 'hashed_password_1', 100.00, 1),
('Jane Smith', '456 Elm St, Othertown, USA', 'jane.smith@example.com', 'hashed_password_2', 150.00, 2);

INSERT INTO products (seller_id, original_price, available_quantity, condition, category_id, images) VALUES
(1, 29.99, 10, 'new',  1, ARRAY['image1.jpg']),
(1, 19.99,  5, 'used', 2, ARRAY['image2.jpg']),
(2, 49.99, 20, 'new',  1, ARRAY['image3.jpg']);

INSERT INTO carts (user_id, product_id, quantity) VALUES
(1, 1, 2),
(1, 2, 1),
(2, 3, 3);

INSERT INTO orders (buyer_id, date, invoice_number, shipping_address, order_status) VALUES
(1, '2023-10-01', 'INV-1001', '123 Main St, Anytown, USA', 'shipped'),
(2, '2023-10-02', 'INV-1002', '456 Elm St, Othertown, USA', 'pending');