# BASIT AI HUB

### Your AI-Powered Productivity Workspace

BASIT AI HUB is a full-stack AI productivity platform built with the MERN stack. It brings multiple AI-powered tools together in one place to help users work smarter, generate content, develop business ideas, plan websites, write emails, generate code, and create marketing strategies.

## Overview

BASIT AI HUB provides a centralized workspace where users can access different AI tools through a clean and responsive interface.

The platform includes secure authentication, Google sign-in, personalized dashboards, generation history, and subscription-based usage limits.

## Features

### AI Tools

- **AI Content Generator:** Generate engaging and structured content.
- **Business Ideas Generator:** Explore business ideas and opportunities.
- **Website Planner:** Plan website structures and project requirements.
- **Email Writer:** Create professional emails for different situations.
- **Prompt Generator:** Generate effective prompts for AI models.
- **Code Generator:** Generate programming code and development solutions.
- **Marketing Assistant:** Create marketing content and strategies.

### Authentication and Security

- User registration and login.
- Google authentication.
- JWT-based authentication.
- HTTP-only authentication cookies.
- CSRF protection.
- Password hashing with bcrypt.
- Protected API routes.
- User account management.

### User Dashboard

- Personalized user dashboard.
- AI generation history.
- Usage tracking.
- Subscription plan information.
- Daily request and token limits.

### Subscription Plans

The platform supports different subscription levels:

| Plan     | Daily Requests | Daily Tokens |
| -------- | -------------: | -----------: |
| Free     |             10 |       30,000 |
| Pro      |            200 |      600,000 |
| Business |          1,000 |    3,000,000 |

## Tech Stack

### Frontend

- React.js
- Vite
- JavaScript
- React Router
- Axios
- Lucide React

### Backend

- Node.js
- Express.js
- JavaScript ES Modules
- REST API
- JWT Authentication
- Google OAuth

### Database

- MongoDB
- Mongoose

### Security

- bcrypt
- HTTP-only Cookies
- CSRF Protection
- Environment Variables

## Project Structure

```text
basit-ai-hub/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── config/
│   │   ├── context/
│   │   ├── pages/
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── db/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── constants.js
│   ├── .env.example
│   └── package.json
│
└── README.md
```

## Getting Started

Follow these instructions to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/sir-abdul-basit001/Basit-AI-Hub.git
cd Basit-AI-Hub
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 3. Install Backend Dependencies

Open another terminal:

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the frontend directory.

Frontend `.env`:

```env
VITE_API_URL=http://localhost:8000/api/v1
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

Create a `.env` file inside the backend directory.

Backend `.env`:

```env
PORT=8000
NODE_ENV=development

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=1d

GOOGLE_CLIENT_ID=your_google_client_id

CLIENT_URL=http://localhost:5173
```

Add any other environment variables required by your backend configuration.

Never commit your actual `.env` files or private credentials to GitHub.

### 5. Run the Backend

```bash
cd backend
npm run dev
```

Backend API:

```text
http://localhost:8000
```

### 6. Run the Frontend

```bash
cd frontend
npm run dev
```

Frontend:

```text
http://localhost:5173
```

## API Structure

The backend uses versioned REST API routes.

Base URL:

```text
/api/v1
```

Main API modules include:

- Authentication
- User management
- AI tools
- Generation history
- Subscription and usage management

## Google Authentication Setup

1. Open the Google Cloud Console.
2. Create or select a Google Cloud project.
3. Configure the OAuth consent screen.
4. Create an OAuth 2.0 Client ID.
5. Select Web Application.
6. Add these authorized JavaScript origins:

```text
http://localhost:5173
```

7. Add your production frontend domain when deploying.
8. Set the same Google Client ID in the frontend and backend environment variables.

Official documentation: https://developers.google.com/identity/gsi/web

## Security Practices

- Passwords are hashed before storage.
- Authentication uses secure HTTP-only cookies.
- CSRF protection is enabled for state-changing requests.
- Sensitive configuration stays in environment variables.
- Protected routes require valid authentication.
- User activity and usage limits are managed by the backend.

## Future Improvements

- More AI-powered tools.
- Additional subscription features.
- Payment gateway integration.
- Improved AI response customization.
- Advanced analytics and usage reports.
- Production deployment enhancements.

## Author

**Abdul Basit**

Full-Stack MERN Developer

- Portfolio: https://sir-abdul-basit-portfolio.vercel.app/
- GitHub: https://github.com/sir-abdul-basit001
- LinkedIn: https://www.linkedin.com/in/abdul-basit-961550426/

## License

This project is currently available for educational and portfolio purposes. Add a formal license if you want to grant others specific permissions to use, modify, or distribute the source code.

---

**BASIT AI HUB**  
Building smarter workflows with AI.
