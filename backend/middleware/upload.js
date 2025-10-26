const multer = require('multer');

// Configure memory storage for multer
const storage = multer.memoryStorage();

// Allowed image MIME types
const allowedMimeTypes = [
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp'
];

// Allowed file extensions
const allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];

// File filter function to validate file types
const fileFilter = (req, file, cb) => {
  console.log('Multer receiving file:', {
    fieldname: file.fieldname,
    originalname: file.originalname,
    mimetype: file.mimetype,
    size: file.size
  });

  // Check MIME type
  const isMimeTypeValid = allowedMimeTypes.includes(file.mimetype);
  
  // Check file extension
  const fileExtension = file.originalname.toLowerCase().substring(file.originalname.lastIndexOf('.'));
  const isExtensionValid = allowedExtensions.includes(fileExtension);
  
  // Validate both MIME type and extension for security
  if (isMimeTypeValid && isExtensionValid) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPEG, PNG, GIF, and WebP images are allowed.'), false);
  }
};

// Configure multer with storage, limits, and file filter
const upload = multer({
  storage: storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024 // 5MB default
  },
  fileFilter: fileFilter
});

// Export configured upload middleware for single file uploads
module.exports = upload;
