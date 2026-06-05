<template>
  <div class="home-view">
    <div class="status-bar"></div>
    
    <header class="main-header">
      <div class="header-content">
        <div class="logo-section">
          <div class="logo">
            <span class="logo-icon">🛍️</span>
            <span class="logo-text">优选商城</span>
          </div>
        </div>
        <div class="header-actions">
          <button class="action-btn" @click="showMessages">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            <span v-if="messageUnread > 0" class="badge">{{ messageUnread > 99 ? '99+' : messageUnread }}</span>
          </button>
          <button class="action-btn" @click="goToCart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="9" cy="21" r="1"/>
              <circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 1.99-1.61L23 6H6"/>
            </svg>
            <span v-if="cartCount > 0" class="badge">{{ cartCount > 99 ? '99+' : cartCount }}</span>
          </button>
        </div>
      </div>
      
      <div class="search-bar">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.35-4.35"/>
        </svg>
        <input 
          type="text" 
          v-model="searchKeyword" 
          placeholder="搜索商品..." 
          @keyup.enter="handleSearch"
        />
        <button v-if="searchKeyword" class="clear-btn" @click="searchKeyword = ''">×</button>
        <button v-else class="search-btn" @click="handleSearch">搜索</button>
      </div>
    </header>

    <div class="banner-section">
        <div class="vip-banner">
          <div class="vip-left">
            <span class="vip-icon">👑</span>
            <div class="vip-info">
              <div class="vip-title">88VIP专享折扣</div>
              <div class="vip-desc">会员尊享更多权益</div>
            </div>
          </div>
          <button class="vip-btn">查看详情</button>
        </div>
        
        <el-carousel height="180px" indicator-position="bottom" autoplay interval="4000" arrow="hover">
          <el-carousel-item v-for="(banner, index) in banners" :key="index">
            <div 
              class="banner-card" 
              :style="{ background: banner.gradient }"
              @click="handleBannerClick(banner)"
            >
              <div class="banner-decoration"></div>
              <div class="banner-content">
                <span class="banner-tag">{{ banner.tag }}</span>
                <h1 class="banner-title">{{ banner.title }}</h1>
                <p class="banner-desc">{{ banner.desc }}</p>
                <button class="banner-btn">{{ banner.buttonText }}</button>
              </div>
            </div>
          </el-carousel-item>
        </el-carousel>
      </div>

    <section class="section">
      <div class="section-header">
        <h2 class="section-title">
          <span class="section-icon">🔥</span>
          热门精选
        </h2>
        <button class="section-more" @click="goToProducts">更多 ›</button>
      </div>
      <div class="product-scroll">
        <ProductCard 
          v-for="product in hotProducts.slice(0, 6)" 
          :key="product.id" 
          :product="product" 
          :horizontal="true"
          @show-detail="showProductDetail"
        />
      </div>
    </section>

    <section class="section">
      <div class="section-header">
        <h2 class="section-title">
          <span class="section-icon">🎁</span>
          限时特惠
        </h2>
        <div class="countdown">
          <span class="countdown-label">剩余时间</span>
          <div class="countdown-time">
            <span class="time-box">{{ countdown.hours }}</span>
            <span class="time-sep">:</span>
            <span class="time-box">{{ countdown.minutes }}</span>
            <span class="time-sep">:</span>
            <span class="time-box">{{ countdown.seconds }}</span>
          </div>
        </div>
      </div>
      <div class="flash-sale">
        <div 
          v-for="product in flashProducts" 
          :key="product.id"
          class="flash-item"
          @click="showProductDetail(product)"
        >
          <div class="flash-image-wrapper">
            <img :src="product.image" :alt="product.name" />
            <span class="flash-tag">-{{ getDiscount(product) }}%</span>
          </div>
          <div class="flash-info">
            <p class="flash-name">{{ product.name }}</p>
            <div class="flash-price-row">
              <span class="flash-price">¥{{ product.price }}</span>
              <span class="flash-original">¥{{ product.originalPrice }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-header">
        <h2 class="section-title">
          <span class="section-icon">✨</span>
          为你推荐
        </h2>
        <button class="section-more" @click="goToProducts">更多 ›</button>
      </div>
      <div class="product-grid">
        <ProductCard 
          v-for="product in recommendProducts" 
          :key="product" 
          :product="product" 
          @show-detail="showProductDetail"
        />
      </div>
    </section>

    <BottomNav />

    <!-- 商品详情弹窗 -->
    <div v-if="selectedProduct" class="product-detail-modal" @click.self="closeModal">
      <div class="modal-content">
        <div class="modal-header">
          <button class="close-btn" @click="closeModal">×</button>
        </div>
        <div class="modal-body">
          <div class="detail-image-section">
            <img :src="selectedProduct.image" :alt="selectedProduct.name" class="detail-image" />
          </div>
          <div class="detail-info-section">
            <div class="detail-price">
              <span class="price-symbol">¥</span>
              <span class="current-price">{{ selectedProduct.price.toLocaleString() }}</span>
              <span v-if="selectedProduct.originalPrice" class="original-price">¥{{ selectedProduct.originalPrice.toLocaleString() }}</span>
            </div>
            <h2 class="detail-title">{{ selectedProduct.name }}</h2>
            <p class="detail-desc">{{ selectedProduct.desc }}</p>
            <div class="detail-stats">
              <span class="stat">销量: {{ formatSales(selectedProduct.sales) }}</span>
              <span class="stat">评分: {{ selectedProduct.rating }} ⭐</span>
              <span class="stat">库存: {{ selectedProduct.stock }}件</span>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="add-cart-btn" @click="addToCart">加入购物车</button>
          <button class="buy-now-btn" @click="buyNow">立即购买</button>
        </div>
      </div>
    </div>

    <!-- 消息弹窗 -->
    <div v-if="showMessageModal" class="message-modal" @click.self="closeMessageModal">
      <div class="message-modal-content">
        <div class="message-modal-header">
          <span class="message-modal-title">消息通知</span>
          <button class="message-mark-all" @click="markAllRead" v-if="messageUnread > 0">全部已读</button>
          <button class="close-btn" @click="closeMessageModal">×</button>
        </div>
        <div class="message-modal-body">
          <div v-if="messages.length === 0" class="message-empty">
            <span class="empty-icon">📭</span>
            <p>暂无消息</p>
          </div>
          <div v-else class="message-list">
            <div 
              v-for="message in messages" 
              :key="message.id"
              class="message-item"
              :class="{ unread: !message.read }"
              @click="openMessage(message)"
            >
              <div class="message-icon" :class="message.type">
                <span v-if="message.type === 'order'">📦</span>
                <span v-else-if="message.type === 'promotion'">🎁</span>
                <span v-else>🔔</span>
              </div>
              <div class="message-content">
                <div class="message-title">{{ message.title }}</div>
                <div class="message-text">{{ message.content }}</div>
                <div class="message-time">{{ formatMessageTime(message.time) }}</div>
              </div>
              <div v-if="!message.read" class="message-dot"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 优惠券弹窗 -->
    <div v-if="showCoupon" class="coupon-modal" @click.self="closeCoupon">
      <div class="coupon-modal-content">
        <div class="coupon-header">
          <span class="coupon-icon">🎁</span>
          <h2 class="coupon-title">新人专享礼包</h2>
        </div>
        <div class="coupon-list">
          <div class="coupon-item" v-for="(coupon, index) in coupons" :key="index">
            <div class="coupon-left">
              <div class="coupon-value">
                <span class="coupon-currency">¥</span>
                <span class="coupon-amount">{{ coupon.amount }}</span>
              </div>
              <div class="coupon-condition">{{ coupon.condition }}</div>
            </div>
            <div class="coupon-right">
              <div class="coupon-name">{{ coupon.name }}</div>
              <div class="coupon-time">{{ coupon.time }}</div>
              <button class="coupon-btn" @click="claimCoupon(coupon, index)" :class="{ claimed: coupon.claimed }">
                {{ coupon.claimed ? '已领取' : '立即领取' }}
              </button>
            </div>
          </div>
        </div>
        <button class="coupon-close-btn" @click="closeCoupon">关闭</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useMessagesStore } from '@/stores/messages'
