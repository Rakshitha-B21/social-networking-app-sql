# Social Networking App – SQL Project

A mini social networking database project inspired by platforms like Facebook and Instagram. This project uses MySQL to manage users, posts, followers, likes, and post engagement.

## Project Objectives

- Store and manage user details.
- Create and manage posts.
- Allow users to follow other users.
- Record likes on posts.
- Generate social media feeds.
- Analyze post engagement using SQL queries.

## Technologies Used

- MySQL
- SQL
- Visual Studio Code
- Git and GitHub

## Database Schema

The project contains four main tables:

1. **Users** – Stores user information.
2. **Post** – Stores posts created by users.
3. **Follow** – Maintains follower and following relationships.
4. **PostLike** – Stores likes given to posts.

## SQL Concepts Covered

- Primary Keys and Foreign Keys
- Composite Primary Keys
- Constraints
- Joins
- Aggregate Functions
- GROUP BY and HAVING
- Subqueries
- NOT EXISTS and NOT IN
- Views
- Window Functions
- ON DELETE CASCADE

## Project Structure

```text
social-networking-app-sql/
│
├── README.md
├── database/
│   ├── 01_create_database.sql
│   ├── 02_create_tables.sql
│   ├── 03_insert_sample_data.sql
│   ├── 04_core_queries.sql
│   ├── 05_view_and_bonus.sql
│   └── 06_cascade_test.sql
│
└── screenshots/
```

## How to Run

1. Install MySQL Server and MySQL Workbench.
2. Open the SQL files in MySQL Workbench.
3. Execute the files in numerical order.
4. Run the queries and view the results.

## Project Outcome

This project demonstrates how relational database concepts and SQL queries can be used to build and manage the database of a basic social networking application.

## Author

**Rakshitha B**