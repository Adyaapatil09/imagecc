import { ref, onUnmounted } from 'vue';
import apiClient from '../config/api.js';
import { formatFileSize } from '../utils/formatters.js';

// Constants
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export default function useFileUpload() {
  // Reactive state
  const selectedFile = ref(null);
  const previewUrl = ref(null);
  const uploading = ref(false);
  const uploadProgress = ref(0);
  const error = ref(null);

  /**
   * Validate file type and size
   * @param {File} file - File to validate
   * @returns {Object} - { valid: boolean, error: string }
   */
  const validateFile = (file) => {
    if (!file) {
      return { valid: false, error: 'No file provided' };
    }

    // Validate MIME type
    if (!ALLOWED_TYPES.includes(file.type)) {
      return {
        valid: false,
        error: 'Invalid file type. Only JPEG, PNG, GIF, and WebP images are allowed.'
      };
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return {
        valid: false,
        error: `File size exceeds ${formatFileSize(MAX_FILE_SIZE)} limit.`
      };
    }

    return { valid: true, error: null };
  };

  /**
   * Generate preview URL for image file
   * @param {File} file - File to generate preview for
   * @returns {Promise} - Resolves when preview is ready
   */
  const generatePreview = (file) => {
    return new Promise((resolve, reject) => {
      // Use createObjectURL instead of FileReader for better memory management
      try {
        const blobUrl = URL.createObjectURL(file);
        previewUrl.value = blobUrl;
        resolve(blobUrl);
      } catch (err) {
        error.value = 'Failed to create preview';
        reject(err);
      }
    });
  };

  /**
   * Select and validate file
   * @param {File} file - File to select
   * @returns {boolean} - True if file is valid and selected
   */
  const selectFile = async (file) => {
    // Clear previous error
    error.value = null;

    // Validate file
    const validation = validateFile(file);
    if (!validation.valid) {
      error.value = validation.error;
      return false;
    }

    // Set selected file
    selectedFile.value = file;

    // Generate preview
    try {
      await generatePreview(file);
      return true;
    } catch (err) {
      error.value = 'Failed to generate preview';
      return false;
    }
  };

  /**
   * Upload file to server
   * @param {string} endpoint - API endpoint for upload (default: '/upload')
   * @returns {Promise} - Resolves with response data
   */
  const uploadFile = async (endpoint = '/upload') => {
    if (!selectedFile.value) {
      error.value = 'No file selected';
      throw new Error('No file selected');
    }

    try {
      // Set uploading state
      uploading.value = true;
      uploadProgress.value = 0;
      error.value = null;

      // Create FormData
      const formData = new FormData();
      formData.append('image', selectedFile.value);

      // Log for debugging
      console.log('Uploading file:', {
        name: selectedFile.value.name,
        type: selectedFile.value.type,
        size: selectedFile.value.size
      });

      // Make upload request with progress tracking
      // DON'T set Content-Type header - let browser set it with boundary
      const response = await apiClient.post(endpoint, formData, {
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total) {
            uploadProgress.value = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
          }
        }
      });

      return response.data;
    } catch (err) {
      // Set error message
      error.value = err.response?.data?.message || 'Failed to upload file';
      console.error('Upload error:', err.response?.data || err.message);
      throw err;
    } finally {
      uploading.value = false;
    }
  };

  /**
   * Reset all state
   */
  const reset = () => {
    // Revoke preview URL to free memory (only for blob URLs)
    if (previewUrl.value && previewUrl.value.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl.value);
    }

    selectedFile.value = null;
    previewUrl.value = null;
    uploading.value = false;
    uploadProgress.value = 0;
    error.value = null;
  };

  /**
   * Revoke preview URL to free memory
   */
  const revokePreview = () => {
    if (previewUrl.value && previewUrl.value.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl.value);
    }
  };

  // Cleanup on unmount
  onUnmounted(() => {
    revokePreview();
  });

  // Return state and methods
  return {
    selectedFile,
    previewUrl,
    uploading,
    uploadProgress,
    error,
    selectFile,
    uploadFile,
    reset,
    formatFileSize,
    validateFile
  };
}
