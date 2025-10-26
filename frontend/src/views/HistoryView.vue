<template>
  <div class="history-view">
    <div class="card history-card">
      <!-- Header Section -->
      <div class="history-header">
        <div>
          <h1 class="history-title">Image History</h1>
          <p class="history-description">
            Browse and manage your uploaded images. Click on any image to view it in full size.
          </p>
        </div>
        <div class="header-actions">
          <button class="btn btn-secondary" @click="refresh" :disabled="loading">
            🔄 Refresh
          </button>
          <span v-if="hasImages" class="image-count">
            {{ images.length }} image{{ images.length !== 1 ? 's' : '' }}
          </span>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <p>Loading images...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="isEmpty" class="empty-state">
        <div class="empty-state-icon">📷</div>
        <h3>No images uploaded yet</h3>
        <p>Start by uploading your first image to see it here.</p>
        <button class="btn btn-primary" @click="navigateToUpload">
          Upload Image
        </button>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="error-state">
        <div class="error-icon">⚠️</div>
        <p class="error-message">{{ error }}</p>
        <button class="btn btn-secondary" @click="refresh">
          Try Again
        </button>
      </div>

      <!-- Image Grid -->
      <div v-else class="image-grid">
        <div 
          v-for="image in images" 
          :key="image.id" 
          class="image-card"
          @click="openModal(image)"
        >
          <img 
            :src="image.url" 
            :alt="image.originalName" 
            class="image-thumbnail"
            loading="lazy"
          />
          <div class="image-overlay">
            <p class="image-name">{{ truncateText(image.originalName, 30) }}</p>
            <ColorPalette 
              v-if="image.colors && image.colors.length > 0" 
              :colors="image.colors" 
              size="small"
              class="overlay-palette"
            />
          </div>
        </div>
      </div>

      <!-- Load More Button -->
      <div v-if="hasMore && !loadingMore && hasImages" class="load-more-section">
        <button class="btn btn-primary" @click="loadMore">
          Load More Images
        </button>
      </div>

      <!-- Loading More Indicator -->
      <div v-if="loadingMore" class="loading-more">
        <div class="spinner spinner-sm"></div>
        <p>Loading more images...</p>
      </div>
    </div>

    <!-- Image Modal -->
    <ImageModal
      v-model:show="modalVisible"
      :image="selectedImage"
      @close="closeModal"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import useImageGallery from '../composables/useImageGallery.js';
import ImageModal from '../components/ImageModal.vue';
import ColorPalette from '../components/ColorPalette.vue';
import { truncateText } from '../utils/formatters.js';

const router = useRouter();

// Use image gallery composable
const {
  images,
  loading,
  loadingMore,
  error,
  hasMore,
  isEmpty,
  hasImages,
  loadMore,
  refresh
} = useImageGallery();

// Modal state
const modalVisible = ref(false);
const selectedImage = ref({
  url: '',
  originalName: '',
  size: 0,
  uploadedAt: ''
});

/**
 * Open modal with selected image
 */
const openModal = (image) => {
  selectedImage.value = image;
  modalVisible.value = true;
};

/**
 * Close modal
 */
const closeModal = () => {
  modalVisible.value = false;
};

/**
 * Navigate to upload page
 */
const navigateToUpload = () => {
  router.push('/upload');
};
</script>

<style scoped>
.history-view {
  padding: var(--spacing-xl) 0;
  min-height: calc(100vh - 200px);
}

.history-card {
  max-width: 1400px;
  margin: 0 auto;
}

/* Header Section */
.history-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--spacing-xl);
  gap: var(--spacing-lg);
}

.history-title {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: var(--spacing-sm);
}

.history-description {
  font-size: var(--font-size-base);
  color: var(--color-text-light);
  line-height: 1.6;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  flex-shrink: 0;
}

.image-count {
  font-size: var(--font-size-sm);
  color: var(--color-text-light);
  font-weight: 500;
  white-space: nowrap;
}

/* Image Grid */
.image-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-xl);
}

.image-card {
  position: relative;
  aspect-ratio: 1 / 1;
  border-radius: var(--radius-md);
  overflow: hidden;
  cursor: pointer;
  transition: all var(--transition-base);
  box-shadow: var(--shadow-sm);
  background-color: var(--color-background);
}

.image-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.image-thumbnail {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-base);
}

.image-card:hover .image-thumbnail {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
  padding: var(--spacing-md);
  color: white;
  transform: translateY(100%);
  transition: transform var(--transition-base);
}

.image-card:hover .image-overlay {
  transform: translateY(0);
}

.image-name {
  font-size: var(--font-size-sm);
  font-weight: 500;
  margin: 0 0 var(--spacing-xs) 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.overlay-palette {
  margin-top: var(--spacing-xs);
}

/* Loading States - use global spinner utilities */
.loading-state,
.loading-more {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-2xl);
  gap: var(--spacing-md);
  color: var(--color-text-light);
}

/* Empty State - relies on global utilities */
.empty-state h3 {
  font-size: var(--font-size-xl);
  color: var(--color-text);
  margin-bottom: var(--spacing-sm);
}

.empty-state p {
  margin-bottom: var(--spacing-lg);
}

/* Error State */
.error-state {
  text-align: center;
  padding: var(--spacing-2xl);
}

.error-icon {
  font-size: 3rem;
  margin-bottom: var(--spacing-md);
}

.error-message {
  color: var(--color-danger);
  margin-bottom: var(--spacing-lg);
  font-size: var(--font-size-base);
}

/* Load More Section */
.load-more-section {
  display: flex;
  justify-content: center;
  margin-top: var(--spacing-xl);
}

/* Responsive Design */
@media (max-width: 1024px) {
  .image-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  }
}

@media (max-width: 768px) {
  .history-header {
    flex-direction: column;
    align-items: stretch;
  }

  .header-actions {
    justify-content: space-between;
  }

  .history-title {
    font-size: var(--font-size-xl);
  }

  .image-grid {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: var(--spacing-sm);
  }

  .image-overlay {
    transform: translateY(0);
    background: linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent);
  }
}
</style>
