<div align="center">
  <img src="./client/public/logo-concepts/logo-3-wordmark.jpg" alt="Omnidesk Logo" width="460" />
  <h1>Omnidesk</h1>
  <p><strong>Collaborative Project Management &amp; Real-Time Team Workspace SaaS</strong></p>
  <p>Built for the <strong>CodeAlpha Full Stack Development Internship</strong> (Task 3)</p>
  <p>
    <a href="https://omnidesk-mu-flax.vercel.app"><strong>Live App (Vercel)</strong></a>
    &nbsp;•&nbsp;
    <a href="https://omnidesk-api-3fyf.onrender.com/api/health"><strong>Backend API Health (Render)</strong></a>
  </p>
</div>

---

## Live Deployment

- **Frontend (Vercel):** https://omnidesk-mu-flax.vercel.app
- **Backend API &amp; Socket.io (Render):** https://omnidesk-api-3fyf.onrender.com

---

## Overview

**Omnidesk** is a full-stack collaborative project management and team communication platform built with **Next.js 16**, **React 19**, **TypeScript**, **Node.js/Express**, **MongoDB**, **Redis**, **Socket.io**, and **LiveKit**. It combines drag-and-drop Kanban boards, AI-assisted task breakdown, collaborative Markdown wikis, Discord-style real-time chat & voice/video rooms, GitHub issue/PR automation, Stripe workspace billing, and containerized CI/CD deployment.

![Omnidesk Preview](./image.png)

---

## Key Features

### Project & Task Management
- **Interactive Kanban Boards**: Drag-and-drop task management powered by `@dnd-kit/core` and `@dnd-kit/sortable`, with real-time board synchronization over Socket.io.
- **AI Task Breakdown (Google Gemini)**: One-click breakdown (`POST /api/tasks/:id/ai-breakdown`) using `gemini-flash-latest` to split complex tasks into 5 prioritized, actionable sub-tasks and broadcast them live to team members.
- **Collaborative Project Wiki**: Built-in Markdown editor and live preview (`WikiTab`) with debounced auto-save and real-time collaborative updates via Socket.io (`wikiUpdated`).
- **Task Details & Attachments**: Priorities, due dates, labels, threaded comments, image attachments (Cloudinary), and multi-view workflows (Board, List, Calendar/Analytics).
- **Automated Due Date Reminders**: Hourly backend scheduler (`dueDateReminder.js`) that emails assignees and project owners via Nodemailer for tasks due today/tomorrow without duplicate sends.
- **Productivity Gamification**: Points, daily completion streaks, and milestone badges (`Productivity Master`) awarded on task completion.

### Real-Time Collaboration & Media
- **Discord-Style Chat & Servers**: Real-time text channels, typing indicators, online user presence, and message history powered by Socket.io (`@socket.io/redis-adapter` with automatic in-memory fallback).
- **HD Video & Voice Calls (LiveKit)**: In-app room token generation (`POST /api/livekit/token`), multi-participant audio/video calls, and screen sharing using `@livekit/components-react` and `livekit-client`.

### Developer & SaaS Integrations
- **GitHub OAuth & Webhook Automation**:
  - Connect GitHub accounts, browse repositories, link repos to projects, and push Kanban tasks directly to GitHub Issues.
  - Combined GitHub commits & PR activity feed per project.
  - Webhook handler (`POST /api/github/webhook`) that auto-comments on tasks referenced via `#TASK-<id>` in commits and automatically moves tasks to `review` on PR open/reopen or `done` on PR merge.
- **Discord Bot & Webhook Notifications**:
  - Sends rich Discord embed notifications on task updates and AI breakdowns.
  - `discord.js` bot tracks voice channel sessions and automatically marks daily meeting attendance after 10+ minutes in voice, plus supports creating tasks from Discord.
- **Workspaces, Invites & Stripe Billing**: Multi-member workspaces with role-based permissions (`owner`, `admin`, `member`), invite workflows, admin dashboard, and Stripe Checkout + webhook subscription handling (`free`, `pro`, `enterprise`).

