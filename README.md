# Plant Pal
## Description
- Plant Pal is a web application that provides users with specific, helpful information about different plants so that their garden can thrive.
- The search bar and favorite plant features allow users to easily find and revisit the specific information that they need.

## Motivation
- We wanted to create an application that would allow home gardeners of all skill levels to easily access the information they need to successfully grow a variety of plants.
- Other sources of information either provide too much or too little data, which can be overwhelming or unhelpful.

## Tech/Framework Used
- Built with...
    * React
    * Vite
    * Node.js
    * Express
    * SQL Database
    * JWT Authentication
    * Azure App Service
    * Azure Static Web Apps

## Features
- User registration and login
- JWT‑based authentication
- Protected API routes
- Plant collection management (add, view, delete)
- Full frontend‑backend integration
- Cloud deployment with CI/CD

## Code Example
- Example: Authenticated API Request

```
fetch("/plants", {
headers: {
Authorization: `Bearer ${token}`
}
})
.then(res => res.json())
.then(data => console.log(data));
```

This example shows how protected API routes are accessed using a JWT token.

## Installation
- Prerequisites
    * Node.js
    * npm
    * SQL database
- Backend Setup
    * cd backend
    * npm install
    * npm run start
- Create a .env file in backend/ :
    * DB_HOST=your_database_host
    * DB_USER=your_database_user
    * DB_PASSWORD=your_database_password
    * DB_NAME=your_database_name
    * JWT_SECRET=your_jwt_secret
- Frontend Setup
    * cd frontend
    * npm install
    * npm run dev

## API Reference
- Authentication
    * POST /auth/register
    * POST /auth/login
- Users
    * GET /user/:id
- Plants
    * GET /plants
    * POST /plants
    * DELETE /plants/:id
- All protected routes require a valid JWT token.

## Credits
- Developers:
    * Julius Bonner
    * Ben Burris
    * Jakob Crans
    * Michael Dugan
    * Jacob Lancaster
    * Zach Oswald
    * Timothy Phelps
 
## Note
* Originally developed as a team project in a GitHub organization, this is my personal mirror of the repository.
