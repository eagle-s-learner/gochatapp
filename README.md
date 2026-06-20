# Chat Application 🚀

A feature-rich real-time chat application built using **Golang**, **Redis Stack**, **WebSockets**, and **ReactJS (Chakra UI)**.

This project supports:
- One-to-one chat
- User authentication (register/login)
- Contact management
- Real-time messaging using WebSockets
- Chat history using Redis Search
- RedisJSON-based message storage

---

## 📌 Architecture Overview

The system consists of 4 main parts:

### 1. HTTP Server (Golang)
Handles:
- User registration
- Login
- Contact verification
- Contact list
- Chat history APIs

---

### 2. WebSocket Server (Golang)
Handles:
- Real-time messaging
- Persistent client connections
- Message broadcasting between users

---

### 3. Redis Stack (Database Layer)
Used for:
- User data storage (`SET`)
- Contact list (`SORTED SET`)
- Chat storage (`RedisJSON`)
- Chat search (`RedisSearch`)

---

### 4. Frontend (ReactJS + Chakra UI)
Handles:
- UI (login/register/chat screen)
- WebSocket client connection
- Contact list & messaging UI

---

## 📁 Project Structure
```
gochatapp
│
├── client/ # React frontend
├── model/ # Data schemas (Chat, Contact)
├── pkg/
│ ├── httpserver/ # REST API handlers
│ ├── redisrepo/ # Redis database layer
│ └── ws/ # WebSocket server
│
├── .env # Redis credentials
├── main.go # Entry point
├── go.mod
├── go.sum
```

---

## ⚙️ Prerequisites

Make sure you have installed:

- Go >= 1.17
- Node.js >= 16
- npm
- Redis Stack (or Redis Cloud account)

---

## 🔐 Redis Setup (.env file)

Create a `.env` file in the root directory:

```env
REDIS_CONNECTION_STRING=your_redis_endpoint:port
REDIS_PASSWORD=your_redis_password

````
---

