	# 🔐 Authentication Hub

A modern, session-based authentication system built with **TypeScript**, **Redis**, and **Docker**. This project focuses on implementing secure authentication flows with server-side sessions and automated documentation.

## 🚀 Technical Highlights

*   **Session Management**: Implemented server-side sessions using **Redis** for fast, scalable state management.
*   **Security**: Used **Argon2** for industry-standard password hashing and secure HTTP-only cookies.
*   **Strong Typing**: High-quality **TypeScript** implementation, including advanced Mongoose model/method typing.
*   **API Documentation**: Integrated **Swagger (OpenAPI 3.0)** for interactive API exploration.
*   **Containerization**: Fully orchestrated with **Docker & Docker Compose** (Node.js + MongoDB + Redis).
*   **Error Handling**: Centralized global error handling with custom `AppError` architecture.

## 🛠️ Stack

- **Backend**: Express.js, TypeScript
- **Database**: MongoDB (Mongoose)
- **Session Store**: Redis
- **Docs**: Swagger UI
- **DevOps**: Docker, Docker Compose

## 🏁 Quick Start

1. **Spin up the stack**:
   ```bash
   docker-compose up --build
   ```
2. **Access the docs**:
   Head to `http://localhost:3000/api-docs` to test the endpoints.

---
*Created as part of a deep dive into session-based security and backend orchestration.*