### Security, Performance & DevOps
- **Authentication**: Email/password auth with JWT & `bcryptjs`, password reset tokens, and Google OAuth (`@react-oauth/google`).
- **API Hardening & Observability**: `helmet`, `cors`, `express-mongo-sanitize`, `xss-clean`, `compression`, `morgan`, Redis-backed `express-rate-limit`, `node-cache` GET response caching, and `@sentry/node` + `@sentry/nextjs` error/performance monitoring.
- **Containerized Deployment**: Multi-service `docker-compose.yml` (`frontend`, `backend`, `mongo:6`, `redis:alpine`), `nginx` reverse proxy (HTTP, `/api/`, and `/socket.io/` WebSocket upgrades), and GitHub Actions CI/CD (`.github/workflows/deploy.yml`).

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend (`client/`)** | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Zustand, Framer Motion, `@dnd-kit`, Recharts, Lucide React, Socket.io Client, LiveKit Components, `@react-oauth/google`, `@sentry/nextjs` |
| **Backend (`backend/`)** | Node.js, Express.js, MongoDB & Mongoose, Redis, Socket.io (`@socket.io/redis-adapter`), `node-cache`, JWT, `bcryptjs`, Multer & Cloudinary, Nodemailer, Google Gemini API, LiveKit Server SDK, `discord.js`, Stripe SDK, `@sentry/node` |
| **Infrastructure** | Docker, Docker Compose, Nginx, GitHub Actions CI/CD |

---

## Project Structure

```text
Omni-desk/
├── backend/                # Express API, Socket.io server, Discord bot, schedulers & models
│   ├── config/             # MongoDB & Cloudinary configuration
│   ├── middleware/         # JWT auth & node-cache middleware
│   ├── models/             # Mongoose schemas (User, Workspace, Project, Task, Comment, Invite, Meeting, Message, DiscordServer)
│   ├── routes/             # REST endpoints (auth, workspaces, projects, tasks, comments, invites, admin, billing, github, discord, livekit, meetings)
│   ├── utils/              # Gemini AI breakdown, due-date reminder scheduler, Nodemailer helper
│   ├── discordBot.js       # Discord voice attendance & bot listener
│   ├── server.js           # Express + Socket.io + Redis adapter entrypoint
│   └── Dockerfile
├── client/                 # Next.js 16 + TypeScript frontend application
│   ├── src/
│   │   ├── app/            # App Router pages (dashboard, projects, board/[id], tasks, calendar, analytics, teams, discord, admin, profile, settings, login, register)
│   │   ├── components/     # Kanban DnD wrappers, LiveKit/Discord sidebars, WikiTab, layout & providers
│   │   ├── lib/            # Axios API client, Socket.io client, utilities
│   │   └── store/          # Zustand stores (auth, project, discord)
│   └── Dockerfile
├── nginx/                  # Nginx reverse proxy configuration
├── .github/workflows/      # GitHub Actions CI/CD pipeline
└── docker-compose.yml      # Multi-container orchestration (frontend, backend, mongo, redis)
```

---

## Getting Started

### Prerequisites
- **Node.js** v20+ (recommended)
- **MongoDB** (local instance or MongoDB Atlas URI)
- **Redis** (optional locally — app falls back to in-memory stores if Redis is unavailable)
- Accounts/keys for optional integrations: **Cloudinary**, **LiveKit**, **Google Gemini**, **GitHub OAuth**, **Discord Bot**, **Stripe**, **Sentry**, and **SMTP**

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `backend/.env` file:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/project_management_tool
REDIS_URL=redis://localhost:6379
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:3000
CLIENT_URL=http://localhost:3000

# Google Gemini AI (Task Breakdown)
GEMINI_API_KEY=your_gemini_api_key

# Cloudinary (Avatars, Banners & Task Images)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# LiveKit (Video & Voice Rooms)
LIVEKIT_API_KEY=your_livekit_key
LIVEKIT_API_SECRET=your_livekit_secret

# GitHub OAuth & Webhooks
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

# Discord Bot & Webhooks
DISCORD_BOT_TOKEN=your_discord_bot_token
DISCORD_BOT_SECRET=your_discord_bot_secret

# Stripe Billing
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret

# SMTP Email (Verification & Due Date Reminders)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_EMAIL=your_email@gmail.com
SMTP_PASSWORD=your_app_password
FROM_NAME=Omnidesk
FROM_EMAIL=your_email@gmail.com

# Sentry (Optional)
SENTRY_DSN=your_sentry_dsn
```

Start the backend server:

```bash
npm run dev
```

### 2. Frontend Setup

```bash
cd client
npm install
```

Create a `client/.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
NEXT_PUBLIC_LIVEKIT_URL=wss://your-project.livekit.cloud
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_oauth_client_id
```

Start the Next.js development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### 3. Docker Compose Setup (Optional)

Run the full stack (`frontend`, `backend`, `mongo:6`, `redis:alpine`) with Docker Compose:

```bash
docker-compose up -d --build
```

---

## Author

- **Gaurav Maurya** — Full Stack Developer (CodeAlpha Internship)