import { products, getHotProducts } from '@/data/products'
import ProductCard from '@/components/ProductCard.vue'
import BottomNav from '@/components/BottomNav.vue'

const router = useRouter()
const cartStore = useCartStore()
const messagesStore = useMessagesStore()

const searchKeyword = ref('')
const countdownSeconds = ref(7199)
const selectedProduct = ref(null)
const showMessageModal = ref(false)
const showCoupon = ref(false)
let countdownTimer = null

const coupons = ref([
  { amount: 50, name: '新人专享券', condition: '满199可用', time: '7天内有效', claimed: false },
  { amount: 20, name: '满减优惠券', condition: '满99可用', time: '7天内有效', claimed: false },
  { amount: 10, name: '无门槛券', condition: '无门槛使用', time: '7天内有效', claimed: false }
])

const banners = ref([
  {
    tag: '新人专享',
    title: '首单立减50元',
    desc: '新用户注册即享专属优惠',
    buttonText: '立即领取',
    gradient: 'linear-gradient(135deg, #ff4400 0%, #ff6b35 100%)',
    action: 'showCouponModal'
  },
  {
    tag: '限时特惠',
    title: '爆款直降30%',
    desc: '精选商品限时抢购',
    buttonText: '去抢购',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    action: 'goToProducts'
  },
  {
    tag: '会员日',
    title: '88VIP专享折扣',
    desc: '会员尊享更多权益',
    buttonText: '查看详情',
    gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    action: 'goToProfile'
  }
])

