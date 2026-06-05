<template>
  <div class="order-list-view">
    <Header title="我的订单" />

    <el-tabs v-model="activeTab" class="order-tabs">
      <el-tab-pane label="全部" name="all">
        <div v-if="getOrdersByStatus('all').length === 0" class="empty-state">
          <el-empty description="暂无订单" />
        </div>
        <div v-else class="order-list">
          <el-card 
            v-for="order in getOrdersByStatus('all')" 
            :key="order.id"
            class="order-card"
            @click="showOrderDetail(order)"
          >
            <div class="order-card-body">
              <div class="order-header">
                <span class="order-no">订单号: {{ order.orderNo }}</span>
                <el-tag :type="getStatusType(order.status)">{{ getStatusText(order.status) }}</el-tag>
              </div>
              <div class="order-items">
                <div v-for="(item, index) in order.items.slice(0, 3)" :key="index" class="order-item">
                  <img :src="item.image" :alt="item.name" class="item-image" />
                </div>
                <div v-if="order.items.length > 3" class="item-more">+{{ order.items.length - 3 }}</div>
              </div>
              <div class="order-footer">
                <span class="order-total">共{{ getOrderItemCount(order) }}件商品 合计: {{ formatPrice(order.totalPrice) }}</span>
                <el-button v-if="order.status === 'pending'" type="primary" size="small" @click.stop="handlePay(order.id)">
                  去支付
                </el-button>
                <el-button v-else-if="order.status === 'paid'" type="warning" size="small" @click.stop="handleCancel(order.id)">
                  取消订单
                </el-button>
                <el-button v-else-if="order.status === 'completed'" type="text" size="small" @click.stop="showOrderDetail(order)">
                  查看详情
                </el-button>
              </div>
            </div>
          </el-card>
        </div>
      </el-tab-pane>
      <el-tab-pane label="待支付" name="pending">
        <div v-if="getOrdersByStatus('pending').length === 0" class="empty-state">
          <el-empty description="暂无待支付订单" />
        </div>
        <div v-else class="order-list">
          <el-card 
            v-for="order in getOrdersByStatus('pending')" 
            :key="order.id"
            class="order-card"
            @click="showOrderDetail(order)"
          >
            <div class="order-card-body">
              <div class="order-header">
                <span class="order-no">订单号: {{ order.orderNo }}</span>
                <el-tag type="warning">{{ getStatusText(order.status) }}</el-tag>
              </div>
              <div class="order-items">
                <div v-for="(item, index) in order.items.slice(0, 3)" :key="index" class="order-item">
                  <img :src="item.image" :alt="item.name" class="item-image" />
                </div>
                <div v-if="order.items.length > 3" class="item-more">+{{ order.items.length - 3 }}</div>
              </div>
              <div class="order-footer">
                <span class="order-total">共{{ getOrderItemCount(order) }}件商品 合计: {{ formatPrice(order.totalPrice) }}</span>
                <el-button type="primary" size="small" @click.stop="handlePay(order.id)">去支付</el-button>
              </div>
            </div>
          </el-card>
        </div>
      </el-tab-pane>
      <el-tab-pane label="待发货" name="paid">
        <div v-if="getOrdersByStatus('paid').length === 0" class="empty-state">
          <el-empty description="暂无待发货订单" />
        </div>
        <div v-else class="order-list">
          <el-card 
            v-for="order in getOrdersByStatus('paid')" 
            :key="order.id"
            class="order-card"
            @click="showOrderDetail(order)"
          >
            <div class="order-card-body">
              <div class="order-header">
                <span class="order-no">订单号: {{ order.orderNo }}</span>
                <el-tag type="primary">{{ getStatusText(order.status) }}</el-tag>
              </div>
              <div class="order-items">
                <div v-for="(item, index) in order.items.slice(0, 3)" :key="index" class="order-item">
                  <img :src="item.image" :alt="item.name" class="item-image" />
                </div>
                <div v-if="order.items.length > 3" class="item-more">+{{ order.items.length - 3 }}</div>
              </div>
              <div class="order-footer">
                <span class="order-total">共{{ getOrderItemCount(order) }}件商品 合计: {{ formatPrice(order.totalPrice) }}</span>
                <el-button type="warning" size="small" @click.stop="handleCancel(order.id)">取消订单</el-button>
              </div>
            </div>
          </el-card>
        </div>
      </el-tab-pane>
      <el-tab-pane label="已完成" name="completed">
        <div v-if="getOrdersByStatus('completed').length === 0" class="empty-state">
          <el-empty description="暂无已完成订单" />
        </div>
        <div v-else class="order-list">
          <el-card 
            v-for="order in getOrdersByStatus('completed')" 
            :key="order.id"
            class="order-card"
            @click="showOrderDetail(order)"
          >
            <div class="order-card-body">
              <div class="order-header">
                <span class="order-no">订单号: {{ order.orderNo }}</span>
                <el-tag type="success">{{ getStatusText(order.status) }}</el-tag>
              </div>
              <div class="order-items">
                <div v-for="(item, index) in order.items.slice(0, 3)" :key="index" class="order-item">
                  <img :src="item.image" :alt="item.name" class="item-image" />
                </div>
                <div v-if="order.items.length > 3" class="item-more">+{{ order.items.length - 3 }}</div>
              </div>
              <div class="order-footer">
                <span class="order-total">共{{ getOrderItemCount(order) }}件商品 合计: {{ formatPrice(order.totalPrice) }}</span>
                <el-button type="text" size="small" @click.stop="showOrderDetail(order)">查看详情</el-button>
              </div>
            </div>
          </el-card>
        </div>
      </el-tab-pane>
    </el-tabs>

    <BottomNav />

    <el-dialog 
      v-if="selectedOrder" 
      title="订单详情" 
      :visible.sync="showDialog"
      width="90%"
      max-width="600px"
      class="order-detail-dialog"
    >
      <div class="dialog-body">
        <el-tag :type="getStatusType(selectedOrder.status)" size="large" class="status-tag">
          {{ getStatusText(selectedOrder.status) }}
        </el-tag>

        <div class="detail-section">
          <div class="section-title">收货信息</div>
          <div class="address-info">
            <div class="address-top">
              <span class="receiver">{{ selectedOrder.address?.name || '张三' }}</span>
              <span class="phone">{{ selectedOrder.address?.phone || '13800138000' }}</span>
            </div>
            <div class="address-detail">
              {{ selectedOrder.address?.province || '广东省' }}{{ selectedOrder.address?.city || '深圳市' }}{{ selectedOrder.address?.district || '南山区' }}{{ selectedOrder.address?.detail || '科技园路xxx号' }}
            </div>
          </div>
        </div>

        <div class="detail-section">
          <div class="section-title">商品信息</div>
          <div class="detail-items">
            <div v-for="(item, index) in selectedOrder.items" :key="index" class="detail-item">
              <img :src="item.image" :alt="item.name" class="detail-item-image" />
              <div class="detail-item-info">
                <div class="detail-item-name">{{ item.name }}</div>
                <div class="detail-item-meta">
                  <span class="detail-item-price">{{ formatPrice(item.price) }}</span>
                  <span class="detail-item-quantity">x{{ item.quantity }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="detail-section">
          <div class="section-title">订单信息</div>
          <div class="order-info-list">
            <div class="info-item">
              <span class="info-label">订单编号</span>
              <span class="info-value">{{ selectedOrder.orderNo }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">下单时间</span>
              <span class="info-value">{{ selectedOrder.createTime || formatDate(new Date()) }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">支付方式</span>
              <span class="info-value">{{ selectedOrder.payment || '微信支付' }}</span>
            </div>
          </div>
        </div>

        <div class="detail-section">
          <div class="section-title">费用明细</div>
          <div class="price-detail">
            <div class="price-row">
              <span class="price-label">商品金额</span>
              <span class="price-value">{{ formatPrice(selectedOrder.totalPrice) }}</span>
            </div>
            <div class="price-row">
              <span class="price-label">运费</span>
              <span class="price-value">¥0.00</span>
            </div>
            <div class="price-row total">
              <span class="price-label">实付金额</span>
              <span class="price-value total">{{ formatPrice(selectedOrder.totalPrice) }}</span>
            </div>
          </div>
        </div>
      </div>
      <template #footer>
        <el-button v-if="selectedOrder.status === 'pending'" type="primary" @click="handlePay(selectedOrder.id)">
          去支付
        </el-button>
        <el-button v-else-if="selectedOrder.status === 'paid'" type="warning" @click="handleCancel(selectedOrder.id)">
          取消订单
        </el-button>
        <el-button v-else-if="selectedOrder.status === 'completed'" type="primary" @click="goToHome">
          再买一次
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useOrdersStore } from '@/stores/orders'
import { useUserStore } from '@/stores/user'
import { formatPrice as fp, getStatusText as gst } from '@/utils/helpers'
import Header from '@/components/Header.vue'
import BottomNav from '@/components/BottomNav.vue'

const router = useRouter()
const ordersStore = useOrdersStore()
const userStore = useUserStore()

const activeTab = ref('all')
const selectedOrder = ref(null)
const showDialog = ref(false)

const userOrders = computed(() => {
  return ordersStore.orders.filter(o => o.userId === userStore.userId)
})

const getOrdersByStatus = (status) => {
  if (status === 'all') return userOrders.value
  return userOrders.value.filter(o => o.status === status)
}

const formatPrice = (price) => fp(price)
const getStatusText = (status) => gst(status)

const getStatusType = (status) => {
  const typeMap = {
    pending: 'warning',
    paid: 'primary',
    completed: 'success',
    cancelled: 'info'
  }
  return typeMap[status] || 'info'
}

const formatDate = (date) => {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  const h = String(date.getHours()).padStart(2, '0')
  const min = String(date.getMinutes()).padStart(2, '0')
  return `${y}-${m}-${d} ${h}:${min}`
}

const getOrderItemCount = (order) => {
  return order.items.reduce((sum, item) => sum + item.quantity, 0)
}

const showOrderDetail = (order) => {
  selectedOrder.value = order
  showDialog.value = true
}

const goToHome = () => {
  showDialog.value = false
  router.push({ name: 'Home' })
}

const handlePay = (orderId) => {
  ordersStore.updateOrderStatus(orderId, 'paid')
  showDialog.value = false
  ElMessage.success('支付成功！')
}

const handleCancel = (orderId) => {
  ElMessageBox.confirm(
    '确定要取消订单吗？',
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    ordersStore.updateOrderStatus(orderId, 'cancelled')
    showDialog.value = false
    ElMessage.warning('订单已取消')
  }).catch(() => {
    ElMessage.info('已取消操作')
  })
}
</script>

<style lang="scss">
.order-list-view {
  min-height: 100vh;
  background: #f5f7fa;
  padding-bottom: 100px;

  .order-tabs {
    :deep(.el-tabs__header) {
      background: white;
      padding: 8px 16px;
      border-bottom: 1px solid #f3f4f6;
    }

    :deep(.el-tabs__item) {
      padding: 8px 16px;
    }

    :deep(.el-tabs__item.is-active) {
      color: #ff6b35;
    }

    :deep(.el-tabs__active-bar) {
      background-color: #ff6b35;
    }
  }

  .empty-state {
    padding: 40px 20px;
    text-align: center;
  }

  .order-list {
    padding: 16px;

    .order-card {
      margin-bottom: 12px;
      border-radius: 12px;
      border: none;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
      cursor: pointer;

      :deep(.el-card__body) {
        padding: 0;
      }

      .order-card-body {
        padding: 16px;

        .order-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
          padding-bottom: 12px;
          border-bottom: 1px solid #f3f4f6;

          .order-no {
            font-size: 12px;
            color: #9ca3af;
          }
        }

        .order-items {
          display: flex;
          gap: 8px;
          margin-bottom: 12px;

          .order-item {
            width: 60px;
            height: 60px;
            border-radius: 8px;
            overflow: hidden;

            .item-image {
              width: 100%;
              height: 100%;
              object-fit: cover;
            }
          }

          .item-more {
            width: 60px;
            height: 60px;
            border-radius: 8px;
            background: #f3f4f6;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
            color: #6b7280;
          }
        }

        .order-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;

          .order-total {
            font-size: 13px;
            color: #6b7280;
          }
        }
      }
    }
  }

  .dialog-body {
    padding: 16px 0;

    .status-tag {
      display: block;
      text-align: center;
      margin-bottom: 16px;
      font-size: 16px;
      font-weight: 600;
    }

    .detail-section {
      margin-bottom: 20px;

      &:last-child {
        margin-bottom: 0;
      }

      .section-title {
        font-size: 15px;
        font-weight: 600;
        color: #1f2937;
        margin-bottom: 12px;
      }

      .address-info {
        background: #f9fafb;
        border-radius: 12px;
        padding: 16px;

        .address-top {
          display: flex;
          gap: 12px;
          margin-bottom: 8px;

          .receiver {
            font-size: 15px;
            font-weight: 600;
            color: #1f2937;
          }

          .phone {
            font-size: 14px;
            color: #6b7280;
          }
        }

        .address-detail {
          font-size: 13px;
          color: #6b7280;
          line-height: 1.6;
        }
      }

      .detail-items {
        display: flex;
        flex-direction: column;
        gap: 12px;

        .detail-item {
          display: flex;
          gap: 12px;
          padding: 12px;
          background: #f9fafb;
          border-radius: 8px;

          .detail-item-image {
            width: 70px;
            height: 70px;
            border-radius: 8px;
            object-fit: cover;
            flex-shrink: 0;
          }

          .detail-item-info {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: space-between;

            .detail-item-name {
              font-size: 14px;
              color: #374151;
              line-height: 1.4;
              overflow: hidden;
              text-overflow: ellipsis;
              display: -webkit-box;
              -webkit-line-clamp: 2;
              -webkit-box-orient: vertical;
            }

            .detail-item-meta {
              display: flex;
              justify-content: space-between;
              align-items: center;

              .detail-item-price {
                font-size: 15px;
                font-weight: 600;
                color: #f56c6c;
              }

              .detail-item-quantity {
                font-size: 14px;
                color: #9ca3af;
              }
            }
          }
        }
      }

      .order-info-list {
        display: flex;
        flex-direction: column;
        gap: 12px;

        .info-item {
          display: flex;
          justify-content: space-between;
          align-items: center;

          .info-label {
            font-size: 14px;
            color: #9ca3af;
          }

          .info-value {
            font-size: 14px;
            color: #374151;
          }
        }
      }

      .price-detail {
        display: flex;
        flex-direction: column;
        gap: 10px;

        .price-row {
          display: flex;
          justify-content: space-between;
          align-items: center;

          &.total {
            padding-top: 10px;
            border-top: 1px dashed #e5e7eb;

            .price-label {
              font-size: 15px;
              font-weight: 600;
              color: #374151;
            }

            .price-value {
              font-size: 18px;
              font-weight: 700;
            }
          }

          .price-label {
            font-size: 14px;
            color: #6b7280;
          }

          .price-value {
            font-size: 14px;
            color: #374151;

            &.total {
              color: #f56c6c;
            }
          }
        }
      }
    }
  }
}
</style>