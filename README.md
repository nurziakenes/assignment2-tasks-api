# Assignment 2 — Tasks API with Express

## Student Information

- Name: Kenes Nurziya
- Group: SE-2536
- Last digit of Student ID: 0
- Variant: 0 — Tasks

## Project Description

This project is a REST API for managing tasks using
Express 5 and MVC architecture. It supports CRUD operations,
filtering, validation, request logging and error handling.

## Technologies

- Node.js LTS
- Express 5
- JavaScript
- JSON
- Git
- Postman

## Installation

```bash
npm install
```

## Running the Application

Start the server:

```bash
npm start
```

Development mode:

```bash
npm run dev
```

The server runs at http://localhost:3000 by default.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API information |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get one task |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Replace a task |
| PATCH | /api/tasks/:id | Partially update a task |
| DELETE | /api/tasks/:id | Delete a task |

Filtering example:

GET /api/tasks?status=done

## Architecture

The application first receives an HTTP request through
Express middleware, which generates a request ID,
logs the request and parses the JSON body.

The router selects the appropriate controller and runs
validation middleware when necessary.

The controller calls the model to read or modify tasks,
and the model stores data in a JSON file.

The controller sends a JSON response with the appropriate
HTTP status code.

## What Express Replaced from Assignment 1

1. Manual HTTP server creation with http.createServer().
2. Manual routing with if statements.
3. Manual request body parsing with streams.
4. Manual URL and route parameter parsing.
5. Manual JSON response serialization.
6. Repeated asynchronous error handling in controllers.

## Middleware

- requestId: generates a unique request ID.
- logger: logs requests, response status and duration.
- validate: validates request data using model rules.
- allowMethods: handles unsupported HTTP methods.
- notFound: handles unknown routes.
- errorHandler: handles unexpected errors and invalid JSON.

## Data Storage

Tasks are stored in data/tasks.json using asynchronous
file operations with fs/promises.

## Testing

The Postman Collection v2.1 contains seven API requests
and five error cases.

The collection is located in:

postman/assignment2.postman_collection.json

## AI Usage Statement

ChatGPT was used to explain the assignment requirements,
provide code examples and implementation guidance,
and assist with testing and documentation.