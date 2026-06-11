-- User Story 1 — Database Setup (DDL)

-- 1. Create a database named TechNovaDB.
CREATE DATABASE IF NOT EXISTS TechNovaDB;
USE TechNovaDB;

-- 2. Create the following tables with appropriate data types, constraints, and normalization rules

-- Department(DeptID, DeptName, Location)
CREATE TABLE Department (
    DeptID INT AUTO_INCREMENT PRIMARY KEY,
    DeptName VARCHAR(100) NOT NULL,
    Location VARCHAR(100)
);

-- Employee(EmpID, EmpName, Gender, DOB, HireDate, DeptID)
CREATE TABLE Employee (
    EmpID INT AUTO_INCREMENT PRIMARY KEY,
    EmpName VARCHAR(100) NOT NULL,
    Gender ENUM('Male', 'Female', 'Other'),
    DOB DATE,
    HireDate DATE,
    DeptID INT,
    FOREIGN KEY (DeptID) REFERENCES Department(DeptID) ON DELETE SET NULL
);

-- Project(ProjectID, ProjectName, DeptID, StartDate, EndDate)
CREATE TABLE Project (
    ProjectID INT AUTO_INCREMENT PRIMARY KEY,
    ProjectName VARCHAR(100) NOT NULL,
    DeptID INT,
    StartDate DATE,
    EndDate DATE,
    FOREIGN KEY (DeptID) REFERENCES Department(DeptID) ON DELETE SET NULL
);

-- Performance(EmpID, ProjectID, Rating, ReviewDate)
CREATE TABLE Performance (
    EmpID INT,
    ProjectID INT,
    Rating INT CHECK (Rating >= 1 AND Rating <= 5),
    ReviewDate DATE,
    PRIMARY KEY (EmpID, ProjectID, ReviewDate),
    FOREIGN KEY (EmpID) REFERENCES Employee(EmpID) ON DELETE CASCADE,
    FOREIGN KEY (ProjectID) REFERENCES Project(ProjectID) ON DELETE CASCADE
);

-- Reward(EmpID, RewardMonth, RewardAmount)
CREATE TABLE Reward (
    EmpID INT,
    RewardMonth DATE,
    RewardAmount DECIMAL(10, 2),
    PRIMARY KEY (EmpID, RewardMonth),
    FOREIGN KEY (EmpID) REFERENCES Employee(EmpID) ON DELETE CASCADE
);

-- 4. Create an index on EmpName and DeptID to optimize frequent lookups.
CREATE INDEX idx_employee_name ON Employee(EmpName);
CREATE INDEX idx_employee_dept ON Employee(DeptID);


-- User Story 2 — Insert and Manage Data (DML)

-- 1. Insert at least 5 records each into Department, Employee, Project, Performance, and Reward tables.

INSERT INTO Department (DeptName, Location) VALUES
('HR', 'New York'),
('Engineering', 'San Francisco'),
('Sales', 'Chicago'),
('Marketing', 'Los Angeles'),
('Finance', 'New York');

INSERT INTO Employee (EmpName, Gender, DOB, HireDate, DeptID) VALUES
('John Doe', 'Male', '1990-05-15', '2015-06-01', 1),
('Jane Smith', 'Female', '1985-08-20', '2012-03-15', 2),
('Michael Johnson', 'Male', '1992-11-10', '2018-09-01', 2),
('Emily Davis', 'Female', '1995-02-25', '2020-01-10', 3),
('David Brown', 'Male', '1988-07-30', '2016-11-20', 4);

INSERT INTO Project (ProjectName, DeptID, StartDate, EndDate) VALUES
('Recruitment Drive', 1, '2023-01-01', '2023-03-31'),
('App Redesign', 2, '2023-02-01', '2023-08-31'),
('API Development', 2, '2023-04-01', '2023-12-31'),
('Q3 Sales Campaign', 3, '2023-07-01', '2023-09-30'),
('Brand Awareness', 4, '2023-05-01', '2023-10-31');

INSERT INTO Performance (EmpID, ProjectID, Rating, ReviewDate) VALUES
(1, 1, 4, '2023-04-05'),
(2, 2, 5, '2023-09-10'),
(3, 3, 3, '2023-12-15'),
(4, 4, 4, '2023-10-05'),
(5, 5, 5, '2023-11-01');

INSERT INTO Reward (EmpID, RewardMonth, RewardAmount) VALUES
(1, '2023-04-01', 500.00),
(2, '2023-09-01', 1500.00),
(3, '2023-12-01', 800.00),
(4, '2023-10-01', 1200.00),
(5, '2023-11-01', 2000.00);

