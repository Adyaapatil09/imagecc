<template>
  <div class="color-palette">
    <p v-if="title" class="palette-title">{{ title }}</p>

    <!-- Empty State -->
    <div v-if="!colors || colors.length === 0" class="palette-empty">
      No colors extracted
    </div>

    <!-- Color Swatches -->
    <div v-else class="color-swatches">
      <div
        v-for="(color, index) in colors"
        :key="index"
        :class="['color-swatch', swatchSizeClass, { copied: copiedColor === color.hex }]"
        :style="{ backgroundColor: color.hex }"
        :aria-label="`Copy color ${color.hex}`"
        role="button"
        tabindex="0"
        @click="copyToClipboard(color.hex)"
        @keydown.enter="copyToClipboard(color.hex)"
        @keydown.space.prevent="copyToClipboard(color.hex)"
      >
        <!-- Copied checkmark overlay -->
        <span v-if="copiedColor === color.hex" class="copied-check">✓</span>

        <!-- Tooltip on hover -->
        <span class="swatch-tooltip">{{ color.hex }}</span>
      </div>
    </div>

    <!-- Detailed info below swatches -->
    <div v-if="detailed && colors && colors.length > 0" class="color-details">
      <div
        v-for="(color, index) in colors"
        :key="`detail-${index}`"
        class="color-detail-item"
      >
        <span class="hex-code">{{ color.hex }}</span>
        <span v-if="color.name" class="color-name">{{ color.name }}</span>
      </div>
    </div>

    <!-- Copied message -->
    <Transition name="fade">
      <div v-if="showCopiedMessage" class="copied-message">
        Copied!
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  colors: {
    type: Array,
    required: true
  },
  title: {
    type: String,
    default: ''
  },
  detailed: {
    type: Boolean,
    default: false
  },
  size: {
    type: String,
    default: 'medium',
    validator: (value) => ['small', 'medium', 'large'].includes(value)
  }
});

const copiedColor = ref(null);
const showCopiedMessage = ref(false);

const swatchSizeClass = computed(() => {
  const sizeMap = {
    small: 'swatch-sm',
    medium: 'swatch-md',
    large: 'swatch-lg'
  };
  return sizeMap[props.size] || 'swatch-md';
});

/**
 * Copy hex color to clipboard
 */
const copyToClipboard = async (hexCode) => {
  try {
    // Try modern Clipboard API
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(hexCode);
      showFeedback(hexCode);
    } else {
      // Fallback for older browsers
      fallbackCopy(hexCode);
    }
  } catch (error) {
    console.error('Failed to copy color:', error);
    fallbackCopy(hexCode);
  }
};

/**
 * Fallback copy method for older browsers
 */
const fallbackCopy = (text) => {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  
  try {
    document.execCommand('copy');
    showFeedback(text);
  } catch (error) {
    console.error('Fallback copy failed:', error);
  } finally {
    document.body.removeChild(textarea);
  }
};

/**
 * Show copy feedback
 */
const showFeedback = (hexCode) => {
  copiedColor.value = hexCode;
  showCopiedMessage.value = true;

  setTimeout(() => {
    copiedColor.value = null;
    showCopiedMessage.value = false;
  }, 2000);
};
</script>

<style scoped>
/* Component-specific styles only - shared swatch styles in global CSS */
.color-palette {
  position: relative;
}

.palette-title {
  font-size: var(--font-size-sm);
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: var(--spacing-sm);
}

.palette-empty {
  text-align: center;
  color: var(--color-text-light);
  font-style: italic;
  padding: var(--spacing-md);
  font-size: var(--font-size-sm);
}

.color-details {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-md);
  margin-top: var(--spacing-md);
}

.color-detail-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-xs);
}

.color-name {
  font-size: var(--font-size-xs);
  color: var(--color-text-light);
  font-weight: 500;
}

.copied-message {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: var(--color-success);
  color: white;
  padding: var(--spacing-xs) var(--spacing-md);
  border-radius: var(--radius-sm);
  font-size: var(--font-size-sm);
  font-weight: 600;
  box-shadow: var(--shadow-lg);
  z-index: 1000;
  pointer-events: none;
}

@media (max-width: 768px) {
  .color-details {
    gap: var(--spacing-sm);
  }
}
</style>
