<template>
  <div class="product-detail-view">
    <!-- 顶部导航栏 -->
    <div class="top-nav">
      <div class="nav-left" @click="goBack">
        <span class="back-icon">←</span>
      </div>
      <div class="nav-center">
        <div class="search-bar">
          <span class="search-icon">🔍</span>
          <span class="search-placeholder">{{ product.name.substring(0, 10) }}...</span>
        </div>
      </div>
      <div class="nav-right">
        <span class="nav-icon">⋮</span>
      </div>
    </div>

    <!-- 商品图片区域 -->
    <div class="product-image-section">
      <div class="image-gallery">
        <div class="thumbnail-list">
          <div 
            v-for="(img, index) in productImages" 
            :key="index"
            :class="['thumbnail-item', { active: currentImageIndex === index }]"
            @click="currentImageIndex = index"
          >
            <img :src="img" />
          </div>
        </div>
        <div class="main-image-wrapper">
          <el-carousel 
            height="300px" 
            indicator-position="none" 
            :model-value="currentImageIndex"
            @change="handleCarouselChange"
          >
            <el-carousel-item v-for="(img, index) in productImages" :key="index">
              <img :src="img" :alt="product.name" class="main-image" />
            </el-carousel-item>
          </el-carousel>
        </div>
      </div>
    </div>

    <!-- 商品信息区域 -->
    <div class="product-info-section">
      <!-- 价格区域 -->
      <div class="price-section">
        <div class="price-row">
          <div class="price-wrapper">
            <span class="price-symbol">¥</span>
            <span class="current-price">{{ product.price.toLocaleString() }}</span>
            <span v-if="product.originalPrice" class="original-price">¥{{ product.originalPrice.toLocaleString() }}</span>
          </div>
          <div class="price-right">
            <div class="vip-tag">88VIP</div>
            <span class="price-desc">开领88VIP，可享全年退货免运费</span>
          </div>
        </div>
        <div class="promo-row">
          <div class="promo-left">
            <div v-if="product.originalPrice" class="promo-tag red">平台加补后¥{{ product.price }}</div>
            <div class="promo-tag orange">510周年庆首单礼金</div>
          </div>
          <div class="promo-right">
            <button class="promo-btn">首单礼金店铺新客专享 即即用</button>
            <span class="promo-arrow">></span>
          </div>
        </div>
      </div>

      <!-- 商品标题 -->
      <div class="title-section">
        <h1 class="product-title">{{ product.name }}</h1>
        <p class="product-subtitle">{{ product.desc }}</p>
      </div>

      <!-- 销量和评价 -->
      <div class="stats-section">
        <div class="stat-item">
          <span class="stat-value">已售 {{ formatSales(product.sales) }}+</span>
        </div>
        <div class="stat-divider">|</div>
        <div class="stat-item">
          <span class="stat-value">多人评价"价格实惠" 超1千回头客</span>
        </div>
      </div>

      <!-- 配送信息 -->
      <div class="delivery-section">
        <div class="delivery-row">
          <span class="delivery-icon">🔗</span>
          <span class="delivery-text">预计明天发货 | 承诺48小时内发货</span>
        </div>
        <div class="delivery-row">
          <span class="delivery-icon">📍</span>
          <span class="delivery-text">多仓发货 至 南昌市 新建区</span>
        </div>
        <div class="delivery-row">
          <span class="delivery-icon">🛡️</span>
          <span class="delivery-text">大促价保 退款宝 假一赔四 极速退款 七天无理由退换</span>
        </div>
        <div class="delivery-row">
          <span class="delivery-icon">💳</span>
          <span class="delivery-text">信用卡支付</span>
        </div>
      </div>

      <!-- 规格选择 -->
      <div class="spec-section">
        <div class="spec-row">
          <span class="spec-label">套餐类型</span>
          <div class="spec-options">
            <span class="spec-option active">10卷装</span>
            <span class="spec-option">20卷装</span>
            <span class="spec-option">30卷装</span>
            <span class="spec-option">40卷装</span>
          </div>
          <div class="spec-switch">
            <span class="switch-text">切换大图模式</span>
            <span class="switch-arrow">⟳</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 店铺信息 -->
    <div class="shop-section">
      <div class="shop-header">
        <div class="shop-avatar">
          <img :src="product.image" class="shop-avatar-img" />
        </div>
        <div class="shop-info">
          <div class="shop-name-row">
            <span class="shop-tag mall">天猫</span>
            <span class="shop-name">心相印家居专营店</span>
            <span class="shop-arrow">></span>
          </div>
          <div class="shop-stats">
            <span class="shop-stat">★★★★★ 4.7</span>
            <span class="shop-divider">|</span>
            <span class="shop-stat">88VIP好评率97%</span>
            <span class="shop-divider">|</span>
            <span class="shop-stat">平均9小时发货</span>
          </div>
        </div>
      </div>
      <div class="shop-actions">
        <button class="shop-action-btn">
          <span class="action-icon">💬</span>
          <span class="action-text">客服</span>
        </button>
        <button class="shop-action-btn">
          <span class="action-icon">🏪</span>
          <span class="action-text">进店</span>
        </button>
      </div>
    </div>

    <!-- 商品详情展示 -->
    <div class="detail-section">
      <div class="detail-tabs">
        <span class="detail-tab active">详情</span>
        <span class="detail-tab">参数</span>
      </div>
      <div class="detail-images">
        <img :src="product.image" class="detail-image" />
        <img :src="product.image" class="detail-image" />
        <div class="detail-placeholder">更多商品图片...</div>
      </div>
    </div>

    <!-- 底部操作栏 -->
    <div class="bottom-bar">
      <div class="bottom-left">
        <div class="bottom-item" @click="goToHome">
          <span class="bottom-icon">🏠</span>
          <span class="bottom-text">首页</span>
        </div>
        <div class="bottom-item" @click="goToCart">
          <span class="bottom-icon">🛒</span>
          <span class="bottom-text">购物车</span>
          <span v-if="cartQuantity > 0" class="bottom-badge">{{ cartQuantity }}</span>
        </div>
      </div>
      <div class="bottom-right">
        <button class="add-cart-btn" @click="handleAddToCart">加入购物车</button>
        <button class="buy-now-btn" @click="handleBuyNow">立即购买</button>
      </div>
    </div>

    <Toast 
      v-model="showToast" 
      :message="toastMessage" 
      :type="toastType" 
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getProductById } from '@/data/products'
import { useCartStore } from '@/stores/cart'
import { useFavoritesStore } from '@/stores/favorites'
import { formatPrice as fp } from '@/utils/helpers'
import Toast from '@/components/Toast.vue'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()