const cartCount = computed(() => cartStore.totalCount)
const messages = computed(() => messagesStore.messages)
const messageUnread = computed(() => messagesStore.unreadCount)
const hotProducts = computed(() => getHotProducts())
const flashProducts = computed(() => products.filter(p => p.originalPrice).slice(0, 4))
const recommendProducts = computed(() => products.slice(0, 6))

const countdown = computed(() => ({
  hours: Math.floor(countdownSeconds.value / 3600).toString().padStart(2, '0'),
  minutes: Math.floor((countdownSeconds.value % 3600) / 60).toString().padStart(2, '0'),
  seconds: (countdownSeconds.value % 60).toString().padStart(2, '0')
}))

const startCountdown = () => {
  countdownTimer = setInterval(() => {
    if (countdownSeconds.value > 0) {
      countdownSeconds.value--
    } else {
      countdownSeconds.value = 7199
    }
  }, 1000)
}

const handleSearch = () => {
  if (searchKeyword.value.trim()) {
    router.push({ name: 'Products', query: { keyword: searchKeyword.value } })
  }
}

const goToProducts = () => {
  router.push({ name: 'Products' })
}

const goToCart = () => {
  router.push({ name: 'Cart' })
}

const goToProfile = () => {
  router.push({ name: 'Profile' })
}

const handleBannerClick = (banner) => {
  const actions = {
    showCouponModal,
    goToProducts,
    goToProfile
  }
  if (actions[banner.action]) {
    actions[banner.action]()
  }
}

const showCouponModal = () => {
  showCoupon.value = true
  document.body.style.overflow = 'hidden'
}

const closeCoupon = () => {
  showCoupon.value = false
  document.body.style.overflow = ''
}

const claimCoupon = (coupon, index) => {
  if (!coupon.claimed) {
    coupons.value[index].claimed = true
  }
}

const getDiscount = (product) => {
  if (!product.originalPrice) return '0'
  return Math.round((1 - product.price / product.originalPrice) * 100)
}

const showProductDetail = (product) => {
  selectedProduct.value = product
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  selectedProduct.value = null
  document.body.style.overflow = ''
}

const showMessages = () => {
  messagesStore.loadMessages()
  showMessageModal.value = true
  document.body.style.overflow = 'hidden'
}

const closeMessageModal = () => {
  showMessageModal.value = false
  document.body.style.overflow = ''
}

const openMessage = (message) => {
  messagesStore.markAsRead(message.id)
}

const markAllRead = () => {
  messagesStore.markAllAsRead()
}

