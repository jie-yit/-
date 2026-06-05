<template>
  <div class="form-input-wrapper">
    <label v-if="label" class="form-label">{{ label }}</label>
    <div class="input-group" :class="{ 'has-prefix': prefixIcon }">
      <span v-if="prefixIcon" class="input-icon prefix">{{ prefixIcon }}</span>
      <input
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        @input="handleInput"
        @focus="handleFocus"
        @blur="handleBlur"
        class="form-input"
        :class="{ 
          'input-error': error,
          'input-focused': isFocused 
        }"
      />
      <span v-if="suffixIcon" class="input-icon suffix">{{ suffixIcon }}</span>
      <button 
        v-if="showClear && modelValue" 
        class="clear-btn"
        @click="handleClear"
      >×</button>
    </div>
    <span v-if="error" class="form-error">{{ error }}</span>
    <span v-if="helpText && !error" class="form-help">{{ helpText }}</span>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  label: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'text'
  },
  placeholder: {
    type: String,
    default: ''
  },
  error: {
    type: String,
    default: ''
  },
  helpText: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  readonly: {
    type: Boolean,
    default: false
  },
  prefixIcon: {
    type: String,
    default: ''
  },
  suffixIcon: {
    type: String,
    default: ''
  },
  showClear: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['update:modelValue', 'focus', 'blur'])

const isFocused = ref(false)

const handleInput = (e) => {
  emit('update:modelValue', e.target.value)
}

const handleFocus = () => {
  isFocused.value = true
  emit('focus')
}

const handleBlur = () => {
  isFocused.value = false
  emit('blur')
}

const handleClear = () => {
  emit('update:modelValue', '')
}
</script>

<style lang="scss">
.form-input-wrapper {
  margin-bottom: $spacing-md;

  .form-label {
    display: block;
    margin-bottom: $spacing-sm;
    font-size: $font-size-sm;
    font-weight: 500;
    color: $text-primary;
  }

  .input-group {
    position: relative;
    display: flex;
    align-items: center;

    .input-icon {
      position: absolute;
      font-size: 18px;
      z-index: 1;

      &.prefix {
        left: $spacing-sm;
      }

      &.suffix {
        right: $spacing-md;
      }
    }

    .form-input {
      width: 100%;
      height: 44px;
      padding: 0 $spacing-lg;
      border: 1px solid $border-color;
      border-radius: $radius-md;
      font-size: $font-size-base;
      background: $bg-white;
      transition: all 0.2s ease;
      outline: none;

      &::placeholder {
        color: $text-placeholder;
      }

      &:focus {
        border-color: $primary-color;
        box-shadow: 0 0 0 2px rgba($primary-color, 0.1);
      }

      &.input-error {
        border-color: $error-color;
      }

      &:disabled {
        background: $bg-gray;
        cursor: not-allowed;
      }
    }

    &.has-prefix .form-input {
      padding-left: 44px;
    }

    .clear-btn {
      position: absolute;
      right: $spacing-md;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: $text-placeholder;
      color: white;
      border: none;
      border-radius: 50%;
      font-size: 16px;
      cursor: pointer;
      opacity: 0.6;
      transition: opacity 0.2s ease;

      &:hover {
        opacity: 1;
      }
    }
  }

  .form-error {
    display: block;
    margin-top: $spacing-xs;
    font-size: 12px;
    color: $error-color;
  }

  .form-help {
    display: block;
    margin-top: $spacing-xs;
    font-size: 12px;
    color: $text-secondary;
  }
}
</style>