const product = ref(null)
const showToast = ref(false)
const toastMessage = ref('')
const toastType = ref('success')
const currentImageIndex = ref(0)

const productImages = computed(() => {
  if (!product.value) return []
  return [
    product.value.image,
    product.value.image,
    product.value.image,
    product.value.image
  ]
})

const isFavorite = computed(() => {
  if (!product.value) return false
  return favoritesStore.isFavorite(product.value.id)
})

const cartQuantity = computed(() => {
  if (!product.value) return 0
  return cartStore.getItemQuantity(product.value.id)
})

const formatSales = (sales) => {
  if (sales >= 10000) {
    return (sales / 10000).toFixed(1) + '万'
  }
  return sales
}

const goBack = () => {
  router.back()
}

const goToHome = () => {
  router.push({ name: 'Home' })
}

const goToCart = () => {
  router.push({ name: 'Cart' })
}

const handleAddToCart = () => {
  if (!product.value) return
  cartStore.addItem(product.value, 1)
  toastMessage.value = '已加入购物车'
  toastType.value = 'success'
  showToast.value = true
}

const handleBuyNow = () => {
  if (!product.value) return
  cartStore.addItem(product.value, 1)
  router.push({ name: 'Checkout' })
}

const handleCarouselChange = (index) => {
  currentImageIndex.value = index
}

onMounted(() => {
  const productId = route.params.id
  product.value = getProductById(productId)
})
</script>

