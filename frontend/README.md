# Frontend - Image Upload & Color Extraction SPA

Vue 3 Single Page Application providing an intuitive interface for uploading images, extracting colors, and managing upload history.

## Overview

This frontend application provides:
- Modern, responsive user interface built with Vue 3
- Image upload functionality with preview
- Real-time color extraction display
- Upload history management
- Integration with Firebase Storage and Firestore
- RESTful API communication with backend

## Technology Stack

- **Vue 3** - Progressive JavaScript framework with Composition API
- **Vite** - Next-generation frontend build tool
- **Vue Router** - Official routing library for Vue.js
- **Firebase Client SDK** - Authentication, Firestore, and Storage
- **Axios** - Promise-based HTTP client

## Installation

```bash
npm install
```

## Firebase Client SDK Setup

### Step 1: Get Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Navigate to **Project Settings** (gear icon) > **General**
4. Scroll down to **"Your apps"** section
5. If no web app exists, click **"Add app"** and select **Web** (</>)
6. Copy the Firebase configuration object

### Step 2: Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and paste your Firebase configuration values:
   ```
   VITE_API_BASE_URL=http://localhost:3000/api
   VITE_FIREBASE_API_KEY=your-api-key-here
   VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
   VITE_FIREBASE_APP_ID=your-app-id
   ```

   **Important**: All frontend environment variables must be prefixed with `VITE_` for Vite to expose them to the client code.

### Step 3: Verify Configuration

Your Firebase config object should look like this:
```javascript
{
  apiKey: "AIzaSy...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef..."
}
```

## Development

Run the development server with hot-reload:

```bash
npm run dev
```

The application will start on http://localhost:5173 and automatically open in your browser.

## Build

Create an optimized production build:

```bash
npm run build
```

The build output will be in the `dist/` directory.

## Preview

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── components/       # Reusable Vue components (to be added)
│   ├── views/           # Page-level components
│   │   └── HomeView.vue # Welcome/home page
│   ├── router/          # Vue Router configuration
│   │   └── index.js     # Route definitions
│   ├── config/          # Configuration files
│   │   ├── firebase.js  # Firebase Client SDK initialization
│   │   └── api.js       # Axios HTTP client configuration
│   ├── App.vue          # Root component
│   ├── main.js          # Application entry point
│   └── style.css        # Global styles and CSS variables
├── index.html           # HTML entry point
├── vite.config.js       # Vite configuration
├── .env                 # Environment variables (not in git)
├── .env.example         # Environment template
└── package.json         # Dependencies and scripts
```

## Environment Variables

See `.env.example` for all required environment variables with descriptions.

### Required Variables

- `VITE_API_BASE_URL` - Backend API endpoint
- `VITE_FIREBASE_API_KEY` - Firebase Web API key
- `VITE_FIREBASE_AUTH_DOMAIN` - Firebase auth domain
- `VITE_FIREBASE_PROJECT_ID` - Firebase project ID
- `VITE_FIREBASE_STORAGE_BUCKET` - Firebase storage bucket
- `VITE_FIREBASE_MESSAGING_SENDER_ID` - Firebase messaging sender ID
- `VITE_FIREBASE_APP_ID` - Firebase app ID

## Features

- **Image upload** with drag-and-drop support
- **Image preview** before upload
- **Upload progress tracking** with real-time percentage
- **Image history gallery** with pagination
- **Full-size image preview** modal
- **Automatic color palette extraction** - Extracts 5-6 dominant colors from each image
- **Color swatches with copy-to-clipboard** - Click any color to copy its hex code
- **Responsive design** for mobile, tablet, and desktop

## Components

### ColorPalette Component
- Displays extracted color swatches from uploaded images
- Click any color swatch to copy its hex code to clipboard
- Supports multiple display modes:
  - **Compact mode**: Small swatches with tooltips
  - **Detailed mode**: Large swatches with hex codes and color names
- Accessible keyboard navigation (Tab to focus, Enter/Space to copy)
- Used in both HistoryView (compact) and ImageModal (detailed)
- Provides visual feedback when color is copied

### Technical Details

**Color Extraction:**
- Colors are extracted server-side using the node-vibrant library
- Uses Modified Median Cut Quantization (MMCQ) algorithm
- 5-6 dominant colors are extracted per image
- Colors include:
  - Hex code (e.g., "#FF5733")
  - RGB values [r, g, b]
  - Population (number of pixels)
  - Semantic name (Vibrant, Muted, Dark, Light variants)

**Clipboard Functionality:**
- Uses modern Clipboard API with fallback for older browsers
- Provides instant visual feedback on copy
- Works on all modern desktop and mobile browsers

## Development Tips

- Use Vue DevTools browser extension for debugging
- Check browser console for Firebase initialization status
- Ensure backend server is running on `http://localhost:3000`
- Hot-reload automatically updates changes during development
- Use `@/` alias for imports from `src/` directory

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Security Notes

- Never commit `.env` file to version control
- Firebase API keys for web apps are safe to expose (protected by Firebase Security Rules)
- Configure appropriate Firebase Security Rules for production
- Validate all user inputs on both client and server side
