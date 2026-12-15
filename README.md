# Social Networking App – SQL Project

A mini social networking application inspired by platforms like Facebook and Instagram. It uses a **MySQL database** and a lightweight **Node.js + Express** web application.

## Features

- Store users, posts, follow relationships, and likes.
- View a feed containing your posts and posts from people you follow.
- Publish a post.
- Like a post and follow another user.
- View post engagement insights.
- Demonstrate joins, aggregate functions, subqueries, views, window functions, and cascading deletes.

## Technologies

- MySQL and MySQL Workbench
- Node.js and Express
- HTML, CSS, JavaScript
- Git and GitHub

## Database Schema

| Table | Purpose |
|---|---|
| Users | Stores user details |
| Post | Stores posts created by users |
| Follow | Stores follower/following relationships |
| PostLike | Stores likes on posts |

## Project Structure

```text
social-networking-app-sql/
├── database/
│   ├── 01_create_database.sql
│   ├── 02_create_tables.sql
│   ├── 03_insert_sample_data.sql
│   ├── 04_core_queries.sql
│   ├── 05_view_and_bonus.sql
│   └── 06_cascade_test.sql
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## 1. Set Up the Database

1. Install MySQL Server and MySQL Workbench.
2. Open the SQL files in the `database` folder using MySQL Workbench.
3. Execute files in numerical order: `01`, `02`, `03`, `04`, `05`, then `06`.
4. The cascade test uses a transaction and rolls back its test deletion.

## 2. Configure the Web App

Make sure Node.js is installed. In the project folder, run:

```bash
npm install
```

Copy `.env.example` to a new file named `.env`, then enter your local MySQL password:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=social_network_db
```

Do not upload your actual `.env` file or database password to GitHub.

## 3. Start the Application

```bash
npm start
```

Open **http://localhost:3000** in your browser. The API health check is available at **http://localhost:3000/api/health**.

The sample interface uses user ID `1` as the current demo account. You can change `CURRENT_USER_ID` in `public/app.js` to another sample user ID.

## SQL Concepts Demonstrated

- Primary keys, foreign keys, unique and check constraints
- Composite primary keys
- INNER JOIN and LEFT JOIN
- COUNT, GROUP BY, and HAVING
- Subqueries, NOT EXISTS, and NOT IN
- Views
- RANK() window function
- ON DELETE CASCADE

## Author

**Rakshitha B**
