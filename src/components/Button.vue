<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="[
      'btn',
      `btn-${variant}`,
      `btn-${size}`,
      { 
        'btn-loading': loading,
        'btn-block': block,
        'btn-round': round
      }
    ]"
    @click="handleClick"
  >
    <span v-if="loading" class="loading-icon">
      <svg viewBox="0 0 24 24" class="loading-spinner">
        <circle class="path" cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="3"/>
      </svg>
    </span>
    <slot>{{ text }}</slot>
  </button>
</template>

<script setup>
defineProps({
  type: {
    type: String,
    default: 'button'
  },
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'success', 'warning', 'danger', 'outline', 'ghost'].includes(value)
  },
  size: {
    type: String,
    default: 'default',
    validator: (value) => ['small', 'default', 'large'].includes(value)
  },
  loading: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  },
  block: {
    type: Boolean,
    default: false
  },
  round: {
    type: Boolean,
    default: false
  },
  text: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['click'])

const handleClick = (e) => {
  emit('click', e)
}
</script>

<style lang="scss" scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: $spacing-sm $spacing-lg;
  font-size: $font-size-sm;
  font-weight: 500;
  border: none;
  border-radius: $radius-md;
  cursor: pointer;
  transition: all $transition-normal;
  position: relative;
  overflow: hidden;
  min-width: 80px;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
    transition: left $transition-slow;
  }

  &:hover::before {
    left: 100%;
  }

  &:active:not(:disabled) {
    transform: scale(0.96);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &-primary {
    background: $primary-gradient;
    color: white;
    box-shadow: 0 4px 12px rgba($primary-color, 0.35);

    &:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba($primary-color, 0.45);
    }
  }

  &-secondary {
    background: $secondary-gradient;
    color: white;
    box-shadow: 0 4px 12px rgba($secondary-color, 0.35);

    &:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba($secondary-color, 0.45);
    }
  }

  &-success {
    background: $success-color;
    color: white;
    box-shadow: 0 4px 12px rgba($success-color, 0.3);

    &:hover:not(:disabled) {
      background: $success-dark;
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba($success-color, 0.4);
    }
  }

  &-warning {
    background: $warning-color;
    color: $text-primary;
    box-shadow: 0 4px 12px rgba($warning-color, 0.3);

    &:hover:not(:disabled) {
      background: $warning-dark;
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba($warning-color, 0.4);
    }
  }

  &-danger {
    background: $error-color;
    color: white;
    box-shadow: 0 4px 12px rgba($error-color, 0.3);

    &:hover:not(:disabled) {
      background: $error-dark;
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba($error-color, 0.4);
    }
  }

  &-outline {
    background: transparent;
    border: 2px solid $primary-color;
    color: $primary-color;

    &:hover:not(:disabled) {
      background: rgba($primary-color, 0.08);
      border-color: $primary-light;
    }
  }

  &-ghost {
    background: transparent;
    color: $text-regular;

    &:hover:not(:disabled) {
      background: rgba($primary-color, 0.08);
      color: $primary-color;
    }
  }

  &-small {
    padding: $spacing-xs $spacing-md;
    font-size: $font-size-xs;
    min-width: 60px;
  }

  &-default {
    padding: $spacing-sm $spacing-lg;
    font-size: $font-size-sm;
  }

  &-large {
    padding: $spacing-md $spacing-xl;
    font-size: $font-size-base;
    min-width: 120px;
  }

  &-block {
    width: 100%;
  }

  &-round {
    border-radius: $radius-full;
    padding-left: $spacing-xl;
    padding-right: $spacing-xl;
  }

  &-loading {
    pointer-events: none;
    opacity: 0.7;

    .loading-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: $spacing-xs;

      .loading-spinner {
        width: 16px;
        height: 16px;
        animation: spin 0.8s linear infinite;

        .path {
          stroke-linecap: round;
          stroke-dasharray: 50;
          stroke-dashoffset: 15;
        }
      }
    }
  }
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>