-- 2. Update one employee’s department.
UPDATE Employee 
SET DeptID = 3 
WHERE EmpID = 1;

-- 3. Delete one reward record where the amount is less than 1000.
DELETE FROM Reward 
WHERE RewardAmount < 1000 
LIMIT 1;

-- ==============================================================================
-- User Story 3 — Generate Insights (DQL, Aggregate and Date Functions)
-- ==============================================================================

-- 1. Retrieve all employees who joined after 2019-01-01.
SELECT * FROM Employee 
WHERE HireDate > '2019-01-01';

-- 2. Find the average performance rating of employees in each department.
SELECT d.DeptName, AVG(p.Rating) AS AverageRating
FROM Department d
JOIN Employee e ON d.DeptID = e.DeptID
JOIN Performance p ON e.EmpID = p.EmpID
GROUP BY d.DeptName;

-- 3. List employees with their age (use a date function).
SELECT EmpName, TIMESTAMPDIFF(YEAR, DOB, CURDATE()) AS Age
FROM Employee;

-- 4. Find the total rewards given in the current year.
SELECT SUM(RewardAmount) AS TotalRewardsCurrentYear
FROM Reward
WHERE YEAR(RewardMonth) = YEAR(CURDATE());

-- 5. Retrieve employees who have received rewards greater than 2000.
SELECT e.EmpName, r.RewardAmount
FROM Employee e
JOIN Reward r ON e.EmpID = r.EmpID
WHERE r.RewardAmount > 2000;


-- ==============================================================================
-- User Story 4 — Advanced Queries (Joins and Subqueries)
-- ==============================================================================

-- 1. Display Employee Name, Department Name, Project Name, and Rating using appropriate joins.
SELECT e.EmpName, d.DeptName, proj.ProjectName, p.Rating
FROM Employee e
JOIN Department d ON e.DeptID = d.DeptID
JOIN Performance p ON e.EmpID = p.EmpID
JOIN Project proj ON p.ProjectID = proj.ProjectID;

-- 2. Find the highest-rated employee in each department using a subquery.
SELECT d.DeptName, e.EmpName, p.Rating
FROM Department d
JOIN Employee e ON d.DeptID = e.DeptID
JOIN Performance p ON e.EmpID = p.EmpID
WHERE (e.DeptID, p.Rating) IN (
    SELECT e_sub.DeptID, MAX(p_sub.Rating)
    FROM Employee e_sub
    JOIN Performance p_sub ON e_sub.EmpID = p_sub.EmpID
    GROUP BY e_sub.DeptID
);

-- 3. List all employees who have not received any rewards using a subquery.
SELECT EmpName 
FROM Employee 
WHERE EmpID NOT IN (SELECT DISTINCT EmpID FROM Reward);


-- ==============================================================================
-- User Story 5 — Transaction Control and Optimization
-- ==============================================================================

-- 1 & 2. Begin a transaction, insert new employee, assign to a department, add performance record. Commit or Rollback.
START TRANSACTION;

-- Insert new employee (assigned to DeptID 1)
INSERT INTO Employee (EmpName, Gender, DOB, HireDate, DeptID) 
VALUES ('Sarah Connor', 'Female', '1980-01-01', CURDATE(), 1);

-- Get the auto-incremented Employee ID of the newly inserted record
SET @LastEmpID = LAST_INSERT_ID();

-- Add their performance record
INSERT INTO Performance (EmpID, ProjectID, Rating, ReviewDate) 
VALUES (@LastEmpID, 1, 5, CURDATE());

-- If all queries succeed without failing, we commit the transaction:
COMMIT;
-- Note: If any insert fails, we would use ROLLBACK; instead.


-- 3. Analyze a slow query and observe improvement using the EXPLAIN command.

-- Dropping the index created in US1 to simulate a slow query environment
DROP INDEX idx_employee_dept ON Employee;

-- Explaining a complex join query WITHOUT the index
EXPLAIN 
SELECT e.EmpName, d.DeptName, proj.ProjectName, p.Rating
FROM Employee e
JOIN Department d ON e.DeptID = d.DeptID
JOIN Performance p ON e.EmpID = p.EmpID
JOIN Project proj ON p.ProjectID = proj.ProjectID;

-- Re-creating the index to observe the performance improvement
CREATE INDEX idx_employee_dept ON Employee(DeptID);

-- Explaining the exact same query WITH the index to observe the improved query execution plan
EXPLAIN 
SELECT e.EmpName, d.DeptName, proj.ProjectName, p.Rating
FROM Employee e
JOIN Department d ON e.DeptID = d.DeptID
JOIN Performance p ON e.EmpID = p.EmpID
JOIN Project proj ON p.ProjectID = proj.ProjectID;
