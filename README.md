# Simple CRUD Blog Backend

This is a simple backend API for a CRUD blogging app, built with Express.js and PostgreSQL.

## Features
- Create, Read, Update, and Delete blog posts.
- No authentication required.
- Connects to a PostgreSQL database.

## Prerequisites
- Node.js (v14 or higher recommended)
- PostgreSQL (running locally or via a cloud provider)

## Setup Instructions

1. **Install Dependencies**
   Run the following command in the root directory:
   ```bash
   npm install
   ```

2. **Database Setup**
   Ensure your PostgreSQL server is running. 
   Use the provided `database.sql` to create the database and table:
   - Connect to PostgreSQL (e.g., using `psql` or pgAdmin).
   - Create a database named `blog_db`.
   - Connect to `blog_db` and run the table creation script from `database.sql`.

3. **Environment Variables**
   Create a `.env` file in the root directory based on `.env.example` (or rename `.env.example` to `.env`). Update the variables with your PostgreSQL credentials:
   ```env
   PORT=3000
   DB_USER=postgres
   DB_PASSWORD=your_password
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=blog_db
   ```

4. **Start the Server**
   - For development (with auto-restart):
     ```bash
     npm run dev
     ```
   - For production:
     ```bash
     npm start
     ```
   The server will run on `http://localhost:3000` (or the port you specified).

## API Endpoints

All endpoints start with `/api`.

### 1. Create a Blog
- **URL**: `/api/blogs`
- **Method**: `POST`
- **Body** (JSON):
  ```json
  {
    "title": "My First Blog",
    "content": "This is the content of my first blog.",
    "author_name": "John Doe"
  }
  ```
- **Example cURL**:
  ```bash
  curl -X POST http://localhost:3000/api/blogs -H "Content-Type: application/json" -d "{\"title\": \"My First Blog\", \"content\": \"This is the content.\", \"author_name\": \"John\"}"
  ```

### 2. Get All Blogs
- **URL**: `/api/blogs`
- **Method**: `GET`
- **Example cURL**:
  ```bash
  curl http://localhost:3000/api/blogs
  ```

### 3. Get a Specific Blog
- **URL**: `/api/blogs/:id`
- **Method**: `GET`
- **Example cURL**:
  ```bash
  curl http://localhost:3000/api/blogs/1
  ```

### 4. Update a Blog
- **URL**: `/api/blogs/:id`
- **Method**: `PUT`
- **Body** (JSON):
  ```json
  {
    "title": "Updated Title",
    "content": "Updated content."
  }
  ```
- **Example cURL**:
  ```bash
  curl -X PUT http://localhost:3000/api/blogs/1 -H "Content-Type: application/json" -d "{\"title\": \"Updated Title\"}"
  ```

### 5. Delete a Blog
- **URL**: `/api/blogs/:id`
- **Method**: `DELETE`
- **Example cURL**:
  ```bash
  curl -X DELETE http://localhost:3000/api/blogs/1
  ```
