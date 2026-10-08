# 🚀 NexaBridge

> **Bridging Skills, Empowering Teams** — An intelligent hackathon discovery, automated skill-matching, and team collaboration platform.

---

## 📖 Table of Contents

- [About the Project](#-about-the-project)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Architecture & Modules](#-architecture--modules)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Getting Started](#-getting-started)
  - [1. Clone Repository](#1-clone-repository)
  - [2. Environment Variables](#2-environment-variables)
  - [3. Local Development](#3-local-development)
  - [4. Docker Setup](#4-docker-setup)
- [Database & Seeding](#-database--seeding)
- [API Endpoints Overview](#-api-endpoints-overview)
- [Scripts Reference](#-scripts-reference)
- [License](#-license)

---

## 🌟 About the Project

**NexaBridge** is an end-to-end platform engineered to streamline hackathon participation and team recruitment. By bridging the gap between individuals looking for teammates with specific skill sets and hackathons with unique challenge tracks, NexaBridge enables automated matchmaking, skill-gap analysis, real-time communication, and cross-college networking.

---

## ✨ Key Features

- 🎯 **Smart Matchmaking & Skill Gap Analysis**: Algorithmically matches students with teammates based on complementary skills, roles, and project requirements.
- 🏆 **Hackathons & Problem Statement Hub**: Explore active, upcoming, and past hackathons with track-wise filtering and direct team registration.
- 👥 **Team Formation & Management**: Create or join teams, manage join requests, assign roles, and handle invitations.
- 💬 **Real-time Notifications & Chat**: WebSocket-powered live notifications and updates via Socket.IO.
- 📊 **Leaderboard & Analytics**: Track individual and college-level performances, participation badges, and achievements.
- 🏫 **College Communities**: Connect and collaborate with students and mentors from specific universities and institutions.
- 🌐 **Multilingual & Responsive UI**: Internationalization (`i18next`) with rich data visualizations (Recharts) and PDF exports (`@react-pdf/renderer`).

---

## 🛠 Tech Stack

### **Frontend**
- **Framework**: React 19 (Vite + TypeScript)
- **State Management**: Zustand & TanStack Query (React Query)
- **Styling**: Tailwind CSS & Lucide Icons
- **Data Visualization**: Recharts
- **Internationalization**: i18next / react-i18next
- **Real-time**: Socket.IO Client

### **Backend**
- **Runtime**: Node.js & Express (TypeScript)
- **ORM**: Prisma ORM
- **Authentication**: JWT & Bcrypt
- **Validation**: Zod
- **Real-time / Caching**: Socket.IO & Redis
- **File Storage**: Cloudinary & Multer
- **AI Integrations**: OpenAI SDK

### **Database & Infrastructure**
- **Database**: PostgreSQL
- **Cache / PubSub**: Redis
- **Containerization**: Docker & Docker Compose

---

## 🏛 Architecture & Modules

The backend is organized into modular services:

| Module | Description |
| :--- | :--- |
| **`auth`** | User registration, login, JWT issuance, and session management |
| **`users`** | User profile, bio, skills taxonomy, and avatar handling |
| **`matchmaking`** | Match scoring engine, skill complementarity, and recommendations |
| **`hackathons`** | Hackathon lifecycle management, timelines, and prize pools |
| **`teams`** | Team creation, join requests, invites, and roster management |
| **`problems`** | Hackathon problem statements and submission tracking |
| **`colleges`** | College directory, verified student mapping, and community rankings |
| **`leaderboard`** | Global and institutional leaderboards and ranking algorithms |
| **`notifications`** | Socket-driven and persistent user notifications |
| **`stats`** | Platform analytics and aggregation metrics |

---

## 📂 Project Structure

```bash
EDI_Project/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma      # Database schema
│   │   └── seed.ts            # Database seed script
│   ├── src/
│   │   ├── modules/           # Feature-based domain modules
│   │   ├── config/            # Environment and service configurations
│   │   ├── middleware/        # Auth, error handling, validation middlewares
│   │   ├── utils/             # Helper utilities
│   │   └── server.ts          # Express + Socket.IO bootstrap
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── pages/             # Route pages (Dashboard, Teams, SkillGap, etc.)
│   │   ├── services/          # API services (Axios client)
│   │   ├── store/             # Zustand stores
│   │   └── App.tsx            # Main layout and router setup
│   └── package.json
├── docker-compose.yml         # Container definitions for Postgres, Redis, App
└── package.json               # Monorepo runner
