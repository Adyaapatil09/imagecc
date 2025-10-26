const admin = require('firebase-admin');
const path = require('path');

try {
  // Load service account credentials
  const serviceAccountPath = process.env.GOOGLE_APPLICATION_CREDENTIALS || './serviceAccountKey.json';
  const serviceAccount = require(path.resolve(serviceAccountPath));

  // Initialize Firebase Admin
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET
  });

  console.log('✅ Firebase Admin SDK initialized successfully');
} catch (error) {
  console.error('❌ Firebase Admin SDK initialization failed:', error.message);
  console.error('Please ensure:');
  console.error('1. serviceAccountKey.json exists in the backend directory');
  console.error('2. FIREBASE_STORAGE_BUCKET is set in .env file');
  console.error('3. Service account key file has valid credentials');
  process.exit(1);
}

// Export Firebase services
const db = admin.firestore();
const bucket = admin.storage().bucket();

module.exports = {
  admin,
  db,
  bucket
};
