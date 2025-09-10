-- Adding sample data for testing the multi-store platform

-- Insert sample stores
INSERT INTO stores (name, slug, owner_name, email, phone, address, password_hash) VALUES
('TechHub Electronics', 'techhub', 'John Smith', 'john@techhub.com', '+1234567890', '123 Tech Street, Silicon Valley', '$2b$10$example_hash_1'),
('Fashion Forward', 'fashion-forward', 'Sarah Johnson', 'sarah@fashionforward.com', '+1234567891', '456 Style Avenue, Fashion District', '$2b$10$example_hash_2'),
('Gourmet Delights', 'gourmet-delights', 'Mike Chen', 'mike@gourmetdelights.com', '+1234567892', '789 Culinary Lane, Food Court', '$2b$10$example_hash_3');

-- Insert sample products for TechHub Electronics (store_id: 1)
INSERT INTO products (store_id, name, description, price, stock_quantity, nfc_tag_id, image_url) VALUES
(1, 'Wireless Headphones', 'Premium noise-cancelling wireless headphones', 199.99, 50, 'NFC_TECH_001', '/placeholder.svg?height=300&width=300'),
(1, 'Smartphone Case', 'Protective case for latest smartphone models', 29.99, 100, 'NFC_TECH_002', '/placeholder.svg?height=300&width=300'),
(1, 'Bluetooth Speaker', 'Portable waterproof Bluetooth speaker', 79.99, 30, 'NFC_TECH_003', '/placeholder.svg?height=300&width=300');

-- Insert sample products for Fashion Forward (store_id: 2)
INSERT INTO products (store_id, name, description, price, stock_quantity, nfc_tag_id, image_url) VALUES
(2, 'Designer T-Shirt', 'Premium cotton designer t-shirt', 49.99, 75, 'NFC_FASH_001', '/placeholder.svg?height=300&width=300'),
(2, 'Leather Handbag', 'Genuine leather handbag with multiple compartments', 149.99, 25, 'NFC_FASH_002', '/placeholder.svg?height=300&width=300'),
(2, 'Sunglasses', 'UV protection designer sunglasses', 89.99, 40, 'NFC_FASH_003', '/placeholder.svg?height=300&width=300');

-- Insert sample products for Gourmet Delights (store_id: 3)
INSERT INTO products (store_id, name, description, price, stock_quantity, nfc_tag_id, image_url) VALUES
(3, 'Artisan Coffee Beans', 'Premium single-origin coffee beans', 24.99, 60, 'NFC_GOUR_001', '/placeholder.svg?height=300&width=300'),
(3, 'Organic Honey', 'Raw organic wildflower honey', 18.99, 45, 'NFC_GOUR_002', '/placeholder.svg?height=300&width=300'),
(3, 'Gourmet Chocolate', 'Handcrafted dark chocolate selection', 34.99, 35, 'NFC_GOUR_003', '/placeholder.svg?height=300&width=300');
