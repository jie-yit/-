<template>
  <div class="product-card" @click="handleClick">
    <div class="clickable-area" @click.stop="handleClick">
      <div class="product-image-wrapper">
        <div class="product-image">
          <img :src="product.image" :alt="product.name" loading="lazy" />
          <div v-if="product.originalPrice" class="discount-tag">
            {{ getDiscount }}
          </div>
          <div class="image-overlay">
            <div class="rating-badge">
              <svg class="star-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              <span>{{ product.rating }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="product-info">
        <h3 class="product-name">{{ product.name }}</h3>
        <p class="product-desc">{{ product.desc }}</p>
        <div class="product-tags">
          <span v-if="product.stock > 50" class="tag tag-stock">库存充足</span>
          <span v-else-if="product.stock > 10" class="tag tag-warning">即将售罄</span>
          <span v-else class="tag tag-danger">仅剩{{ product.stock }}件</span>
        </div>
        <div class="product-bottom">
          <div class="product-price">
            <span class="price-symbol">¥</span>
            <span class="price-current">{{ product.price.toLocaleString() }}</span>
            <span v-if="product.originalPrice" class="price-original">
              ¥{{ product.originalPrice.toLocaleString() }}
            </span>
          </div>
          <span class="product-sales">{{ formatSales(product.sales) }}已售</span>
        </div>
      </div>
    </div>
    <button class="add-cart-btn" @click.stop="handleAddCart">
      <svg v-if="!isAdding" class="cart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="9" cy="21" r="1"/>
        <circle cx="20" cy="21" r="1"/>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 1.99-1.61L23 6H6"/>
      </svg>
      <span v-else class="adding-icon">✓</span>
    </button>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { formatPrice as fp } from '@/utils/helpers'

const router = useRouter()
const cartStore = useCartStore()
const isAdding = ref(false)

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const getDiscount = computed(() => {
  if (props.product.originalPrice) {
    const discount = Math.round((1 - props.product.price / props.product.originalPrice) * 100)
    return `${discount}% OFF`
  }
  return ''
})

const formatPrice = (price) => fp(price)

const formatSales = (sales) => {
  if (sales >= 10000) {
    return (sales / 10000).toFixed(1) + '万'
  }
  return sales
}

const emit = defineEmits(['show-detail'])

const handleClick = () => {
  console.log('ProductCard 点击事件触发:', props.product)
  emit('show-detail', props.product)
}

const handleAddCart = () => {
  isAdding.value = true
  cartStore.addItem(props.product, 1)
  
  // 添加成功动画
  setTimeout(() => {
    isAdding.value = false
  }, 600)
  
  // 创建临时的成功提示
  showToast()
}

const showToast = () => {
  // 创建临时Toast元素
  const toast = document.createElement('div')
  toast.className = 'temp-toast'
  toast.innerHTML = `
    <div class="toast-content">
      <span class="toast-check">✓</span>
      <span class="toast-text">已加入购物车</span>
    </div>
  `
  document.body.appendChild(toast)
  
  // 添加动画类
  setTimeout(() => {
    toast.classList.add('show')
  }, 10)
  
  // 2秒后移除
  setTimeout(() => {
    toast.classList.remove('show')
    setTimeout(() => {
      document.body.removeChild(toast)
    }, 300)
  }, 1500)
}
</script>

