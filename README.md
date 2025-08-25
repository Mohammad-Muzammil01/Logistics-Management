# GreenCart Logistics

## ❖ Project Overview

GreenCart Logistics is a robust backend system designed to power a modern logistics and supply chain management application. It provides a secure and scalable foundation for user management, authentication, and role-based access control (RBAC).

The core purpose of this project is to:
-   Manage different user roles (e.g., `admin`, `manager`, `viewer`).
-   Handle secure user registration and authentication using JSON Web Tokens (JWT).
-   Implement security features like password hashing, login attempt tracking, account locking, and secure password resets.
-   Provide a clean, RESTful API for a client-side application to interact with.

---


## 🚀 Live Demo

🌐 [Visit the Live App](https://cff3r8fv-3000.inc1.devtunnels.ms/)

## ❖ Tech Stack

### Backend
-   **Runtime Environment:** Node.js
-   **Framework:** Express.js
-   **Database:** MongoDB
-   **ODM:** Mongoose
-   **Authentication:** JSON Web Token (jsonwebtoken)
-   **Password Hashing:** bcryptjs
-   **Environment Variables:** dotenv

### Frontend (Example)
-   **Framework/Library:** React
-   **HTTP Client:** Axios
-   **Styling:** Tailwind CSS / Material-UI

---

## ❖ Setup Instructions

Follow these steps to get the project running on your local machine for development and testing purposes.

### Prerequisites
-   Node.js (v16 or higher)
-   npm or yarn
-   MongoDB installed and running.

### Backend Setup

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url>
    cd GreenCart-Logistics/backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create an environment file:**
    Create a `.env` file in the `backend` directory and add the necessary environment variables (see section below).

4.  **Start the server:**
    ```bash
    # For development with automatic restart
    npm run dev

    # For production
    npm start
    ```
    The server will be running on `http://localhost:PORT` (e.g., `http://localhost:5000`).

### Frontend Setup

1.  **Navigate to the frontend directory:**
    ```bash
    cd ../frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create an environment file:**
    Create a `.env` file in the `frontend` directory and add the necessary environment variables.
    ```
    REACT_APP_API_URL=http://localhost:5000/api/v1
    ```

4.  **Start the development server:**
    ```bash
    npm start
    ```
    The frontend application will be available at `http://localhost:3000`.

---

## ❖ Environment Variables

To run the backend, you need to create a `.env` file in the `/backend` directory with the following variables. **Do not commit this file to version control.**

```ini
# Server Configuration
PORT=5000

# Database Configuration
MONGO_URI=mongodb://localhost:27017/greencart-logistics

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-that-is-at-least-32-characters-long
JWT_EXPIRES_IN=7d

# Password Reset Email Configuration (Example using Mailtrap)
# You will need to implement an email sending service for this to work.
EMAIL_HOST=smtp.mailtrap.io
EMAIL_PORT=2525
EMAIL_USER=your-mailtrap-user
EMAIL_PASS=your-mailtrap-password
```

---

## ❖ Deployment Instructions

This application is designed to be deployed on platforms like Heroku, Render, or any cloud provider that supports Node.js.

### Example Deployment (Backend on Render)

1.  **Push your code to a Git provider** (GitHub, GitLab).
2.  **Create a new "Web Service" on Render** and connect your repository.
3.  **Set the Build Command:** `npm install`
4.  **Set the Start Command:** `npm start`
5.  **Add Environment Variables:** Go to the "Environment" tab and and add all the variables from your `.env` file. Use a production-grade `MONGO_URI` (e.g., from MongoDB Atlas) and a secure `JWT_SECRET`.
6.  **Deploy!** Render will automatically build and deploy your application.

### Frontend Deployment (Vercel)

1.  **Push your code to a Git provider.**
2.  **Import your project into Vercel.**
3.  **Configure Environment Variables:** Add `REACT_APP_API_URL` and point it to your deployed backend URL.
4.  **Deploy.** Vercel will handle the rest.

---

## ❖ API Documentation

The API root is `/api/v1`.

### Authentication

#### `POST /users/register`
Registers a new user.

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "username": "johndoe",
  "email": "john.doe@example.com",
  "password": "password123",
  "passwordConfirm": "password123"
}
```

**Success Response (201):**
```json
{
  "status": "success",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "data": {
    "user": {
      "role": "manager",
      "isActive": true,
      "_id": "63f8b9c4a1d2c3b4e5f6a7b8",
      "firstName": "John",
      "lastName": "Doe",
      "username": "johndoe",
      "email": "john.doe@example.com",
      "fullName": "John Doe"
    }
  }
}
```

**Error Response (400):**
```json
{
  "status": "fail",
  "message": "Invalid input data. Username must be at least 3 characters"
}
```

---

#### `POST /users/login`
Logs in an existing user and returns a JWT.

**Request Body:**
```json
{
  "username": "johndoe",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "status": "success",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "data": {
    "user": {
      "_id": "63f8b9c4a1d2c3b4e5f6a7b8",
      "firstName": "John",
      "lastName": "Doe",
      "username": "johndoe",
      "email": "john.doe@example.com",
      "role": "manager"
    }
  }
}
```

**Error Response (401):**
```json
{
  "status": "fail",
  "message": "Invalid credentials"
}
```
*Note: If login fails 5 times, the account will be locked for 2 hours.*

---

#### `POST /users/forgotPassword`
Initiates the password reset process. An email with a reset token would be sent to the user.

**Request Body:**
```json
{
  "email": "john.doe@example.com"
}
```

**Success Response (200):**
```json
{
  "status": "success",
  "message": "Token sent to email!"
}
```

---

#### `PATCH /users/resetPassword/:token`
Resets the user's password using the token from the email.

**Request Body:**
```json
{
  "password": "newPassword456",
  "passwordConfirm": "newPassword456"
}
```

**Success Response (200):**
```json
{
  "status": "success",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "data": {
    "user": {
      "_id": "63f8b9c4a1d2c3b4e5f6a7b8",
      "username": "johndoe",
      "email": "john.doe@example.com"
    }
  }
}
```

**Error Response (400):**
```json
{
  "status": "fail",
  "message": "Token is invalid or has expired"
}
```

### User Management (Protected Routes)

*Authentication required. Provide JWT in `Authorization` header: `Bearer <TOKEN>`*

#### `GET /users/me`
Get the profile of the currently logged-in user.

**Success Response (200):**
```json
{
  "status": "success",
  "data": {
    "user": {
      "_id": "63f8b9c4a1d2c3b4e5f6a7b8",
      "firstName": "John",
      "lastName": "Doe",
      "username": "johndoe",
      "email": "john.doe@example.com",
      "role": "manager",
      "lastLogin": "2023-02-24T12:00:00.000Z"
    }
  }
}
```
