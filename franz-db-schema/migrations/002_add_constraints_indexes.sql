ALTER TABLE Account
ADD CONSTRAINT uq_email UNIQUE (email);

ALTER TABLE Cart
ADD CONSTRAINT fk_cart_user FOREIGN KEY (user_id) REFERENCES Account (id) ON DELETE CASCADE;

ALTER TABLE Product
ADD CONSTRAINT fk_product_seller FOREIGN KEY (seller_id) REFERENCES Account (id) ON DELETE SET NULL;

ALTER TABLE Order
ADD CONSTRAINT fk_order_buyer FOREIGN KEY (buyer_id) REFERENCES Account (id) ON DELETE CASCADE;

CREATE INDEX idx_product_category ON Product (category_id);
CREATE INDEX idx_order_date ON Order (date);
CREATE INDEX idx_cart_product ON Cart (product_id);