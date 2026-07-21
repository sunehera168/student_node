# 🎓 Student Management REST API

A RESTful API for managing student records built with **Node.js**, **Express.js**, **Sequelize ORM**, and **SQLite**. The API supports complete CRUD operations, validation, pagination, search functionality, and interactive API documentation using Swagger.

---

## 🚀 Features

- ✅ Create Student
- ✅ Get All Students
- ✅ Get Student by ID
- ✅ Update Student
- ✅ Delete Student
- ✅ Pagination
- ✅ Search by Name
- ✅ Search by Email
- ✅ Request Validation
- ✅ Standard JSON Responses
- ✅ Swagger API Documentation

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- Sequelize ORM
- SQLite
- Express Validator
- Swagger UI

---

## 📂 Project Structure

```text
student_node/
│
├── config/              # Database configuration
├── controllers/         # Business logic for API operations
├── middleware/          # Request validation handling
├── models/              # Database models
├── routes/              # API routes
├── validations/         # Input validation rules
├── node_modules/        # Project dependencies
├── student.db           # SQLite database
├── server.js            # Application entry point
├── package.json         # Project dependencies and scripts
└── README.md            # Project documentation
```


---

## 📖 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/students` | Create a student |
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get student by ID |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

---

## 🔍 Query Parameters

| Parameter | Description |
|-----------|-------------|
| `page` | Pagination page number |
| `limit` | Number of records per page |
| `search` | Search by student name or email |

Example:

```
GET /api/students?page=1&limit=10&search=sune
```

---



## ▶️ Run the Project

```bash
npm run dev
```

---

## 📚 Swagger Documentation

After running the server, open:

```
http://localhost:3000/api-docs
```

---

## 🧪 Testing

You can test the API using:

- Postman
- Swagger UI

---

## 📄 Sample Response

```json
{
  "status": "success",
  "message": "Student created successfully",
  "data": {
    "id": 1,
    "name": "Tasnuva Akter",
    "email": "ms.akter99@gmail.com"
  }
}
```

---

## 👩‍💻 Author

**Sune Hera Akter**

GitHub: https://github.com/sunehera168
