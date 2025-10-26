const express = require('express');
const router = express.Router();
const { db, bucket } = require('../config/firebase');
const upload = require('../middleware/upload');
const { generateUniqueFilename, generateUUID } = require('../utils/fileHelpers');
const { extractColors, validateColorData } = require('../utils/colorExtractor');
const admin = require('firebase-admin');

/**
 * POST /api/upload
 * Upload an image file to Firebase Storage and store metadata in Firestore
 */
router.post('/', upload.single('image'), async (req, res) => {
  let uniqueFilename = null;

  try {
    console.log('Upload request received');
    console.log('Request headers:', req.headers);
    console.log('Request file:', req.file ? 'File received' : 'No file');
    console.log('Request body:', req.body);

    // Validate that a file was uploaded
    if (!req.file) {
      console.error('No file in request');
      return res.status(400).json({
        success: false,
        message: 'No image file provided'
      });
    }

    console.log('File details:', {
      originalname: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size
    });

    // Generate unique filename
    uniqueFilename = generateUniqueFilename(req.file.originalname);

    // Extract color palette from image
    const colors = await extractColors(req.file.buffer);
    console.log(`Extracted ${colors.length} colors from image`);

    // Validate color data before persisting
    const validatedColors = validateColorData(colors) ? colors : [];
    if (colors.length > 0 && !validateColorData(colors)) {
      console.warn('Invalid color data detected, storing empty array');
    }

    // Create file reference in Firebase Storage
    const file = bucket.file(`images/${uniqueFilename}`);

    // Generate UUID for Firebase Storage download token
    const downloadToken = generateUUID();

    // Upload file to Firebase Storage
    await file.save(req.file.buffer, {
      metadata: {
        contentType: req.file.mimetype,
        metadata: {
          firebaseStorageDownloadTokens: downloadToken
        }
      }
    });

    // Make file publicly accessible
    await file.makePublic();

    // Construct public URL
    const publicUrl = `https://storage.googleapis.com/${bucket.name}/images/${uniqueFilename}`;

    // Store metadata in Firestore
    const docRef = await db.collection('images').add({
      filename: uniqueFilename,
      originalName: req.file.originalname,
      url: publicUrl,
      size: req.file.size,
      mimeType: req.file.mimetype,
      colors: validatedColors,
      uploadedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    // Fetch the created document to get the server timestamp
    const docSnapshot = await docRef.get();
    const docData = docSnapshot.data();
    
    // Convert Firestore timestamp to ISO string
    const uploadedAtISO = docData.uploadedAt ? docData.uploadedAt.toDate().toISOString() : new Date().toISOString();

    // Get the generated document ID
    const documentId = docRef.id;

    // Return success response with consistent data
    return res.status(201).json({
      success: true,
      message: 'Image uploaded successfully',
      data: {
        id: documentId,
        filename: uniqueFilename,
        originalName: req.file.originalname,
        url: publicUrl,
        size: req.file.size,
        mimeType: req.file.mimetype,
        colors: validatedColors,
        uploadedAt: uploadedAtISO
      }
    });

  } catch (error) {
    console.error('Error uploading image:', error);

    // Attempt cleanup: delete uploaded file from Storage if it was created
    if (uniqueFilename) {
      try {
        await bucket.file(`images/${uniqueFilename}`).delete();
        console.log('Cleaned up uploaded file after error');
      } catch (cleanupError) {
        console.error('Error cleaning up file:', cleanupError);
      }
    }

    // Return error response
    return res.status(500).json({
      success: false,
      message: 'Failed to upload image',
      error: error.message
    });
  }
});

module.exports = router;
