const crypto = require('crypto');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

/**
 * Generate a unique filename using timestamp and random identifier
 * @param {string} originalFilename - The original filename from the upload
 * @returns {string} - Unique filename with original extension
 */
function generateUniqueFilename(originalFilename) {
  // Extract file extension
  const extension = path.extname(originalFilename);
  
  // Generate unique identifier using timestamp and random hex string
  const timestamp = Date.now();
  const randomId = crypto.randomBytes(8).toString('hex');
  
  // Construct unique filename
  return `${timestamp}-${randomId}${extension}`;
}

/**
 * Get file extension from filename
 * @param {string} filename - The filename to extract extension from
 * @returns {string} - File extension including the dot (e.g., '.jpg')
 */
function getFileExtension(filename) {
  if (!filename) {
    return '';
  }
  return path.extname(filename);
}

/**
 * Validate if file is a valid image type
 * @param {Object} file - File object with mimetype property
 * @returns {boolean} - True if file is a valid image
 */
function validateImageFile(file) {
  if (!file || !file.mimetype) {
    return false;
  }
  
  const allowedMimeTypes = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp'
  ];
  
  return allowedMimeTypes.includes(file.mimetype);
}

/**
 * Generate a UUID v4 for Firebase Storage download tokens
 * @returns {string} - UUID v4 string
 */
function generateUUID() {
  return uuidv4();
}

module.exports = {
  generateUniqueFilename,
  getFileExtension,
  validateImageFile,
  generateUUID
};
