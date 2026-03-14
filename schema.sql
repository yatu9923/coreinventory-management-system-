CREATE DATABASE coreinventory; 
USE coreinventory; 
CREATE TABLE users ( 
    id INT AUTO_INCREMENT PRIMARY KEY, 
    name VARCHAR(100), 
    email VARCHAR(100) UNIQUE, 
    password VARCHAR(255) 
); 
CREATE TABLE products ( 
    id INT AUTO_INCREMENT PRIMARY KEY, 
    name VARCHAR(100), 
    sku VARCHAR(50), 
    category VARCHAR(50), 
    unit VARCHAR(20), 
    stock INT DEFAULT 0 
); 
CREATE TABLE receipts ( 
    id INT AUTO_INCREMENT PRIMARY KEY, 
    supplier VARCHAR(100), 
    product_id INT, 
    quantity INT, 
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP, 
    FOREIGN KEY (product_id) REFERENCES products(id) 
); 
CREATE TABLE deliveries ( 
    id INT AUTO_INCREMENT PRIMARY KEY, 
    customer VARCHAR(100), 
    product_id INT, 
    quantity INT, 
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP, 
    FOREIGN KEY (product_id) REFERENCES products(id) 
);
