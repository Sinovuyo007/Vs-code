-- Create schema
CREATE DATABASE IF NOT EXISTS company;

-- Use schema
USE company;

-- Create table
CREATE TABLE IF NOT EXISTS employees (
    employee_id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone_number VARCHAR(20),
    hire_date DATE NOT NULL,
    job_title VARCHAR(50) NOT NULL,
    department VARCHAR(50),
    salary DECIMAL(10, 2) NOT NULL,
    status VARCHAR(20) DEFAULT 'active'
);

-- Insert sample employee
INSERT INTO employees (first_name, last_name, email, phone_number, hire_date, job_title, department, salary)
VALUES ('John', 'Doe', 'john.doe@example.com', '555-1234', '2024-06-01', 'Software Engineer', 'IT', 80000.00);

-- Select all employees
SELECT * FROM employees;