<style lang="scss">
.product-detail-view {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 70px;

  .top-nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 48px;
    background: white;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 12px;
    z-index: 1000;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);

    .nav-left {
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;

      .back-icon {
        font-size: 24px;
        color: #333;
      }
    }

    .nav-center {
      flex: 1;
      display: flex;
      justify-content: center;
      padding: 0 12px;

      .search-bar {
        width: 100%;
        max-width: 280px;
        height: 32px;
        background: #f5f5f5;
        border-radius: 16px;
        display: flex;
        align-items: center;
        padding: 0 12px;

        .search-icon {
          font-size: 14px;
          margin-right: 6px;
        }

        .search-placeholder {
          font-size: 13px;
          color: #999;
        }
      }
    }

    .nav-right {
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;

      .nav-icon {
        font-size: 20px;
        color: #333;
      }
    }
  }

  .product-image-section {
    background: white;
    margin-top: 48px;
    padding: 12px;

    .image-gallery {
      display: flex;
      gap: 12px;

      .thumbnail-list {
        display: flex;
        flex-direction: column;
        gap: 8px;

        .thumbnail-item {
          width: 60px;
          height: 60px;
          border-radius: 6px;
          overflow: hidden;
          border: 2px solid transparent;

          &.active {
            border-color: #ff4400;
          }

          img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
        }
      }

      .main-image-wrapper {
        flex: 1;
        height: 300px;
        border-radius: 8px;
        overflow: hidden;
        background: #fafafa;

        .main-image {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
      }
    }
  }

  .product-info-section {
    background: white;
    padding: 12px;
    margin-top: 8px;
  }

  .price-section {
    margin-bottom: 12px;

    .price-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 8px;

      .price-wrapper {
        display: flex;
        align-items: baseline;
        gap: 6px;

        .price-symbol {
          font-size: 16px;
          font-weight: 600;
          color: #ff4400;
        }

        .current-price {
          font-size: 28px;
          font-weight: 700;
          color: #ff4400;
        }

        .original-price {
          font-size: 13px;
          color: #999;
          text-decoration: line-through;
        }
      }

      .price-right {
        display: flex;
        align-items: center;
        gap: 6px;

        .vip-tag {
          background: linear-gradient(135deg, #ff6b35 0%, #f7c59f 100%);
          color: white;
          font-size: 10px;
          padding: 2px 6px;
          border-radius: 4px;
          font-weight: 600;
        }

        .price-desc {
          font-size: 11px;
          color: #999;
        }
      }
    }

    .promo-row {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      background: linear-gradient(135deg, #fff5f0 0%, #fff8f0 100%);
      padding: 10px 12px;
      border-radius: 8px;

      .promo-left {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        max-width: 70%;

        .promo-tag {
          padding: 2px 8px;
          font-size: 11px;
          border-radius: 4px;
          font-weight: 500;

          &.red {
            background: #ffebe6;
            color: #ff4400;
          }

          &.orange {
            background: linear-gradient(135deg, #b8860b 0%, #daa520 100%);
            color: white;
          }
        }
      }

      .promo-right {
        display: flex;
        align-items: center;
        gap: 4px;

        .promo-btn {
          background: white;
          border: 1px solid #ff4400;
          color: #ff4400;
          font-size: 10px;
          padding: 4px 8px;
          border-radius: 12px;
          cursor: pointer;
        }

        .promo-arrow {
          color: #999;
          font-size: 12px;
        }
      }
    }
  }

  .title-section {
    margin-bottom: 12px;

    .product-title {
      font-size: 16px;
      font-weight: 600;
      color: #333;
      line-height: 1.5;
      margin-bottom: 6px;
    }

    .product-subtitle {
      font-size: 13px;
      color: #666;
      line-height: 1.5;
    }
  }

  .stats-section {
    display: flex;
    align-items: center;
    padding: 10px 0;
    border-top: 1px solid #f0f0f0;
    border-bottom: 1px solid #f0f0f0;

    .stat-item {
      .stat-value {
        font-size: 12px;
        color: #999;
      }
    }

    .stat-divider {
      margin: 0 8px;
      color: #ddd;
      font-size: 12px;
    }
  }

  .delivery-section {
    padding: 12px 0;

    .delivery-row {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 8px;

      &:last-child {
        margin-bottom: 0;
      }

      .delivery-icon {
        font-size: 14px;
      }

      .delivery-text {
        font-size: 12px;
        color: #666;
      }
    }
  }

  .spec-section {
    padding-top: 12px;
    border-top: 1px solid #f0f0f0;

    .spec-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;

      .spec-label {
        font-size: 13px;
        color: #666;
      }

      .spec-options {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;

        .spec-option {
          padding: 6px 16px;
          background: #f5f5f5;
          color: #333;
          font-size: 12px;
          border-radius: 4px;

          &.active {
            background: #ff4400;
            color: white;
          }
        }
      }

      .spec-switch {
        margin-left: auto;
        display: flex;
        align-items: center;
        gap: 4px;

        .switch-text {
          font-size: 11px;
          color: #999;
        }

        .switch-arrow {
          font-size: 12px;
          color: #999;
        }
      }
    }
  }

  .shop-section {
    background: white;
    margin-top: 8px;
    padding: 12px;

    .shop-header {
      display: flex;
      align-items: center;
      gap: 12px;

      .shop-avatar {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        overflow: hidden;
        background: #f5f5f5;

        .shop-avatar-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .shop-info {
        flex: 1;

        .shop-name-row {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 6px;

          .shop-tag {
            font-size: 10px;
            padding: 2px 6px;
            border-radius: 2px;
            font-weight: 600;

            &.mall {
              background: #ff4400;
              color: white;
            }
          }

          .shop-name {
            font-size: 14px;
            font-weight: 600;
            color: #333;
          }

          .shop-arrow {
            font-size: 12px;
            color: #999;
          }
        }

        .shop-stats {
          display: flex;
          align-items: center;
          gap: 6px;

          .shop-stat {
            font-size: 11px;
            color: #999;
          }

          .shop-divider {
            color: #ddd;
            font-size: 11px;
          }
        }
      }
    }

    .shop-actions {
      display: flex;
      gap: 12px;
      margin-top: 12px;
      padding-top: 12px;
      border-top: 1px solid #f0f0f0;

      .shop-action-btn {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        background: none;
        border: none;
        cursor: pointer;

        .action-icon {
          font-size: 20px;
        }

        .action-text {
          font-size: 11px;
          color: #666;
        }
      }
    }
  }

  .detail-section {
    background: white;
    margin-top: 8px;

    .detail-tabs {
      display: flex;
      padding: 12px 0;
      border-bottom: 1px solid #f0f0f0;

      .detail-tab {
        flex: 1;
        text-align: center;
        font-size: 14px;
        color: #666;
        position: relative;
        padding-bottom: 8px;

        &.active {
          color: #ff4400;
          font-weight: 600;

          &::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 40px;
            height: 2px;
            background: #ff4400;
          }
        }
      }
    }

    .detail-images {
      padding: 12px;

      .detail-image {
        width: 100%;
        border-radius: 8px;
        margin-bottom: 12px;
      }

      .detail-placeholder {
        text-align: center;
        padding: 40px;
        color: #999;
        font-size: 13px;
      }
    }
  }

  .bottom-bar {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    align-items: center;
    padding: 8px 12px;
    padding-bottom: calc(8px + env(safe-area-inset-bottom));
    background: white;
    box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
    z-index: 100;

    .bottom-left {
      display: flex;
      gap: 16px;
      padding-right: 12px;

      .bottom-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        cursor: pointer;
        position: relative;

        .bottom-icon {
          font-size: 20px;
        }

        .bottom-text {
          font-size: 10px;
          color: #666;
        }

        .bottom-badge {
          position: absolute;
          top: -4px;
          right: -8px;
          background: #ff4400;
          color: white;
          font-size: 10px;
          min-width: 16px;
          height: 16px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 4px;
        }
      }
    }

    .bottom-right {
      flex: 1;
      display: flex;
      gap: 8px;

      .add-cart-btn, .buy-now-btn {
        flex: 1;
        height: 44px;
        border: none;
        border-radius: 22px;
        font-size: 15px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;
      }

      .add-cart-btn {
        background: linear-gradient(135deg, #ffa500 0%, #ff8c00 100%);
        color: white;
      }

      .buy-now-btn {
        background: linear-gradient(135deg, #ff4400 0%, #ff6b35 100%);
        color: white;
      }

      .add-cart-btn:active, .buy-now-btn:active {
        transform: scale(0.98);
      }
    }
  }
}
</style>
