# Image Upload & Color Extraction App

A full-stack application for uploading images, previewing them, extracting dominant colors, and viewing upload history.

## Overview

This application allows users to:
- Upload images through an intuitive interface
- Preview uploaded images in real-time
- Extract and display dominant colors from images
- View a history of previously uploaded images
- Manage and interact with stored image data

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express** - Web server framework
- **Firebase Admin SDK** - Server-side Firebase operations
- **Firebase Storage** - Image storage solution
- **Firebase Firestore** - NoSQL database for metadata

### Frontend
- **Vue 3** - Progressive JavaScript framework
- **Vite** - Build tool and dev server
- **Vue Router** - Client-side routing
- **Firebase Client SDK** - Authentication and real-time features
- **Axios** - HTTP client for API requests

## Project Structure

```
test/
├── backend/          # Node.js Express server
│   ├── config/       # Configuration files
│   ├── routes/       # API route handlers
│   └── server.js     # Main server entry point
├── frontend/         # Vue 3 SPA
│   ├── src/
│   │   ├── components/  # Reusable Vue components
│   │   ├── views/       # Page-level components
│   │   ├── router/      # Vue Router configuration
│   │   ├── config/      # Firebase and API config
│   │   └── main.js      # Vue app entry point
│   └── index.html       # HTML entry point
└── README.md            # This file
```

## Prerequisites

- **Node.js** version 18 or higher
- **npm** or **yarn** package manager
- **Firebase account** with a project created

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Firebase Configuration

#### Backend Setup
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Navigate to Project Settings > Service Accounts
3. Click "Generate New Private Key"
4. Save the JSON file as `serviceAccountKey.json` in the `backend/` directory
5. Copy `backend/.env.example` to `backend/.env`
6. Fill in the environment variables with your Firebase project details

#### Frontend Setup
1. In Firebase Console, go to Project Settings > General
2. Scroll to "Your apps" section
3. Add a Web app if you haven't already
4. Copy the configuration values
5. Copy `frontend/.env.example` to `frontend/.env`
6. Fill in the environment variables with your Firebase configuration

### 3. Run the Application

#### Backend Server
```bash
cd backend
npm run dev    # Development mode with auto-reload
# or
npm start      # Production mode
```

The backend server will run on http://localhost:3000

#### Frontend Development Server
```bash
cd frontend
npm run dev    # Development mode
```

The frontend will run on http://localhost:5173

## Deployment Considerations

- **Backend**: Deploy to services like Heroku, Google Cloud Run, or AWS Elastic Beanstalk
- **Frontend**: Build with `npm run build` and deploy to Firebase Hosting, Netlify, or Vercel
- **Environment Variables**: Ensure all production environment variables are properly configured
- **Firebase Security Rules**: Configure Firestore and Storage security rules appropriately
- **CORS**: Update CORS settings in production to match your frontend domain

## License

MIT License - feel free to use this project for learning and development purposes.
