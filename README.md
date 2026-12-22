# Cost Manager - Asynchronous RESTful Server

A backend server for tracking personal expenses and generating monthly reports by category.
Built as a team project for the Asynchronous Server-Side Development course (B.Sc. Computer Science, HIT).

## Tech Stack
- Node.js / Express
- MongoDB with Mongoose
- dotenv for environment configuration
- Postman for API testing

## Features
- User sign-up
- Add cost items with automatic date filling when no date is given
- Monthly reports grouped by category
- Schema-level validation: valid calendar dates, month range, allowed categories, non-negative sums

## API Endpoints

| Method | Endpoint           | Description                          |
|--------|--------------------|--------------------------------------|
| POST   | /signup            | Create a new user                    |
| POST   | /addcost           | Add a cost item for a user           |
| GET    | /report            | Get a monthly report by category     |
| GET    | /about             | List the project developers          |

Example report request:

    GET /report?user_id=123&year=2024&month=6

Categories: food, health, housing, sport, education, transportation, other

## Setup
1. Clone the repository and install dependencies:

       npm install

2. Create a `.env` file in the project root:

       DB_USER=<your MongoDB connection string>
       PORT=8000

3. Start the server:

       node server.js
