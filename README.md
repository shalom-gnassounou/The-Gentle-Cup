# The Gentle Cup – Backend

Backend API built with Node.js and Express for managing the data of The Gentle Cup application.
Demo online : https://the-gentle-cup.netlify.app/

## Overview
This backend provides secure REST endpoints for user management, recipe handling, and data import/export.  
It is designed to work with the Angular frontend of the project.

## Features
- JWT authentication (login, protected routes)
- User management (CRUD)
- Recipe management (CRUD)
- Import/export of structured data (JSON / CSV)
- MySQL database integration
- Input validation and error handling
- Separation of concerns (controllers, services, routes)

## Tech Stack
- Node.js
- Express.js
- MySQL
- JWT (jsonwebtoken)
- bcrypt
- dotenv

## Project Structure
/src
/controllers
/routes
/services
/models
/middlewares


## Installation
1. Clone the repository  
2. Install dependencies
3. npm Install


3. Configure environment variables  
Create a `.env` file with your database credentials and JWT secret.

4. Start the server  
npm start


## API Endpoints (Examples)
### Auth
- `POST /auth/login`
- `POST /auth/register`

### Recipes
- `GET /recipes`
- `POST /recipes`
- `PUT /recipes/:id`
- `DELETE /recipes/:id`


## Notes
This backend is part of a full-stack project developed during my Web & Web Mobile Developer certification (2026).  
It is intended to demonstrate API design, data manipulation, authentication, and integration with a modern frontend.
