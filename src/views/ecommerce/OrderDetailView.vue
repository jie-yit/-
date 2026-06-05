<template>
  <div class="order-detail-view">
    <Header title="订单详情" :showBack="true" />

    <div class="container" v-if="loading">
      <el-skeleton :rows="6" animated />
    </div>

    <div v-else-if="!order" class="empty-state">
      <el-empty description="订单不存在" :image-size="100">
        <router-link to="/orders">
          <el-button type="primary">返回订单列表</el-button>
        </router-link>
      </el-empty>
    </div>

    <div v-else class="order-detail-container">
      <div class="order-header">
        <el-tag :type="getStatusTagType(order.status)" size="large">
          {{ getStatusText(order.status) }}
        </el-tag>
      </div>

      <el-card class="info-card">
        <div class="card-title">订单信息</div>
        <div class="info-grid">
          <div class="info-item">
            <span class="info-label">订单编号</span>
            <span class="info-value">{{ order.id }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">下单时间</span>
            <span class="info-value">{{ formatDate(order.createdAt) }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">支付方式</span>
            <span class="info-value">{{ getPaymentMethodText(order.paymentMethod) }}</span>
          </div>
        </div>
      </el-card>

      <el-card class="address-card">
        <div class="card-title">收货地址</div>
        <div class="address-info">
          <div class="address-top">
            <span class="name">{{ order.address.name }}</span>
            <span class="phone">{{ order.address.phone }}</span>
          </div>
          <p>{{ order.address.province }}{{ order.address.city }}{{ order.address.district }}</p>
          <p>{{ order.address.detail }}</p>
        </div>
      </el-card>

      <el-card class="items-card">
        <div class="card-title">商品清单</div>
        <div class="order-items">
          <div 
            v-for="item in order.items" 
            :key="item.id"
            class="order-item"
          >
            <div class="item-image">
              <img :src="item.image" :alt="item.name" />
            </div>
            <div class="item-details">
              <h4 class="item-name">{{ item.name }}</h4>
              <p class="item-price">{{ formatPrice(item.price) }}</p>
              <p class="item-quantity">数量: {{ item.quantity }}</p>
            </div>
            <div class="item-total">{{ formatPrice(item.price * item.quantity) }}</div>
          </div>
        </div>
      </el-card>

      <el-card class="cost-card">
        <div class="card-title">费用明细</div>
        <div class="cost-breakdown">
          <div class="cost-item">
            <span>商品总额</span>
            <span>{{ formatPrice(order.subtotal) }}</span>
          </div>
          <div class="cost-item">
            <span>运费</span>
            <span>{{ formatPrice(order.shippingFee) }}</span>
          </div>
          <div class="cost-item discount">
            <span>优惠</span>
            <span>-{{ formatPrice(order.discount) }}</span>
          </div>
          <div class="cost-item total">
            <span>实付金额</span>
            <span>{{ formatPrice(order.total) }}</span>
          </div>
        </div>
      </el-card>

      <div v-if="order.status !== 'cancelled' && order.status !== 'completed'" class="order-actions">
        <el-button 
          v-if="order.status === 'pending'" 
          type="primary" 
          @click="payOrder"
        >
          立即付款
        </el-button>
        <el-button 
          v-if="order.status === 'shipped'" 
          type="primary" 
          @click="confirmReceipt"
        >
          确认收货
        </el-button>
        <el-button 
          type="default" 
          @click="cancelOrder"
        >
          取消订单
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Header from '@/components/Header.vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const route = useRoute()
const router = useRouter()

const loading = ref(true)
const order = ref(null)

onMounted(() => {
  loadOrder()
})

const loadOrder = () => {
  const orderId = route.params.id
  
  setTimeout(() => {
    const savedOrders = localStorage.getItem('user_orders')
    if (savedOrders) {
      const orders = JSON.parse(savedOrders)
      order.value = orders.find(o => o.id === orderId) || null
    }
    loading.value = false
  }, 300)
}

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const formatPrice = (price) => {
  return `¥${price.toFixed(2)}`
}

const getStatusText = (status) => {
  const statusMap = {
    pending: '待付款',
    paid: '已付款',
    shipped: '已发货',
    delivered: '已收货',
    completed: '已完成',
    cancelled: '已取消'
  }
  return statusMap[status] || status
}

const getStatusTagType = (status) => {
  const typeMap = {
    pending: 'warning',
    paid: 'primary',
    shipped: 'info',
    delivered: 'primary',
    completed: 'success',
    cancelled: 'danger'
  }
  return typeMap[status] || 'default'
}

const getPaymentMethodText = (method) => {
  const methodMap = {
    alipay: '支付宝',
    wechat: '微信支付',
    unionpay: '银联支付'
  }
  return methodMap[method] || method
}

const payOrder = () => {
  ElMessage.info(`正在处理订单 ${order.value.id} 的支付...`)
}

const confirmReceipt = () => {
  ElMessageBox.confirm(
    '确认收货后订单将完成，是否继续？',
    '提示',
    {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    const savedOrders = JSON.parse(localStorage.getItem('user_orders') || '[]')
    const updatedOrders = savedOrders.map(o => 
      o.id === order.value.id ? { ...o, status: 'completed' } : o
    )
    localStorage.setItem('user_orders', JSON.stringify(updatedOrders))
    order.value.status = 'completed'
    ElMessage.success('订单已确认收货！')
  }).catch(() => {
    ElMessage.info('已取消操作')
  })
}

const cancelOrder = () => {
  ElMessageBox.confirm(
    '取消订单后无法恢复，是否继续？',
    '提示',
    {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    const savedOrders = JSON.parse(localStorage.getItem('user_orders') || '[]')
    const updatedOrders = savedOrders.map(o => 
      o.id === order.value.id ? { ...o, status: 'cancelled' } : o
    )
    localStorage.setItem('user_orders', JSON.stringify(updatedOrders))
    order.value.status = 'cancelled'
    ElMessage.success('订单已取消！')
  }).catch(() => {
    ElMessage.info('已取消操作')
  })
}
</script>

<style lang="scss" scoped>
.order-detail-view {
  min-height: 100vh;
  background: #f5f7fa;
  padding-bottom: 30px;

  .container {
    padding: 16px;
  }

  .order-detail-container {
    .order-header {
      display: flex;
      justify-content: center;
      padding: 20px;
    }

    .info-card,
    .address-card,
    .items-card,
    .cost-card {
      margin-bottom: 12px;
      border-radius: 12px;
      border: none;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);

      :deep(.el-card__body) {
        padding: 16px;
      }
    }

    .card-title {
      font-size: 16px;
      font-weight: 600;
      color: #1f2937;
      margin-bottom: 16px;
      padding-bottom: 12px;
      border-bottom: 1px solid #f3f4f6;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;

      .info-item {
        display: flex;
        flex-direction: column;
        gap: 4px;

        .info-label {
          font-size: 13px;
          color: #6b7280;
        }

        .info-value {
          font-size: 15px;
          font-weight: 500;
          color: #1f2937;
        }
      }
    }

    .address-info {
      .address-top {
        display: flex;
        gap: 12px;
        margin-bottom: 8px;

        .name {
          font-size: 16px;
          font-weight: 600;
          color: #1f2937;
        }

        .phone {
          font-size: 15px;
          color: #6b7280;
        }
      }

      p {
        margin: 4px 0;
        font-size: 14px;
        color: #4b5563;
        line-height: 1.5;
      }
    }

    .order-items {
      .order-item {
        display: flex;
        align-items: center;
        padding: 12px 0;
        border-bottom: 1px solid #f3f4f6;

        &:last-child {
          border-bottom: none;
        }

        .item-image {
          width: 70px;
          height: 70px;
          margin-right: 12px;
          flex-shrink: 0;

          img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: 8px;
          }
        }

        .item-details {
          flex: 1;

          .item-name {
            font-size: 15px;
            font-weight: 500;
            color: #1f2937;
            margin: 0 0 6px 0;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            line-height: 1.4;
          }

          .item-price {
            font-size: 14px;
            color: #ef4444;
            font-weight: 600;
            margin: 0 0 4px 0;
          }

          .item-quantity {
            font-size: 13px;
            color: #6b7280;
            margin: 0;
          }
        }

        .item-total {
          font-size: 15px;
          font-weight: 600;
          color: #1f2937;
          min-width: 70px;
          text-align: right;
        }
      }
    }

    .cost-breakdown {
      .cost-item {
        display: flex;
        justify-content: space-between;
        padding: 10px 0;
        font-size: 14px;
        color: #4b5563;

        &.discount {
          color: #22c55e;
        }

        &.total {
          font-weight: 700;
          font-size: 16px;
          color: #ef4444;
          padding-top: 12px;
          margin-top: 8px;
          border-top: 1px solid #f3f4f6;
        }
      }
    }

    .order-actions {
      display: flex;
      gap: 12px;
      padding: 20px 16px;
      justify-content: center;

      :deep(.el-button) {
        padding: 12px 32px;
        border-radius: 24px;
        font-size: 15px;
        font-weight: 600;
      }
    }
  }

  .empty-state {
    padding: 60px 20px;
    text-align: center;
  }
}
</style>