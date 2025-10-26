<template>
  <Transition name="fade">
    <div v-if="show" :class="['notification-toast', `notification-${type}`]">
      <div class="notification-icon">
        <span v-if="type === 'success'">✓</span>
        <span v-else-if="type === 'error'">✕</span>
        <span v-else>ℹ</span>
      </div>
      <div class="notification-message">{{ message }}</div>
      <button class="notification-close" @click="close" aria-label="Close notification">
        ×
      </button>
    </div>
  </Transition>
</template>

<script setup>
import { onUnmounted, watch } from 'vue';

const props = defineProps({
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    default: 'info',
    validator: (value) => ['success', 'error', 'info'].includes(value)
  },
  duration: {
    type: Number,
    default: 3000
  },
  show: {
    type: Boolean,
    required: true
  }
});

const emit = defineEmits(['close', 'update:show']);

let timeoutId = null;

const close = () => {
  emit('close');
  emit('update:show', false);
};

// Watch for show prop changes to handle auto-dismiss
watch(() => props.show, (newValue) => {
  // Clear existing timeout
  if (timeoutId) {
    clearTimeout(timeoutId);
    timeoutId = null;
  }

  // Set new timeout when notification is shown
  if (newValue && props.duration > 0) {
    timeoutId = setTimeout(() => {
      close();
    }, props.duration);
  }
});

onUnmounted(() => {
  if (timeoutId) {
    clearTimeout(timeoutId);
  }
});
</script>

<style scoped>
.notification-toast {
  position: fixed;
  top: var(--spacing-xl);
  right: var(--spacing-xl);
  min-width: 300px;
  max-width: 500px;
  padding: var(--spacing-lg);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  z-index: 9999;
  background-color: var(--color-surface);
  border-left: 4px solid;
}

.notification-success {
  border-left-color: var(--color-success);
}

.notification-error {
  border-left-color: var(--color-danger);
}

.notification-info {
  border-left-color: var(--color-info);
}

.notification-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  font-weight: bold;
  font-size: 1.125rem;
  flex-shrink: 0;
}

.notification-success .notification-icon {
  background-color: var(--color-success);
  color: white;
}

.notification-error .notification-icon {
  background-color: var(--color-danger);
  color: white;
}

.notification-info .notification-icon {
  background-color: var(--color-info);
  color: white;
}

.notification-message {
  flex: 1;
  color: var(--color-text);
  font-size: var(--font-size-base);
  line-height: 1.5;
}

.notification-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--color-text-light);
  cursor: pointer;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
  flex-shrink: 0;
}

.notification-close:hover {
  background-color: var(--color-border);
  color: var(--color-text);
}

@media (max-width: 768px) {
  .notification-toast {
    top: var(--spacing-md);
    right: var(--spacing-md);
    left: var(--spacing-md);
    min-width: auto;
    max-width: none;
  }
}
</style>
