import { ref, computed, onMounted } from 'vue';
import apiClient from '../config/api.js';

export default function useImageGallery() {
  // Data state
  const images = ref([]);
  const loading = ref(false);
  const loadingMore = ref(false);
  const error = ref(null);

  // Pagination state
  const hasMore = ref(false);
  const lastDocId = ref(null);
  const pageSize = ref(12);

  /**
   * Fetch images from API
   * @param {boolean} reset - If true, reset pagination and reload from start
   */
  const fetchImages = async (reset = false) => {
    try {
      // Reset state if needed
      if (reset) {
        images.value = [];
        lastDocId.value = null;
      }

      // Set loading state
      if (reset) {
        loading.value = true;
      } else {
        loadingMore.value = true;
      }

      // Build query params
      const params = {
        limit: pageSize.value
      };

      // Add pagination cursor if exists and not resetting
      if (lastDocId.value && !reset) {
        params.lastDocId = lastDocId.value;
      }

      // Make API request
      const response = await apiClient.get('/images', { params });

      // Update state with response data
      if (reset) {
        images.value = response.data.data;
      } else {
        images.value = [...images.value, ...response.data.data];
      }

      // Update pagination state
      hasMore.value = response.data.pagination.hasMore;
      lastDocId.value = response.data.pagination.lastDocId;

      // Clear error
      error.value = null;

    } catch (err) {
      console.error('Error fetching images:', err);
      error.value = err.response?.data?.message || 'Failed to load images. Please try again.';
    } finally {
      loading.value = false;
      loadingMore.value = false;
    }
  };

  /**
   * Load more images (next page)
   */
  const loadMore = () => {
    // Prevent loading if already loading or no more pages
    if (loadingMore.value || !hasMore.value) {
      return;
    }

    fetchImages(false);
  };

  /**
   * Refresh images from beginning
   */
  const refresh = () => {
    fetchImages(true);
  };

  /**
   * Delete image from local state (optimistic update)
   * @param {string} imageId - ID of image to remove
   */
  const deleteImage = (imageId) => {
    images.value = images.value.filter(img => img.id !== imageId);
  };

  // Computed properties
  const isEmpty = computed(() => {
    return images.value.length === 0 && !loading.value && !error.value;
  });

  const hasImages = computed(() => {
    return images.value.length > 0;
  });

  // Load images on mount
  onMounted(() => {
    fetchImages(true);
  });

  // Return state and methods
  return {
    images,
    loading,
    loadingMore,
    error,
    hasMore,
    isEmpty,
    hasImages,
    fetchImages,
    loadMore,
    refresh,
    deleteImage
  };
}
