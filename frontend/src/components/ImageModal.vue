<template>
  <Teleport to="body">
    <Transition name="modal">
      <div 
        v-if="show" 
        class="modal-overlay" 
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        @click="closeModal"
        @keydown="handleKeydown"
      >
        <div class="modal-content" @click.stop>
          <button 
            ref="closeButtonRef"
            class="modal-close" 
            @click="closeModal" 
            aria-label="Close modal"
          >
            ×
          </button>

          <div class="modal-image-container">
            <img 
              :src="image.url" 
              :alt="image.originalName" 
              class="modal-image"
              @load="imageLoaded = true"
            />
          </div>

          <div class="modal-metadata">
            <h2 id="modal-title" class="sr-only">{{ image.originalName }}</h2>
            <div class="metadata-row">
              <span class="metadata-label">Filename:</span>
              <span class="metadata-value">{{ image.originalName }}</span>
            </div>
            <div class="metadata-row">
              <span class="metadata-label">Size:</span>
              <span class="metadata-value">{{ formatFileSize(image.size) }}</span>
            </div>
            <div class="metadata-row">
              <span class="metadata-label">Uploaded:</span>
              <span class="metadata-value">{{ formatDate(image.uploadedAt) }}</span>
            </div>
          </div>

          <!-- Color Palette Section -->
          <div v-if="image.colors && image.colors.length > 0" class="modal-colors">
            <h3 class="colors-title">Color Palette</h3>
            <ColorPalette 
              :colors="image.colors" 
              :detailed="true" 
              size="large"
            />
            <p class="colors-hint">Click any color to copy its hex code</p>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { formatFileSize, formatDate } from '../utils/formatters.js';
import ColorPalette from './ColorPalette.vue';

const props = defineProps({
  show: {
    type: Boolean,
    required: true
  },
  image: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['close', 'update:show']);

const imageLoaded = ref(false);
const closeButtonRef = ref(null);
let previousActiveElement = null;
let focusableElements = [];
let firstFocusable = null;
let lastFocusable = null;

const closeModal = () => {
  emit('close');
  emit('update:show', false);
};

// Handle keyboard navigation
const handleKeydown = (event) => {
  if (event.key === 'Escape') {
    closeModal();
    return;
  }

  // Focus trap for Tab and Shift+Tab
  if (event.key === 'Tab') {
    if (!firstFocusable || !lastFocusable) return;

    if (event.shiftKey) {
      // Shift + Tab
      if (document.activeElement === firstFocusable) {
        event.preventDefault();
        lastFocusable.focus();
      }
    } else {
      // Tab
      if (document.activeElement === lastFocusable) {
        event.preventDefault();
        firstFocusable.focus();
      }
    }
  }
};

// Update focusable elements
const updateFocusableElements = () => {
  if (!closeButtonRef.value) return;

  const modalContent = closeButtonRef.value.closest('.modal-content');
  if (!modalContent) return;

  focusableElements = modalContent.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );

  if (focusableElements.length > 0) {
    firstFocusable = focusableElements[0];
    lastFocusable = focusableElements[focusableElements.length - 1];
  }
};

// Lock body scroll and manage focus when modal is open
watch(() => props.show, async (newValue) => {
  if (newValue) {
    // Store previously focused element
    previousActiveElement = document.activeElement;

    // Lock body scroll
    document.body.style.overflow = 'hidden';
    imageLoaded.value = false;

    // Wait for next tick to ensure DOM is updated
    await nextTick();

    // Set up focus trap
    updateFocusableElements();

    // Focus close button
    if (closeButtonRef.value) {
      closeButtonRef.value.focus();
    }
  } else {
    // Unlock body scroll
    document.body.style.overflow = '';

    // Restore focus to previously focused element
    if (previousActiveElement && typeof previousActiveElement.focus === 'function') {
      previousActiveElement.focus();
    }
    previousActiveElement = null;
  }
});

onMounted(() => {
  // Add event listener at document level for better compatibility
  document.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown);
  document.body.style.overflow = '';
});
</script>

<style scoped>
/* Screen reader only class for accessible title */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  padding: var(--spacing-lg);
}

.modal-content {
  position: relative;
  max-width: 95vw;
  max-height: 95vh;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.modal-close {
  position: absolute;
  top: -40px;
  right: 0;
  background: none;
  border: none;
  color: white;
  font-size: 2.5rem;
  cursor: pointer;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
  z-index: 10001;
}

.modal-close:hover {
  background-color: rgba(255, 255, 255, 0.1);
  transform: rotate(90deg);
}

.modal-image-container {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.modal-image {
  max-width: 90vw;
  max-height: 75vh;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: var(--radius-md);
}

.modal-metadata {
  background-color: rgba(255, 255, 255, 0.95);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.metadata-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-xs) 0;
  font-size: var(--font-size-sm);
}

.metadata-label {
  font-weight: 600;
  color: var(--color-text);
}

.metadata-value {
  color: var(--color-text-light);
  text-align: right;
  word-break: break-word;
}

.modal-colors {
  background-color: rgba(255, 255, 255, 0.95);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  margin-top: var(--spacing-md);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.colors-title {
  font-size: var(--font-size-base);
  font-weight: 600;
  color: var(--color-text);
  margin: 0;
}

.colors-hint {
  font-size: var(--font-size-xs);
  color: var(--color-text-light);
  font-style: italic;
  text-align: center;
  margin: var(--spacing-xs) 0 0 0;
}

@media (max-width: 768px) {
  .modal-overlay {
    padding: var(--spacing-md);
  }

  .modal-close {
    top: -35px;
    font-size: 2rem;
    width: 35px;
    height: 35px;
  }

  .modal-image {
    max-width: 95vw;
    max-height: 70vh;
  }

  .modal-metadata {
    padding: var(--spacing-sm);
  }

  .metadata-row {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-xs);
  }

  .metadata-value {
    text-align: left;
  }

  .modal-colors {
    padding: var(--spacing-sm);
  }
}
</style>
