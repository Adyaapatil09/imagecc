<template>
  <div class="upload-view">
    <div class="card upload-card">
      <h1 class="upload-title">Upload Image</h1>
      <p class="upload-description">
        Upload your images to extract beautiful color palettes. Supports JPEG, PNG, GIF, and WebP formats up to 5MB.
      </p>

      <!-- Drag and Drop Zone -->
      <div
        :class="['drag-drop-zone', { 'drag-active': isDragging }]"
        @dragover.prevent="handleDragOver"
        @dragleave.prevent="handleDragLeave"
        @drop.prevent="handleDrop"
      >
        <div class="upload-icon">📤</div>
        <p class="drag-text">Drag and drop your image here</p>
        <p class="or-text">or</p>
        <button type="button" class="btn btn-secondary browse-btn" @click="triggerFileInput">
          Browse Files
        </button>
        <input
          ref="fileInput"
          type="file"
          accept="image/jpeg,image/png,image/gif,image/webp"
          @change="onFileInputChange"
          style="display: none"
        />
      </div>

      <!-- Image Preview Section -->
      <div v-if="previewUrl" class="preview-section">
        <h3 class="preview-title">Preview</h3>
        <div class="preview-container">
          <img :src="previewUrl" alt="Preview" class="preview-image" />
        </div>
        <div class="file-info">
          <div class="info-row">
            <span class="info-label">File Name:</span>
            <span class="info-value">{{ selectedFile?.name }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">File Size:</span>
            <span class="info-value">{{ formatFileSize(selectedFile?.size) }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">File Type:</span>
            <span class="info-value">{{ selectedFile?.type }}</span>
          </div>
        </div>
        <button type="button" class="btn btn-secondary" @click="removeFile">
          Remove Image
        </button>
      </div>

      <!-- Upload Controls -->
      <div v-if="selectedFile" class="upload-controls">
        <button
          v-if="!uploading"
          type="button"
          class="btn btn-primary"
          @click="uploadImage"
          :disabled="!selectedFile"
        >
          Upload Image
        </button>
        <button
          v-if="uploading"
          type="button"
          class="btn btn-primary btn-loading"
          disabled
        >
          Uploading...
        </button>
      </div>

      <!-- Upload Progress -->
      <div v-if="uploading" class="progress-section">
        <div class="progress-container">
          <div class="progress-bar" :style="{ width: uploadProgress + '%' }"></div>
        </div>
        <p class="progress-text">{{ uploadProgress }}% uploaded</p>
      </div>
    </div>

    <!-- Notification Toast -->
    <NotificationToast
      v-model:show="notification.show"
      :message="notification.message"
      :type="notification.type"
      @close="notification.show = false"
    />
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import NotificationToast from '../components/NotificationToast.vue';
import useFileUpload from '../composables/useFileUpload.js';

const router = useRouter();

// Use file upload composable
const {
  selectedFile,
  previewUrl,
  uploading,
  uploadProgress,
  error,
  selectFile,
  uploadFile,
  reset,
  formatFileSize
} = useFileUpload();

// UI state
const fileInput = ref(null);
const isDragging = ref(false);
const notification = reactive({
  show: false,
  message: '',
  type: 'info'
});

/**
 * Handle file selection
 */
const handleFileSelect = async (file) => {
  if (!file) return false;

  const success = await selectFile(file);
  
  if (!success && error.value) {
    showNotification(error.value, 'error');
    return false;
  }
  
  return true;
};

/**
 * Drag and drop handlers
 */
const handleDragOver = () => {
  isDragging.value = true;
};

const handleDragLeave = () => {
  isDragging.value = false;
};

const handleDrop = (event) => {
  isDragging.value = false;
  const file = event.dataTransfer.files[0];
  handleFileSelect(file);
};

/**
 * File input change handler
 */
const onFileInputChange = async (event) => {
  const file = event.target.files[0];
  const success = await handleFileSelect(file);
  
  // Clear input if validation failed so same file can be reselected
  if (!success) {
    event.target.value = '';
  }
};

/**
 * Trigger file input click
 */
const triggerFileInput = () => {
  fileInput.value?.click();
};

/**
 * Remove selected file
 */
const removeFile = () => {
  reset();
  if (fileInput.value) {
    fileInput.value.value = '';
  }
};

/**
 * Upload image to server
 */
const uploadImage = async () => {
  try {
    const response = await uploadFile();
    
    showNotification('Image uploaded successfully!', 'success');
    
    // Reset form after short delay
    setTimeout(() => {
      removeFile();
      // Optionally navigate to history
      // router.push('/history');
    }, 1500);
  } catch (err) {
    const errorMessage = error.value || 'Failed to upload image. Please try again.';
    showNotification(errorMessage, 'error');
  }
};

/**
 * Show notification
 */
const showNotification = (message, type = 'info') => {
  notification.message = message;
  notification.type = type;
  notification.show = true;
};
</script>

<style scoped>
.upload-view {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-height: calc(100vh - 200px);
  padding: var(--spacing-xl) 0;
}

.upload-card {
  max-width: 800px;
  width: 100%;
}

.upload-title {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: var(--spacing-md);
  text-align: center;
}

.upload-description {
  font-size: var(--font-size-base);
  color: var(--color-text-light);
  text-align: center;
  margin-bottom: var(--spacing-2xl);
  line-height: 1.6;
}

/* Drag and Drop Zone */
.drag-drop-zone {
  border: 2px dashed var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-2xl);
  text-align: center;
  background-color: var(--color-background);
  cursor: pointer;
  transition: all var(--transition-base);
  margin-bottom: var(--spacing-xl);
}

.drag-drop-zone:hover {
  border-color: var(--color-primary);
  background-color: rgba(102, 126, 234, 0.05);
}

.drag-drop-zone.drag-active {
  border-color: var(--color-primary);
  background-color: rgba(102, 126, 234, 0.1);
  transform: scale(1.02);
}

.upload-icon {
  font-size: 4rem;
  margin-bottom: var(--spacing-md);
}

.drag-text {
  font-size: var(--font-size-lg);
  color: var(--color-text);
  margin-bottom: var(--spacing-sm);
}

.or-text {
  font-size: var(--font-size-sm);
  color: var(--color-text-light);
  margin: var(--spacing-md) 0;
}

/* Preview Section */
.preview-section {
  margin-bottom: var(--spacing-xl);
  padding: var(--spacing-xl);
  background-color: var(--color-background);
  border-radius: var(--radius-lg);
}

.preview-title {
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: var(--spacing-lg);
}

.preview-container {
  display: flex;
  justify-content: center;
  margin-bottom: var(--spacing-lg);
}

.preview-image {
  max-width: 100%;
  max-height: 400px;
  object-fit: contain;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
}

.file-info {
  display: grid;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-lg);
  padding: var(--spacing-md);
  background-color: var(--color-surface);
  border-radius: var(--radius-md);
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-sm) 0;
  border-bottom: 1px solid var(--color-border);
}

