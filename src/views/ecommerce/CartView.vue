<template>
  <div class="cart-view">
    <Header title="购物车" />

    <div v-if="cartItems.length === 0" class="empty-cart">
      <el-empty description="购物车是空的">
        <template #image>
          <div class="empty-icon">🛒</div>
        </template>
        <el-button type="primary" @click="goToProducts">去购物</el-button>
      </el-empty>
    </div>

    <div v-else class="cart-content">
      <div class="cart-list">
        <el-card 
          v-for="item in cartItems" 
          :key="item.id"
          class="cart-item"
        >
          <div class="cart-item-body">
            <img :src="item.image" :alt="item.name" class="item-image" />
            <div class="item-info">
              <h3 class="item-name">{{ item.name }}</h3>
              <p class="item-desc">{{ item.desc }}</p>
              <div class="item-bottom">
                <span class="item-price">{{ formatPrice(item.price) }}</span>
                <div class="quantity-control">
                  <el-button 
                    size="small" 
                    icon="Minus" 
                    circle 
                    @click="decreaseQuantity(item.id)"
                  />
                  <span class="qty-value">{{ item.quantity }}</span>
                  <el-button 
                    size="small" 
                    icon="Plus" 
                    circle 
                    @click="increaseQuantity(item.id)"
                  />
                </div>
              </div>
            </div>
            <el-button 
              type="danger" 
              icon="Delete" 
              size="small" 
              circle 
              class="remove-btn"
              @click="removeItem(item.id)"
            />
          </div>
        </el-card>
      </div>

      <div class="cart-summary">
        <el-card class="summary-card">
          <div class="summary-row">
            <span class="summary-label">商品数量</span>
            <span class="summary-value">{{ totalCount }} 件</span>
          </div>
          <div class="summary-row total-row">
            <span class="summary-label">合计</span>
            <span class="summary-total">{{ formatPrice(totalPrice) }}</span>
          </div>
        </el-card>
      </div>

      <div class="bottom-bar">
        <div class="total-info">
          <span class="total-label">合计:</span>
          <span class="total-price">{{ formatPrice(totalPrice) }}</span>
        </div>
        <el-button type="primary" size="large" class="checkout-btn" @click="goToCheckout">
          去结算
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { formatPrice as fp } from '@/utils/helpers'
import Header from '@/components/Header.vue'
import { Minus, Plus, Delete } from '@element-plus/icons-vue'

const router = useRouter()
const cartStore = useCartStore()

const cartItems = computed(() => cartStore.items)
const totalCount = computed(() => cartStore.totalCount)
const totalPrice = computed(() => cartStore.totalPrice)

const formatPrice = (price) => fp(price)

const increaseQuantity = (productId) => {
  const item = cartItems.value.find(i => i.id === productId)
  if (item) {
    cartStore.updateQuantity(productId, item.quantity + 1)
  }
}

const decreaseQuantity = (productId) => {
  const item = cartItems.value.find(i => i.id === productId)
  if (item && item.quantity > 1) {
    cartStore.updateQuantity(productId, item.quantity - 1)
  }
}

const removeItem = (productId) => {
  ElMessageBox.confirm(
    '确定要删除该商品吗？',
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    cartStore.removeItem(productId)
    ElMessage.success('已从购物车移除')
  }).catch(() => {
    ElMessage.info('已取消操作')
  })
}

const goToProducts = () => {
  router.push({ name: 'Products' })
}

const goToCheckout = () => {
  router.push({ name: 'Checkout' })
}
</script>

<style lang="scss">
.cart-view {
  min-height: 100vh;
  background: #f5f7fa;
  padding-bottom: 120px;

  .empty-cart {
    padding: 60px 20px;
    text-align: center;

    .empty-icon {
      font-size: 80px;
      margin-bottom: 16px;
    }
  }

  .cart-content {
    .cart-list {
      padding: 16px;

      .cart-item {
        margin-bottom: 12px;
        border-radius: 12px;
        border: none;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

        :deep(.el-card__body) {
          padding: 0;
        }

        .cart-item-body {
          display: flex;
          gap: 12px;
          padding: 16px;
          position: relative;

          .item-image {
            width: 100px;
            height: 100px;
            border-radius: 8px;
            object-fit: cover;
            flex-shrink: 0;
          }

          .item-info {
            flex: 1;
            display: flex;
            flex-direction: column;
            min-width: 0;

            .item-name {
              font-size: 15px;
              font-weight: 600;
              color: #1f2937;
              margin-bottom: 4px;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }

            .item-desc {
              font-size: 12px;
              color: #6b7280;
              flex: 1;
              overflow: hidden;
              text-overflow: ellipsis;
              display: -webkit-box;
              -webkit-line-clamp: 2;
              -webkit-box-orient: vertical;
            }

            .item-bottom {
              display: flex;
              justify-content: space-between;
              align-items: center;

              .item-price {
                font-size: 18px;
                font-weight: 700;
                color: #f56c6c;
              }

              .quantity-control {
                display: flex;
                align-items: center;
                gap: 8px;
                background: #f3f4f6;
                border-radius: 8px;
                padding: 4px;

                .qty-value {
                  min-width: 32px;
                  text-align: center;
                  font-size: 14px;
                  font-weight: 500;
                  color: #374151;
                }
              }
            }
          }

          .remove-btn {
            position: absolute;
            top: 12px;
            right: 12px;
          }
        }
      }
    }

    .cart-summary {
      padding: 0 16px;

      .summary-card {
        border-radius: 12px;
        border: none;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

        :deep(.el-card__body) {
          padding: 16px;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          padding: 8px 0;

          &.total-row {
            padding-top: 12px;
            border-top: 1px solid #f3f4f6;
          }

          .summary-label {
            font-size: 14px;
            color: #6b7280;
          }

          .summary-value {
            font-size: 14px;
            color: #374151;
          }

          .summary-total {
            font-size: 18px;
            font-weight: 700;
            color: #f56c6c;
          }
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
      justify-content: space-between;
      padding: 12px 16px;
      padding-bottom: calc(12px + env(safe-area-inset-bottom));
      background: white;
      box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);

      .total-info {
        display: flex;
        align-items: baseline;
        gap: 4px;

        .total-label {
          font-size: 14px;
          color: #6b7280;
        }

        .total-price {
          font-size: 24px;
          font-weight: 700;
          color: #f56c6c;
        }
      }

      .checkout-btn {
        height: 48px;
        padding: 0 32px;
        font-size: 16px;
        font-weight: 600;
        border-radius: 24px;
        background: linear-gradient(135deg, #ff4400 0%, #ff6b35 100%);
        border: none;
      }
    }
  }
}
</style>