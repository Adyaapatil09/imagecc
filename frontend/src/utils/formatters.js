/**
 * Format file size from bytes to human-readable string
 * @param {number} bytes - File size in bytes
 * @returns {string} - Formatted size string (e.g., "1.50 MB")
 */
export function formatFileSize(bytes) {
  if (!bytes || bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  const size = bytes / Math.pow(k, i);
  return `${size.toFixed(2)} ${sizes[i]}`;
}

/**
 * Format timestamp to readable date string
 * @param {*} timestamp - Firestore Timestamp, Date object, or ISO string
 * @returns {string} - Formatted date string (e.g., "Jan 15, 2024, 10:30 AM")
 */
export function formatDate(timestamp) {
  if (!timestamp) return '';

  let date;

  // Handle Firestore Timestamp objects
  if (timestamp && typeof timestamp.toDate === 'function') {
    date = timestamp.toDate();
  } else if (timestamp instanceof Date) {
    date = timestamp;
  } else {
    // Try parsing as string
    date = new Date(timestamp);
  }

  // Check if date is valid
  if (isNaN(date.getTime())) {
    return 'Invalid Date';
  }

  // Format using Intl.DateTimeFormat for localization
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
}

/**
 * Format timestamp to relative time string
 * @param {*} timestamp - Firestore Timestamp, Date object, or ISO string
 * @returns {string} - Relative time string (e.g., "5 minutes ago")
 */
export function formatRelativeTime(timestamp) {
  if (!timestamp) return '';

  let date;

  // Handle Firestore Timestamp objects
  if (timestamp && typeof timestamp.toDate === 'function') {
    date = timestamp.toDate();
  } else if (timestamp instanceof Date) {
    date = timestamp;
  } else {
    date = new Date(timestamp);
  }

  // Check if date is valid
  if (isNaN(date.getTime())) {
    return 'Invalid Date';
  }

  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);

  // Less than 1 minute
  if (diffInSeconds < 60) {
    return 'Just now';
  }

  // Less than 1 hour
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;
  }

  // Less than 24 hours
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  }

  // Less than 7 days
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) {
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  }

  // Otherwise, return absolute date
  return formatDate(timestamp);
}

/**
 * Truncate text to specified length with ellipsis
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length (default: 50)
 * @returns {string} - Truncated text with ellipsis if needed
 */
export function truncateText(text, maxLength = 50) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
}

/**
 * Format RGB array to CSS rgb() string
 * @param {Array} rgbArray - RGB values as [r, g, b]
 * @returns {string} - Formatted RGB string (e.g., "rgb(255, 87, 51)")
 */
export function formatRgb(rgbArray) {
  if (!Array.isArray(rgbArray) || rgbArray.length !== 3) {
    return '';
  }

  const [r, g, b] = rgbArray;
  return `rgb(${r}, ${g}, ${b})`;
}

/**
 * Determine if a color is light or dark
 * @param {string} hexColor - Hex color code (e.g., "#FF5733")
 * @returns {boolean} - True if light color, false if dark
 */
export function isLightColor(hexColor) {
  // Remove # if present
  const hex = hexColor.replace('#', '');

  // Convert to RGB
  const r = parseInt(hex.substring(0, 2), 16) / 255;
  const g = parseInt(hex.substring(2, 4), 16) / 255;
  const b = parseInt(hex.substring(4, 6), 16) / 255;

  // Apply gamma correction
  const applyGamma = (c) => {
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };

  const R = applyGamma(r);
  const G = applyGamma(g);
  const B = applyGamma(b);

  // Calculate relative luminance
  const luminance = 0.2126 * R + 0.7152 * G + 0.0722 * B;

  return luminance > 0.5;
}

/**
 * Get contrasting text color for a background color
 * @param {string} hexColor - Background hex color code
 * @returns {string} - Text color ("#000000" or "#FFFFFF")
 */
export function getContrastColor(hexColor) {
  return isLightColor(hexColor) ? '#000000' : '#FFFFFF';
}

/**
 * Validate hex color format
 * @param {string} hexColor - Hex color code to validate
 * @returns {boolean} - True if valid hex color
 */
export function validateHexColor(hexColor) {
  if (!hexColor || typeof hexColor !== 'string') {
    return false;
  }
  return /^#[0-9A-F]{6}$/i.test(hexColor);
}
