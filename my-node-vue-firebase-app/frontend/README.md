# My Node Vue Firebase App

## Overview
This project is a full-stack application built with Node.js for the backend and Vue 3 for the frontend, integrated with Firebase for authentication and data storage.

## Description
The application serves as a template for building scalable web applications using modern technologies. It provides a structured approach to developing a Node.js backend with Express and a Vue 3 frontend, leveraging Firebase for real-time data management and authentication.

## Features
- User authentication with Firebase
- Real-time data synchronization
- Responsive UI built with Vue 3
- Modular project structure for easy maintenance

## Technology Stack
- **Frontend**: Vue 3, Vite, Firebase
- **Backend**: Node.js, Express, Firebase Admin SDK
- **Database**: Firestore
- **Deployment**: Firebase Hosting

## Project Structure
```
my-node-vue-firebase-app/
├── functions/          # Backend code
│   ├── src/            # Source files for backend
│   ├── package.json     # Backend dependencies and scripts
│   └── README.md        # Backend documentation
├── frontend/           # Frontend code
│   ├── src/            # Source files for frontend
│   ├── package.json     # Frontend dependencies and scripts
│   └── README.md        # Frontend documentation
├── firebase.json       # Firebase configuration
├── .firebaserc         # Firebase project settings
├── .env                # Environment variables
└── README.md           # Main project documentation
```

## Prerequisites
- Node.js (version 14 or higher)
- npm (Node package manager)
- Firebase account

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   cd my-node-vue-firebase-app
   ```

2. Install dependencies for the backend:
   ```
   cd functions
   npm install
   ```

3. Install dependencies for the frontend:
   ```
   cd frontend
   npm install
   ```

4. Set up Firebase:
   - Create a new Firebase project in the Firebase console.
   - Obtain your Firebase configuration and add it to the `.env` files in both the frontend and backend directories.

## Firebase Configuration
- Ensure you have the following environment variables set in your `.env` files:
  - For the backend:
    - `FIREBASE_PROJECT_ID`
    - `FIREBASE_STORAGE_BUCKET`
    - `GOOGLE_APPLICATION_CREDENTIALS`
  - For the frontend:
    - `VITE_API_BASE_URL`
    - Firebase configuration values (apiKey, authDomain, etc.)

## Commands to Run the Servers
- To start the backend server:
  ```
  cd functions
  npm run start
  ```

- To start the frontend development server:
  ```
  cd frontend
  npm run dev
  ```

## Deployment Considerations
- Use Firebase Hosting for deploying the frontend.
- Ensure that the backend functions are deployed to Firebase Functions.

## License
This project is licensed under the MIT License. See the LICENSE file for details.