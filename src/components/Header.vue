<template>
  <header class="header">
    <div class="header-content">
      <button v-if="showBack" class="back-btn" @click="handleBack">
        <svg class="back-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </button>
      <div class="header-title">
        <slot name="title">{{ title }}</slot>
      </div>
      <div class="header-right">
        <slot name="right"></slot>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

defineProps({
  title: {
    type: String,
    default: ''
  },
  showBack: {
    type: Boolean,
    default: true
  }
})

const handleBack = () => {
  router.back()
}
</script>

<style lang="scss">
.header {
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  background: $bg-white;
  z-index: 90;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);

  .header-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 48px;
    padding: 0 $spacing-md;
  }

  .back-btn {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(0, 0, 0, 0.03);
    border: none;
    cursor: pointer;
    border-radius: 50%;
    transition: all 0.2s ease;

    .back-icon {
      width: 20px;
      height: 20px;
      color: #333;
      transition: transform 0.2s ease;
    }

    &:hover {
      background: rgba(0, 0, 0, 0.08);
    }

    &:active {
      background: rgba(0, 0, 0, 0.12);
      
      .back-icon {
        transform: translateX(-2px);
      }
    }
  }

  .header-title {
    flex: 1;
    text-align: center;
    font-size: $font-size-base;
    font-weight: 600;
    color: $text-primary;
  }

  .header-right {
    width: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
