# AI Career Copilot + Intelligent Mentor Platform

A production-ready full-stack web application designed to be an AI-powered career mentorship platform. 
It helps users improve resumes, practice interviews, chat with an AI mentor, generate learning roadmaps, and track career progress.

## Tech Stack
- **Frontend**: React.js, Tailwind CSS, Vite, Framer Motion
- **Backend**: Node.js, Express.js, Socket.io
- **Database**: MongoDB
- **AI Integration**: OpenAI API, Hugging Face
- **Authentication**: JWT

## Features
- JWT Authentication
- AI Resume Analyzer
- AI Career Mentor Chatbot
- AI Mock Interview System
- AI Roadmap Generator
- AI Cover Letter Generator

## Getting Started

### Prerequisites
- Node.js
- MongoDB
- Docker (optional, for containerized setup)

### Running Locally without Docker

1. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   node server.js
   ```

2. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

### Running with Docker
```bash
docker-compose up --build
```
