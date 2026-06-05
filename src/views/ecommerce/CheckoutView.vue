<template>
  <div class="checkout-view">
    <Header title="确认订单" />

    <div class="checkout-content">
      <el-card class="address-card" @click="goToAddresses">
        <div class="address-content">
          <div class="address-icon">
            <el-icon><User /></el-icon>
          </div>
          <div class="address-info" v-if="selectedAddress">
            <div class="address-header">
              <span class="address-name">{{ selectedAddress.name }}</span>
              <span class="address-phone">{{ selectedAddress.phone }}</span>
            </div>
            <p class="address-detail">{{ selectedAddress.province }} {{ selectedAddress.city }} {{ selectedAddress.district }} {{ selectedAddress.detail }}</p>
          </div>
          <div v-else class="address-placeholder">
            <span>请选择收货地址</span>
          </div>
        </div>
        <el-icon class="arrow-icon"><Key /></el-icon>
      </el-card>

      <el-card class="products-card">
        <div class="section-header">
          <span class="section-title">商品清单</span>
          <span class="item-count">共 {{ totalCount }} 件</span>
        </div>
        <div class="product-list">
          <div 
            v-for="item in cartItems" 
            :key="item.id"
            class="product-item"
          >
            <img :src="item.image" :alt="item.name" class="product-image" />
            <div class="product-info">
              <h4 class="product-name">{{ item.name }}</h4>
              <div class="product-bottom">
                <span class="product-price">{{ formatPrice(item.price) }}</span>
                <span class="product-quantity">×{{ item.quantity }}</span>
              </div>
            </div>
          </div>
        </div>
      </el-card>

      <el-card class="order-info-card">
        <div class="info-row">
          <span class="info-label">商品数量</span>
          <span class="info-value">{{ totalCount }} 件</span>
        </div>
        <div class="info-row">
          <span class="info-label">运费</span>
          <span class="info-value">免运费</span>
        </div>
        <div class="info-row total">
          <span class="info-label">实付金额</span>
          <span class="info-value">{{ formatPrice(totalPrice) }}</span>
        </div>
      </el-card>

      <el-card class="payment-card">
        <div class="section-header">
          <span class="section-title">支付方式</span>
        </div>
        <div class="payment-options">
          <label 
            v-for="option in paymentOptions" 
            :key="option.id"
            class="payment-option"
          >
            <el-radio 
              v-model="selectedPayment" 
              :label="option.id"
              :disabled="isSubmitting"
            >
              <div class="payment-content">
                <span class="payment-icon">{{ option.icon }}</span>
                <span class="payment-name">{{ option.name }}</span>
              </div>
            </el-radio>
          </label>
        </div>
      </el-card>
    </div>

    <div class="bottom-bar">
      <div class="total-info">
        <span class="total-label">实付:</span>
        <span class="total-price">{{ formatPrice(totalPrice) }}</span>
      </div>
      <el-button 
        type="primary" 
        class="submit-btn" 
        @click="submitOrder"
        :loading="isSubmitting"
        :disabled="isSubmitting"
      >
        提交订单
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useAddressesStore } from '@/stores/addresses'
import { useOrdersStore } from '@/stores/orders'
import { useUserStore } from '@/stores/user'
import { formatPrice as fp } from '@/utils/helpers'
import Header from '@/components/Header.vue'
import { User, Key } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const router = useRouter()
const cartStore = useCartStore()
const addressesStore = useAddressesStore()
const ordersStore = useOrdersStore()
const userStore = useUserStore()

const isSubmitting = ref(false)
const selectedPayment = ref('wechat')

const paymentOptions = [
  { id: 'wechat', name: '微信支付', icon: '💬' },
  { id: 'alipay', name: '支付宝', icon: '🔷' },
  { id: 'card', name: '银行卡', icon: '💳' }
]

const cartItems = computed(() => cartStore.items)
const totalCount = computed(() => cartStore.totalCount)
const totalPrice = computed(() => cartStore.totalPrice)

const selectedAddress = computed(() => {
  return addressesStore.getDefaultAddress() || addressesStore.addresses.find(a => a.userId === userStore.userId)
})

onMounted(() => {
  addressesStore.loadAddresses()
})

const formatPrice = (price) => fp(price)

const goToAddresses = () => {
  router.push({ name: 'Addresses' })
}

const selectPayment = (id) => {
  selectedPayment.value = id
}

