const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

/**
 * GET /api/images
 * Retrieve paginated list of uploaded images from Firestore
 */
router.get('/', async (req, res) => {
  try {
    // Extract and validate query parameters
    let limit = parseInt(req.query.limit) || 12;
    const lastDocId = req.query.lastDocId;

    // Enforce max limit for performance
    if (limit > 50) {
      limit = 50;
    }

    // Validate limit is positive
    if (limit <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Limit must be a positive number'
      });
    }

    // Build base query
    let query = db.collection('images')
      .orderBy('uploadedAt', 'desc')
      .limit(limit + 1); // Fetch one extra to check if more pages exist

    // Apply pagination cursor if provided
    if (lastDocId) {
      const lastDoc = await db.collection('images').doc(lastDocId).get();
      
      if (!lastDoc.exists) {
        return res.status(400).json({
          success: false,
          message: 'Invalid pagination cursor: document not found'
        });
      }

      query = query.startAfter(lastDoc);
    }

    // Execute query
    const snapshot = await query.get();

    // Process results
    const docs = [];
    snapshot.forEach(doc => {
      const data = doc.data();
      
      // Normalize uploadedAt timestamp to ISO string for frontend
      if (data.uploadedAt) {
        if (typeof data.uploadedAt.toDate === 'function') {
          // Firestore Timestamp object
          data.uploadedAt = data.uploadedAt.toDate().toISOString();
        } else if (data.uploadedAt instanceof Date) {
          // JavaScript Date object
          data.uploadedAt = data.uploadedAt.toISOString();
        }
        // If already a string, leave as-is
      }
      
      docs.push({
        id: doc.id,
        ...data
      });
    });

    // Check if more pages exist
    const hasMore = docs.length > limit;
    
    // Remove extra document if it exists
    if (hasMore) {
      docs.pop();
    }

    // Get last document ID for next page cursor
    const lastDocIdForNext = docs.length > 0 ? docs[docs.length - 1].id : null;

    // Return response
    return res.status(200).json({
      success: true,
      data: docs,
      pagination: {
        hasMore,
        lastDocId: lastDocIdForNext,
        total: docs.length
      }
    });

  } catch (error) {
    console.error('Error fetching images:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch images',
      error: error.message
    });
  }
});

module.exports = router;
