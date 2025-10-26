# My Node Vue Firebase App

## Description
This project is a full-stack application built with Node.js for the backend and Vue 3 for the frontend, integrated with Firebase for authentication and data storage. It serves as a template for developing modern web applications with a robust architecture.

## Features
- User authentication using Firebase
- Real-time data synchronization with Firestore
- File storage using Firebase Storage
- Responsive and dynamic user interface built with Vue 3
- RESTful API for backend services

## Technology Stack
- **Frontend**: Vue 3, Vite, Axios
- **Backend**: Node.js, Express
- **Database**: Firebase Firestore
- **Storage**: Firebase Storage
- **Authentication**: Firebase Authentication

## Project Structure
```
my-node-vue-firebase-app
├── functions
├── frontend
└── README.md
```

## Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)
- Firebase account

## Setup Instructions
1. Clone the repository:
   ```
   git clone https://github.com/yourusername/my-node-vue-firebase-app.git
   ```
2. Navigate to the project directory:
   ```
   cd my-node-vue-firebase-app
   ```
3. Install dependencies for the backend:
   ```
   cd functions
   npm install
   ```
4. Install dependencies for the frontend:
   ```
   cd frontend
   npm install
   ```

## Firebase Configuration
1. Create a Firebase project in the Firebase Console.
2. Obtain your Firebase configuration object and add it to the `.env` files in both the `functions` and `frontend` directories.
3. Set up Firestore and Firebase Storage in your Firebase project.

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
- Ensure that environment variables are set correctly in production.
- Use Firebase Hosting for deploying the frontend and Firebase Functions for the backend.

## License
This project is licensed under the MIT License. See the LICENSE file for details.