const submitOrder = async () => {
  if (!selectedAddress.value) {
    ElMessage.error('请先选择收货地址')
    return
  }

  if (!cartItems.value || cartItems.value.length === 0) {
    ElMessage.error('购物车为空')
    return
  }

  isSubmitting.value = true

  try {
    const orderData = {
      id: Date.now(),
      userId: userStore.userId,
      items: [...cartItems.value],
      totalPrice: totalPrice.value,
      address: { ...selectedAddress.value },
      payment: selectedPayment.value,
      status: 'pending',
      createTime: new Date().toISOString()
    }

    ordersStore.createOrder(orderData)
    cartStore.clearCart()

    ElMessage.success('订单提交成功！')

    setTimeout(() => {
      router.push({ name: 'Orders' })
    }, 1500)
  } catch (error) {
    ElMessage.error('提交失败，请重试')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style lang="scss">
@import "@/styles/mixins.scss";
.checkout-view {
  min-height: 100vh;
  background: $bg-color;
  padding-bottom: 120px;

  .checkout-content {
    padding: $spacing-lg;
  }

  .address-card {
    display: flex;
    align-items: center;
    gap: $spacing-md;
    margin-bottom: $spacing-md;
    cursor: pointer;
    border-radius: $radius-lg;
    border: none;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);

    :deep(.el-card__body) {
      padding: 0;
    }

    .address-content {
      flex: 1;
      display: flex;
      align-items: center;
      gap: $spacing-md;
      padding: $spacing-lg;
      padding-right: 0;

      .address-icon {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: rgba($primary-color, 0.1);
        display: flex;
        align-items: center;
        justify-content: center;

        :deep(.el-icon) {
          color: $primary-color;
          font-size: 20px;
        }
      }

      .address-info {
        flex: 1;

        .address-header {
          display: flex;
          gap: $spacing-md;
          margin-bottom: $spacing-xs;

          .address-name {
            font-size: $font-size-base;
            font-weight: 600;
            color: $text-primary;
          }

          .address-phone {
            font-size: $font-size-sm;
            color: $text-secondary;
          }
        }

        .address-detail {
          font-size: $font-size-sm;
          color: $text-secondary;
          line-height: 1.4;
          margin: 0;
        }
      }

      .address-placeholder {
        flex: 1;
        font-size: $font-size-sm;
        color: $text-placeholder;
      }
    }

    .arrow-icon {
      padding-right: $spacing-lg;
      color: $text-placeholder;
    }
  }

  .products-card {
    margin-bottom: $spacing-md;
    border-radius: $radius-lg;
    border: none;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);

    :deep(.el-card__body) {
      padding: $spacing-lg;
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: $spacing-md;

      .section-title {
        font-size: $font-size-base;
        font-weight: 600;
        color: $text-primary;
      }

      .item-count {
        font-size: $font-size-sm;
        color: $text-secondary;
      }
    }

    .product-list {
      .product-item {
        display: flex;
        gap: $spacing-md;
        padding: $spacing-sm 0;

        &:not(:last-child) {
          border-bottom: 1px solid $border-light;
        }

        .product-image {
          width: 60px;
          height: 60px;
          border-radius: $radius-md;
          object-fit: cover;
        }

        .product-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;

          .product-name {
            font-size: $font-size-sm;
            color: $text-primary;
            @include text-ellipsis(1);
            margin: 0;
          }

          .product-bottom {
            display: flex;
            justify-content: space-between;
            align-items: center;

            .product-price {
              font-size: $font-size-sm;
              font-weight: 600;
              color: $error-color;
            }

            .product-quantity {
              font-size: $font-size-sm;
              color: $text-secondary;
            }
          }
        }
      }
    }
  }

  .order-info-card {
    margin-bottom: $spacing-md;
    border-radius: $radius-lg;
    border: none;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);

    :deep(.el-card__body) {
      padding: $spacing-lg;
    }

    .info-row {
      display: flex;
      justify-content: space-between;
      padding: $spacing-sm 0;

      &.total {
        padding-top: $spacing-md;
        border-top: 1px solid $border-light;

        .info-label {
          font-size: $font-size-base;
          font-weight: 600;
        }

        .info-value {
          font-size: 20px;
          font-weight: 700;
          color: $error-color;
        }
      }

      .info-label {
        font-size: $font-size-sm;
        color: $text-secondary;
      }

      .info-value {
        font-size: $font-size-sm;
        color: $text-primary;
      }
    }
  }

  .payment-card {
    border-radius: $radius-lg;
    border: none;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);

    :deep(.el-card__body) {
      padding: $spacing-lg;
    }

    .section-header {
      margin-bottom: $spacing-md;

      .section-title {
        font-size: $font-size-base;
        font-weight: 600;
        color: $text-primary;
      }
    }

    .payment-options {
      .payment-option {
        display: block;
        padding: $spacing-md;
        border-radius: $radius-md;
        margin-bottom: $spacing-sm;
        cursor: pointer;
        transition: all 0.2s ease;

        &:last-child {
          margin-bottom: 0;
        }

        :deep(.el-radio) {
          display: flex;
          align-items: center;
          width: 100%;
        }

        :deep(.el-radio__input.is-checked ~ .el-radio__label) {
          background: rgba($primary-color, 0.05);
        }

        .payment-content {
          flex: 1;
          display: flex;
          align-items: center;
          gap: $spacing-md;

          .payment-icon {
            font-size: 24px;
          }

          .payment-name {
            flex: 1;
            font-size: $font-size-base;
            color: $text-primary;
          }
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
    padding: $spacing-md $spacing-lg;
    padding-bottom: calc(#{$spacing-md} + env(safe-area-inset-bottom));
    background: $bg-white;
    box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);

    .total-info {
      display: flex;
      align-items: baseline;
      gap: $spacing-xs;

      .total-label {
        font-size: $font-size-sm;
        color: $text-secondary;
      }

      .total-price {
        font-size: 24px;
        font-weight: 700;
        color: $error-color;
      }
    }

    .submit-btn {
      background: linear-gradient(135deg, #ff4400 0%, #ff6b35 100%);
      border: none;
      border-radius: 24px;
      padding: 12px 32px;
      font-size: 16px;
      font-weight: 600;

      :deep(.el-button__loading-text) {
        color: white;
      }
    }
  }
}
</style>