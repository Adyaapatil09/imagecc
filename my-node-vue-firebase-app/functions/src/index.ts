import express from 'express';
import cors from 'cors';
import { initializeApp, applicationDefault, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import serviceAccount from './path/to/serviceAccountKey.json'; // Update with the correct path to your service account key

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Firebase Admin SDK initialization
initializeApp({
  credential: cert(serviceAccount),
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
});

// Firestore and Storage references
const db = getFirestore();
const bucket = getStorage().bucket();

// Health check route
app.get('/health', (req, res) => {
  res.status(200).send('Server is running');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});