<style lang="scss" scoped>
.product-card {
  background: $bg-card;
  border-radius: $radius-md;
  overflow: hidden;
  box-shadow: $shadow-sm;
  position: relative;
  transition: all $transition-normal;
  -webkit-tap-highlight-color: transparent;

  .clickable-area {
    cursor: pointer;
    padding-bottom: 48px;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: $shadow-md;
  }

  &:active {
    transform: translateY(-1px) scale(0.99);
    box-shadow: $shadow-sm;
  }

  /* 移动端点击涟漪效果 */
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    background: rgba($primary-color, 0.1);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    transition: width 0.4s ease, height 0.4s ease, opacity 0.4s ease;
    pointer-events: none;
  }

  &:active::before {
    width: 200px;
    height: 200px;
    opacity: 0;
  }

  .product-image-wrapper {
    position: relative;
    overflow: hidden;
    border-radius: $radius-md $radius-md 0 0;
  }

  .product-image {
    position: relative;
    width: 100%;
    padding-top: 85%;
    overflow: hidden;

    img {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform $transition-normal;
    }

    &:hover img {
      transform: scale(1.05);
    }

    .discount-tag {
      position: absolute;
      top: 8px;
      left: 8px;
      background: $error-color;
      color: white;
      font-size: 10px;
      font-weight: 600;
      padding: 3px 8px;
      border-radius: $radius-sm;
      z-index: 2;
      box-shadow: 0 2px 6px rgba($error-color, 0.3);
    }

    .image-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.1) 100%);
      opacity: 0;
      transition: opacity $transition-normal;
      display: flex;
      align-items: flex-end;
      justify-content: flex-end;
      padding: 8px;
      z-index: 2;
      pointer-events: none;
    }

    &:hover .image-overlay {
      opacity: 1;
    }

    .rating-badge {
        display: flex;
        align-items: center;
        gap: 2px;
        background: rgba(255,255,255,0.95);
        padding: 3px 6px;
        border-radius: $radius-full;
        font-size: 10px;
        font-weight: 600;
        color: $warning-color;
        box-shadow: $shadow-sm;

        .star-icon {
          width: 10px;
          height: 10px;
        }
      }
  }

  .product-info {
    padding: $spacing-sm;

    .product-name {
      font-size: $font-size-xs;
      font-weight: 600;
      color: $text-primary;
      margin-bottom: 4px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      line-height: 1.4;
      padding-right: 36px;
    }

    .product-desc {
      display: none;
    }

    .product-tags {
      display: flex;
      gap: 4px;
      margin-bottom: 6px;

      .tag {
        font-size: 9px;
        padding: 1px 6px;
        border-radius: $radius-sm;
        font-weight: 500;

        &-stock {
          background: rgba($success-color, 0.1);
          color: $success-color;
        }

        &-warning {
          background: rgba($warning-color, 0.1);
          color: $warning-dark;
        }

        &-danger {
          background: rgba($error-color, 0.1);
          color: $error-color;
        }
      }
    }

    .product-bottom {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;

      .product-price {
        display: flex;
        align-items: baseline;
        gap: 3px;

        .price-symbol {
          font-size: $font-size-xs;
          font-weight: 600;
          color: $error-color;
        }

        .price-current {
          font-size: $font-size-lg;
          font-weight: 700;
          color: $error-color;
          line-height: 1;
        }

        .price-original {
          font-size: 10px;
          color: $text-placeholder;
          text-decoration: line-through;
        }
      }

      .product-sales {
        font-size: 10px;
        color: $text-muted;
      }
    }
  }

  .add-cart-btn {
    position: absolute;
    right: $spacing-sm;
    bottom: $spacing-sm;
    width: 32px;
    height: 32px;
    background: $primary-gradient;
    color: white;
    border: none;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 3px 10px rgba($primary-color, 0.4);
    transition: all $transition-normal;
    z-index: 3;

    &:hover {
      transform: scale(1.08);
      box-shadow: 0 4px 14px rgba($primary-color, 0.5);
    }

    &:active {
      transform: scale(0.92);
    }

    .cart-icon {
      width: 14px;
      height: 14px;
      transition: all 0.2s ease;
    }

    .adding-icon {
      font-size: 16px;
      font-weight: bold;
      animation: pulse 0.3s ease;
    }

    &.success {
      background: $success-color;
      box-shadow: 0 3px 10px rgba($success-color, 0.4);
    }
  }
}

@keyframes pulse {
  0% {
    transform: scale(0.5);
    opacity: 0;
  }
  50% {
    transform: scale(1.2);
    opacity: 1;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}
</style>

<style lang="scss">
/* 临时Toast样式 */
.temp-toast {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) scale(0.8);
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(10px);
  padding: 14px 28px;
  border-radius: 12px;
  z-index: 9999;
  opacity: 0;
  transition: all 0.3s ease;
  pointer-events: none;

  &.show {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }

  .toast-content {
    display: flex;
    align-items: center;
    gap: 10px;

    .toast-check {
      color: #10b981;
      font-size: 20px;
      font-weight: bold;
    }

    .toast-text {
      color: white;
      font-size: 14px;
      font-weight: 500;
    }
  }
}
</style>
