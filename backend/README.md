# Backend - Image Upload API

Node.js Express server providing REST API endpoints for image upload, storage, and color extraction functionality.

## Overview

This backend service handles:
- Image file uploads via multipart/form-data
- Storage management using Firebase Cloud Storage
- Metadata storage in Firebase Firestore
- Color extraction from uploaded images
- API endpoints for frontend consumption

## Installation

```bash
npm install
```

## Firebase Admin SDK Setup

### Step 1: Generate Service Account Key

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Navigate to **Project Settings** (gear icon) > **Service Accounts**
4. Click **"Generate New Private Key"**
5. Save the downloaded JSON file as `serviceAccountKey.json` in the `backend/` directory

### Step 2: Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and fill in your Firebase project details:
   - `FIREBASE_PROJECT_ID`: Your Firebase project ID
   - `FIREBASE_STORAGE_BUCKET`: Your storage bucket URL (format: `project-id.appspot.com`)
   - `GOOGLE_APPLICATION_CREDENTIALS`: Path to service account key (default: `./serviceAccountKey.json`)
   - `PORT`: Server port (default: 3000)
   - `CORS_ORIGIN`: Frontend URL for CORS (default: `http://localhost:5173`)

### Step 3: Verify Configuration

The service account key file should look like this:
```json
{
  "type": "service_account",
  "project_id": "your-project-id",
  "private_key_id": "...",
  "private_key": "...",
  ...
}
```

## Development

Run the server in development mode with auto-reload:

```bash
npm run dev
```

The server will start on http://localhost:3000

## Production

Run the server in production mode:

```bash
npm start
```

## API Endpoints

### POST /api/upload
- **Description**: Upload an image file to Firebase Storage, extract color palette, and store metadata in Firestore
- **Content-Type**: multipart/form-data
- **Request Body**: Form data with 'image' field containing the image file
- **Accepted file types**: JPEG, PNG, GIF, WebP
- **Maximum file size**: 5MB (configurable via MAX_FILE_SIZE env variable)
- **Color Extraction**: The endpoint automatically extracts 5-6 dominant colors from the uploaded image using the node-vibrant library. Colors are sorted by population (most prominent first). If color extraction fails, an empty array is returned and upload continues normally.
- **Success Response (201)**:
  ```json
  {
    "success": true,
    "message": "Image uploaded successfully",
    "data": {
      "id": "firestore-document-id",
      "filename": "unique-filename.jpg",
      "originalName": "photo.jpg",
      "url": "https://storage.googleapis.com/...",
      "size": 1024000,
      "mimeType": "image/jpeg",
      "colors": [
        {
          "hex": "#FF5733",
          "rgb": [255, 87, 51],
          "population": 1250,
          "name": "Vibrant"
        },
        {
          "hex": "#334455",
          "rgb": [51, 68, 85],
          "population": 980,
          "name": "DarkMuted"
        }
      ],
      "uploadedAt": "2024-01-01T00:00:00.000Z"
    }
  }
  ```
- **Response Fields**:
  - `id` (string): Firestore document ID
  - `filename` (string): Unique filename in storage
  - `originalName` (string): Original filename from upload
  - `url` (string): Public URL to access the image
  - `size` (number): File size in bytes
  - `mimeType` (string): MIME type of the image
  - `colors` (array): Extracted color palette (see Color Object Structure below)
  - `uploadedAt` (string): ISO 8601 timestamp from server
- **Color Object Structure**: Each color object contains:
  - `hex` (string): Hex color code (e.g., "#FF5733")
  - `rgb` (array): RGB values as [r, g, b] where each value is 0-255
  - `population` (number): Number of pixels with this color
  - `name` (string): Semantic name (Vibrant, DarkVibrant, LightVibrant, Muted, DarkMuted, LightMuted)
- **Error Responses**:
  - **400**: No file provided or invalid file type
  - **500**: Server error during upload or storage

### GET /api/images
- **Description**: Retrieve paginated list of uploaded images from Firestore
- **Query Parameters**:
  - `limit` (optional): Number of images per page (default: 12, max: 50)
  - `lastDocId` (optional): Document ID of the last item from previous page for cursor-based pagination
- **Success Response (200)**:
  ```json
  {
    "success": true,
    "data": [
      {
        "id": "doc-id",
        "filename": "unique-filename.jpg",
        "originalName": "photo.jpg",
        "url": "https://storage.googleapis.com/...",
        "size": 1024000,
        "mimeType": "image/jpeg",
        "uploadedAt": "2024-01-01T00:00:00.000Z"
      }
    ],
    "pagination": {
      "hasMore": true,
      "lastDocId": "last-doc-id",
      "total": 12
    }
  }
  ```
- **Response Details**: Images are ordered by uploadedAt in descending order (newest first)
- **Error Responses**:
  - **400**: Invalid pagination cursor (lastDocId not found)
  - **500**: Server error during query execution
- **Example Usage**:
  - First page: `GET /api/images?limit=12`
  - Next page: `GET /api/images?limit=12&lastDocId=abc123`

### GET /api/health
- **Description**: Health check endpoint to verify server status
- **Success Response (200)**:
  ```json
  {
    "status": "ok",
    "message": "Server is running",
    "timestamp": "2024-01-01T00:00:00.000Z"
  }
  ```

## Project Structure

```
backend/
├── config/
│   └── firebase.js      # Firebase Admin SDK initialization
├── middleware/
│   └── upload.js        # Multer configuration for file uploads
├── routes/
│   └── upload.js        # Upload route handler
├── utils/
│   └── fileHelpers.js   # File handling utility functions
├── server.js            # Main server entry point
├── .env                 # Environment variables (not in git)
├── .env.example         # Environment template
├── serviceAccountKey.json  # Firebase credentials (not in git)
└── package.json         # Dependencies and scripts
```

## Environment Variables

See `.env.example` for all required environment variables with descriptions.

## Error Handling

The server includes error handling for:
- Uncaught exceptions
- Unhandled promise rejections
- Firebase initialization failures
- Missing environment variables

## Security Notes

- Never commit `serviceAccountKey.json` to version control
- Never commit `.env` file to version control
- Keep Firebase credentials secure
- Configure appropriate CORS settings for production
