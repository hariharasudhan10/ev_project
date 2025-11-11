
CREATE DATABASE IF NOT EXISTS ev_bike_db;
USE ev_bike_db;
CREATE TABLE users(id INT AUTO_INCREMENT PRIMARY KEY, username VARCHAR(50), password VARCHAR(50), role VARCHAR(10));
INSERT INTO users(username,password,role) VALUES('hari','1234','donor'),('sri','1234','receiver');
CREATE TABLE readings(id INT AUTO_INCREMENT PRIMARY KEY, role VARCHAR(10), voltage FLOAT, current FLOAT, soc FLOAT, temperature FLOAT, timestamp DATETIME DEFAULT CURRENT_TIMESTAMP);