const formatSales = (sales) => {
  if (sales >= 10000) {
    return (sales / 10000).toFixed(1) + '万'
  }
  return sales
}

const formatMessageTime = (time) => {
  const date = new Date(time)
  const now = new Date()
  const diff = now - date
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  
  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes}分钟前`
  if (hours < 24) return `${hours}小时前`
  if (days < 7) return `${days}天前`
  
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  return `${month}-${day}`
}

const addToCart = () => {
  if (selectedProduct.value) {
    cartStore.addItem(selectedProduct.value, 1)
    closeModal()
  }
}

const buyNow = () => {
  if (selectedProduct.value) {
    cartStore.addItem(selectedProduct.value, 1)
    closeModal()
    router.push({ name: 'Cart' })
  }
}

onMounted(() => {
  messagesStore.loadMessages()
  startCountdown()
})

onUnmounted(() => {
  if (countdownTimer) {
    clearInterval(countdownTimer)
  }
})
</script>

<style lang="scss">
.home-view {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 70px;

  .status-bar {
    height: env(safe-area-inset-top);
    background: #ff4400;
  }

  .main-header {
    background: #ff4400;
    padding: 16px;
    padding-top: 8px;

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;

      .logo-section {
        .logo {
          display: flex;
          align-items: center;
          gap: 4px;

          .logo-icon {
            font-size: 28px;
          }

          .logo-text {
            font-size: 18px;
            font-weight: 700;
            color: white;
          }
        }
      }

      .header-actions {
        display: flex;
        gap: 16px;

        .action-btn {
          position: relative;
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;

          svg {
            width: 20px;
            height: 20px;
            color: white;
          }

          .badge {
            position: absolute;
            top: -2px;
            right: -2px;
            background: #ff4400;
            color: white;
            font-size: 10px;
            font-weight: 600;
            min-width: 18px;
            height: 18px;
            border-radius: 9px;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 0 4px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
            animation: badgePulse 2s infinite;
          }
        }
      }
    }

    .search-bar {
      display: flex;
      align-items: center;
      gap: 8px;
      background: white;
      border-radius: 12px;
      padding: 8px 16px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

      .search-icon {
        width: 18px;
        height: 18px;
        color: #999;
      }

      input {
        flex: 1;
        border: none;
        outline: none;
        font-size: 14px;
        color: #333;
      }

      .clear-btn {
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #999;
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 16px;
        cursor: pointer;
      }

      .search-btn {
        padding: 6px 16px;
        background: #ff4400;
        color: white;
        border: none;
        border-radius: 8px;
        font-size: 14px;
        cursor: pointer;
        transition: all 0.2s ease;

        &:active {
          transform: scale(0.95);
        }
      }
    }
  }

  .banner-section {
    padding: 16px;
    margin-top: -8px;
    display: flex;
    flex-direction: column;
    gap: 12px;

    .vip-banner {
      background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
      border-radius: 16px;
      padding: 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 4px 12px rgba(17, 153, 142, 0.3);

      .vip-left {
        display: flex;
        align-items: center;
        gap: 12px;

        .vip-icon {
          font-size: 28px;
        }

        .vip-info {
          .vip-title {
            font-size: 16px;
            font-weight: 700;
            color: white;
            margin-bottom: 2px;
          }

          .vip-desc {
            font-size: 12px;
            color: rgba(255, 255, 255, 0.8);
          }
        }
      }

      .vip-btn {
        background: rgba(255, 255, 255, 0.2);
        color: white;
        border: 1px solid rgba(255, 255, 255, 0.3);
        padding: 8px 20px;
        border-radius: 20px;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;

        &:hover {
          background: rgba(255, 255, 255, 0.3);
        }

        &:active {
          transform: scale(0.95);
        }
      }
    }

    :deep(.el-carousel) {
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
    }

    :deep(.el-carousel__container) {
      border-radius: 16px;
    }

    :deep(.el-carousel__indicator) {
      .el-carousel__button {
        background: rgba(255, 255, 255, 0.5);
        width: 8px;
        height: 8px;
        border-radius: 50%;
        margin: 0 4px;
      }
      .el-carousel__button.is-active {
        background: white;
        width: 24px;
        border-radius: 4px;
      }
    }

    .banner-card {
      position: relative;
      border-radius: 16px;
      padding: 24px;
      overflow: hidden;
      height: 180px;

      .banner-decoration {
        position: absolute;
        top: -50%;
        right: -20%;
        width: 180px;
        height: 180px;
        background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%);
      }

      .banner-content {
        position: relative;
        z-index: 2;

        .banner-tag {
          display: inline-block;
          background: rgba(255, 255, 255, 0.2);
          color: white;
          font-size: 12px;
          font-weight: 600;
          padding: 4px 12px;
          border-radius: 20px;
          margin-bottom: 8px;
        }

        .banner-title {
          font-size: 28px;
          font-weight: 800;
          color: white;
          margin-bottom: 6px;
        }

        .banner-desc {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.85);
          margin-bottom: 20px;
        }

        .banner-btn {
          background: white;
          color: #ff4400;
          border: none;
          padding: 10px 28px;
          border-radius: 24px;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);

          &:hover {
            transform: scale(1.02);
            box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
          }

          &:active {
            transform: scale(0.98);
          }
        }
      }
    }
  }

  .section {
    padding: 0 16px;
    margin-bottom: 28px;

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;

      .section-title {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 19px;
        font-weight: 700;
        color: #1a1a2e;

        .section-icon {
          font-size: 18px;
        }
      }

      .section-more {
        font-size: 13px;
        color: #666;
        background: transparent;
        border: none;
        cursor: pointer;
        padding: 4px 8px;
        border-radius: 6px;
        transition: background 0.2s ease;

        &:hover {
          background: rgba(0, 0, 0, 0.05);
        }
      }

      .countdown {
        display: flex;
        align-items: center;
        gap: 8px;
        background: linear-gradient(135deg, #fff5f0 0%, #ffe8dc 100%);
        padding: 6px 12px;
        border-radius: 20px;

        .countdown-label {
          font-size: 11px;
          color: #ff4400;
          font-weight: 600;
        }

        .countdown-time {
          display: flex;
          align-items: center;
          gap: 3px;

          .time-box {
            background: #1a1a2e;
            color: white;
            font-size: 14px;
            font-weight: 700;
            padding: 4px 8px;
            border-radius: 6px;
            font-family: 'SF Mono', 'Courier New', monospace;
          }

          .time-sep {
            color: #1a1a2e;
            font-weight: 700;
            font-size: 14px;
          }
        }
      }
    }

    .product-scroll {
      display: flex;
      gap: 14px;
      overflow-x: auto;
      padding-bottom: 12px;
      scrollbar-width: none;

      &::-webkit-scrollbar {
        display: none;
      }
    }

    .product-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
    }
  }

  .flash-sale {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;

    .flash-item {
      background: white;
      border-radius: 16px;
      overflow: hidden;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);

      &:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
      }

      &:active {
        transform: translateY(-2px);
      }

      .flash-image-wrapper {
        position: relative;
        width: 100%;
        padding-top: 90%;

        img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .flash-tag {
          position: absolute;
          top: 10px;
          left: 10px;
          background: linear-gradient(135deg, #ff4400 0%, #ff6b35 100%);
          color: white;
          font-size: 11px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 6px;
          box-shadow: 0 2px 8px rgba(255, 68, 0, 0.3);
        }
      }

      .flash-info {
        padding: 12px;

        .flash-name {
          font-size: 13px;
          color: #1a1a2e;
          font-weight: 500;
          margin-bottom: 6px;
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .flash-price-row {
          display: flex;
          align-items: baseline;
          gap: 6px;

          .flash-price {
            font-size: 20px;
            font-weight: 700;
            color: #ff4400;
          }

          .flash-original {
            font-size: 12px;
            color: #999;
            text-decoration: line-through;
          }
        }
      }
    }
  }

  // 商品详情弹窗样式
  .product-detail-modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: flex-end;
    z-index: 1000;
    animation: fadeIn 0.3s ease;

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    .modal-content {
      background: white;
      width: 100%;
      max-height: 90vh;
      border-radius: 16px 16px 0 0;
      display: flex;
      flex-direction: column;
      animation: slideUp 0.3s ease;

      @keyframes slideUp {
        from {
          transform: translateY(100%);
        }
        to {
          transform: translateY(0);
        }
      }

      .modal-header {
        padding: 16px;
        display: flex;
        justify-content: flex-end;
        border-bottom: 1px solid #f0f0f0;

        .close-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: none;
          background: #f5f5f5;
          font-size: 20px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #666;
          
          &:hover {
            background: #e0e0e0;
          }
          
          &:active {
            transform: scale(0.95);
          }
        }
      }

      .modal-body {
        flex: 1;
        overflow-y: auto;
        padding: 16px;

        .detail-image-section {
          width: 100%;
          display: flex;
          justify-content: center;
          margin-bottom: 20px;

          .detail-image {
            width: 100%;
            max-width: 300px;
            height: 300px;
            object-fit: contain;
            border-radius: 8px;
          }
        }

        .detail-info-section {
          .detail-price {
            display: flex;
            align-items: baseline;
            gap: 8px;
            margin-bottom: 12px;

            .price-symbol {
              font-size: 16px;
              color: #ff4400;
              font-weight: 600;
            }

            .current-price {
              font-size: 28px;
              font-weight: 700;
              color: #ff4400;
            }

            .original-price {
              font-size: 14px;
              color: #999;
              text-decoration: line-through;
            }
          }

          .detail-title {
            font-size: 18px;
            font-weight: 600;
            color: #333;
            margin-bottom: 8px;
            line-height: 1.4;
          }

          .detail-desc {
            font-size: 14px;
            color: #666;
            margin-bottom: 16px;
            line-height: 1.5;
          }

          .detail-stats {
            display: flex;
            gap: 16px;
            padding: 12px;
            background: #f9f9f9;
            border-radius: 8px;

            .stat {
              font-size: 13px;
              color: #666;
            }
          }
        }
      }

      .modal-footer {
        padding: 16px;
        display: flex;
        gap: 12px;
        border-top: 1px solid #f0f0f0;

        .add-cart-btn,
        .buy-now-btn {
          flex: 1;
          height: 48px;
          border: none;
          border-radius: 24px;
          font-size: 16px;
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

        .add-cart-btn:active,
        .buy-now-btn:active {
          transform: scale(0.98);
        }
      }
    }
  }

  // 消息弹窗样式
  .message-modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    animation: fadeIn 0.3s ease;

    .message-modal-content {
      background: white;
      width: 90%;
      max-width: 400px;
      max-height: 80vh;
      border-radius: 16px;
      display: flex;
      flex-direction: column;
      animation: scaleIn 0.3s ease;

      @keyframes scaleIn {
        from {
          transform: scale(0.9);
          opacity: 0;
        }
        to {
          transform: scale(1);
          opacity: 1;
        }
      }

      .message-modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16px;
        border-bottom: 1px solid #f0f0f0;

        .message-modal-title {
          font-size: 17px;
          font-weight: 600;
          color: #333;
        }

        .message-mark-all {
          font-size: 13px;
          color: #ff4400;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px 8px;
          border-radius: 4px;
          transition: background 0.2s ease;

          &:active {
            background: rgba(255, 68, 0, 0.1);
          }
        }

        .close-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: none;
          background: #f5f5f5;
          font-size: 20px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #666;
          
          &:active {
            background: #e0e0e0;
          }
        }
      }

      .message-modal-body {
        flex: 1;
        overflow-y: auto;
        max-height: 60vh;

        .message-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;

          .empty-icon {
            font-size: 48px;
            margin-bottom: 12px;
          }

          p {
            color: #999;
            font-size: 14px;
          }
        }

        .message-list {
          .message-item {
            display: flex;
            gap: 12px;
            padding: 16px;
            border-bottom: 1px solid #f5f5f5;
            cursor: pointer;
            transition: background 0.2s ease;

            &:last-child {
              border-bottom: none;
            }

            &:active {
              background: #f9f9f9;
            }

            &.unread {
              background: rgba(255, 245, 240);
            }

            .message-icon {
              width: 40px;
              height: 40px;
              border-radius: 12px;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 20px;
              flex-shrink: 0;

              &.order {
                background: #fff5f0;
              }

              &.promotion {
                background: #fff8e6;
              }

              &.system {
                background: #f0f5ff;
              }
            }

            .message-content {
              flex: 1;
              min-width: 0;

              .message-title {
                font-size: 15px;
                font-weight: 500;
                color: #333;
                margin-bottom: 4px;
              }

              .message-text {
                font-size: 13px;
                color: #666;
                line-height: 1.4;
                margin-bottom: 4px;
                overflow: hidden;
                text-overflow: ellipsis;
                display: -webkit-box;
                -webkit-line-clamp: 2;
                -webkit-box-orient: vertical;
              }

              .message-time {
                font-size: 12px;
                color: #999;
              }
            }

            .message-dot {
              width: 8px;
              height: 8px;
              border-radius: 50%;
              background: #ff4400;
              flex-shrink: 0;
              margin-top: 6px;
            }
          }
        }
      }
    }
  }
}

@keyframes badgePulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}

// 优惠券弹窗样式
.coupon-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease;

  .coupon-modal-content {
    background: white;
    width: 90%;
    max-width: 360px;
    border-radius: 16px;
    overflow: hidden;
    animation: scaleIn 0.3s ease;

    @keyframes scaleIn {
      from {
        transform: scale(0.9);
        opacity: 0;
      }
      to {
        transform: scale(1);
        opacity: 1;
      }
    }

    .coupon-header {
      background: linear-gradient(135deg, #ff4400 0%, #ff6b35 100%);
      padding: 24px 16px;
      text-align: center;

      .coupon-icon {
        font-size: 32px;
        display: block;
        margin-bottom: 8px;
      }

      .coupon-title {
        color: white;
        font-size: 20px;
        font-weight: 700;
        margin: 0;
      }
    }

    .coupon-list {
      padding: 16px;

      .coupon-item {
        display: flex;
        background: linear-gradient(135deg, #fff5f0 0%, #ffe8dc 100%);
        border-radius: 12px;
        margin-bottom: 12px;
        overflow: hidden;
        border: 2px dashed #ff4400;
        position: relative;

        &::before,
        &::after {
          content: '';
          position: absolute;
          top: 50%;
          width: 16px;
          height: 16px;
          background: #f5f5f5;
          border-radius: 50%;
          transform: translateY(-50%);
        }

        &::before {
          left: -8px;
        }

        &::after {
          right: -8px;
        }

        .coupon-left {
          flex: 0 0 100px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 16px 8px;
          border-right: 2px dashed #ff4400;

          .coupon-value {
            display: flex;
            align-items: baseline;
            color: #ff4400;

            .coupon-currency {
              font-size: 16px;
              font-weight: 600;
            }

            .coupon-amount {
              font-size: 36px;
              font-weight: 800;
              line-height: 1;
            }
          }

          .coupon-condition {
            font-size: 12px;
            color: #666;
            margin-top: 4px;
          }
        }

        .coupon-right {
          flex: 1;
          padding: 16px 12px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;

          .coupon-name {
            font-size: 16px;
            font-weight: 600;
            color: #333;
          }

          .coupon-time {
            font-size: 12px;
            color: #999;
            margin-top: 4px;
          }

          .coupon-btn {
            margin-top: 8px;
            padding: 6px 16px;
            background: linear-gradient(135deg, #ff4400 0%, #ff6b35 100%);
            color: white;
            border: none;
            border-radius: 20px;
            font-size: 13px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
            align-self: flex-start;

            &.claimed {
              background: #ccc;
              cursor: not-allowed;
            }

            &:active:not(.claimed) {
              transform: scale(0.95);
            }
          }
        }
      }
    }

    .coupon-close-btn {
      width: 100%;
      padding: 14px;
      background: #f5f5f5;
      border: none;
      font-size: 15px;
      color: #666;
      cursor: pointer;
      transition: background 0.2s ease;

      &:active {
        background: #e0e0e0;
      }
    }
  }
}
</style>