.info-row:last-child {
  border-bottom: none;
}

.info-label {
  font-weight: 600;
  color: var(--color-text);
}

.info-value {
  color: var(--color-text-light);
  word-break: break-all;
}

/* Upload Controls */
.upload-controls {
  display: flex;
  gap: var(--spacing-md);
  justify-content: center;
  margin-bottom: var(--spacing-lg);
}

.btn-loading {
  position: relative;
  color: transparent !important;
}

.btn-loading::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 16px;
  height: 16px;
  border: 2px solid white;
  border-radius: 50%;
  border-top-color: transparent;
  animation: spin 0.6s linear infinite;
}

/* Progress Section */
.progress-section {
  margin-top: var(--spacing-lg);
}

/* Use global progress utilities from style.css */

.progress-text {
  text-align: center;
  font-size: var(--font-size-sm);
  color: var(--color-text-light);
}

/* Responsive Styles */
@media (max-width: 768px) {
  .upload-view {
    padding: var(--spacing-md) 0;
  }

  .upload-card {
    padding: var(--spacing-lg);
  }

  .upload-title {
    font-size: var(--font-size-xl);
  }

  .upload-description {
    font-size: var(--font-size-sm);
  }

  .drag-drop-zone {
    padding: var(--spacing-xl);
  }

  .upload-icon {
    font-size: 3rem;
  }

  .preview-image {
    max-height: 300px;
  }

  .upload-controls {
    flex-direction: column;
  }

  .upload-controls .btn {
    width: 100%;
  }

  .info-row {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-xs);
  }
}
</style>
