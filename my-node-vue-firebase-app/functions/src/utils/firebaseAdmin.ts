import admin from 'firebase-admin';
import serviceAccount from '../path/to/serviceAccountKey.json'; // Update the path as necessary

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
});

const db = admin.firestore();
const bucket = admin.storage().bucket();

export { admin, db, bucket };