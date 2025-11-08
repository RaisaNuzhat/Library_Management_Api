# Library Management API

### Overview  
The **Library Management API** is a RESTful backend built using **TypeScript**, **Express.js**, and **MongoDB (Mongoose)**.  
It enables efficient management of books, borrowing records, and provides insightful reports using the **MongoDB Aggregation Pipeline**.

## Features
- **Book Management**
  - Add, update, delete, and retrieve books.
  - Validation for genres, copies, and ISBN uniqueness.
- **Borrow System**
  - Borrow books with quantity & due date.
  - Automatically updates book availability and copies.
- **Borrow Summary**
  - Aggregation-based report showing total borrowed quantity per book.
-  **Mongoose Validation**
  - Strong schema validation for all data fields.
-  **Environment Variables**
  - Secure configuration using `.env`.

##  Tech Stack

| Technology | Purpose |
|-------------|----------|
| **TypeScript** | Type safety and clean structure |
| **Express.js** | REST API framework |
| **MongoDB** | NoSQL database |
| **Mongoose** | ODM for MongoDB |
| **dotenv** | Environment variable management |
| **Nodemon / ts-node** | Hot reload for development |

## API Endpoints
## Book
| Method     | Endpoint             | Description                                   |
| ---------- | -------------------- | --------------------------------------------- |
| **POST**   | `/api/books`         | Add a new book                                |
| **GET**    | `/api/books`         | Get all books (supports filter, sort & limit) |
| **GET**    | `/api/books/:bookId` | Get a single book by ID                       |
| **PUT**    | `/api/books/:bookId` | Update a book                                 |
| **DELETE** | `/api/books/:bookId` | Delete a book                                 |


## Borrow

| Method   | Endpoint      | Description                          |
| -------- | ------------- | ------------------------------------ |
| **POST** | `/api/borrow` | Borrow a book                        |
| **GET**  | `/api/borrow` | Borrowed books summary (aggregation) |
