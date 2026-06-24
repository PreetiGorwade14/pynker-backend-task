# Pynker Backend Engineering Task

A REST API built using Node.js, Express.js, SQLite, JWT Authentication, and bcryptjs.

## Features

- User Registration
- User Login
- JWT Authentication
- Follow Users
- Unfollow Users
- Get Followers List
- Password Hashing using bcryptjs
- SQLite Database

## Tech Stack

- Node.js
- Express.js
- SQLite3
- JWT (jsonwebtoken)
- bcryptjs
- dotenv

## Project Structure

```text
controllers/
database/
middleware/
routes/
server.js
package.json
```

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd pynker-backend-task
```

### Install Dependencies

```bash
npm install
```

### Create .env File

```env
PORT=5000
JWT_SECRET=your_secret_key
```

### Start Server

```bash
npm run dev
```

Server runs on:

```text
http://localhost:5000
```

---

## API Endpoints

### Register User

```http
POST /api/auth/register
```

Request:

```json
{
  "name": "Preeti",
  "email": "preeti@gmail.com",
  "password": "123456"
}
```

---

### Login User

```http
POST /api/auth/login
```

Request:

```json
{
  "email": "preeti@gmail.com",
  "password": "123456"
}
```

---

### Follow User

```http
POST /api/users/:id/follow
```

Authorization:

```text
Bearer <JWT_TOKEN>
```

---

### Unfollow User

```http
DELETE /api/users/:id/follow
```

Authorization:

```text
Bearer <JWT_TOKEN>
```

---

### Get Followers

```http
GET /api/users/:id/followers
```

No authentication required.

---

## Edge Cases Handled

- Duplicate Email Registration
- Invalid Login Credentials
- Following Yourself
- Following Same User Twice
- Invalid JWT Token
- Unfollowing Non-followed Users

## Author

Preeti Gorwade