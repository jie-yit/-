import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { setLocalStorage, getLocalStorage } from '@/utils/storage'
import { generateId, formatDate } from '@/utils/helpers'

const ORDERS_KEY = 'orders'

export const useOrdersStore = defineStore('orders', () => {
  const orders = ref([])

  const loadOrders = () => {
    const saved = getLocalStorage(ORDERS_KEY)
    if (saved) {
      orders.value = saved
    }
  }

  const saveOrders = () => {
    setLocalStorage(ORDERS_KEY, orders.value)
  }

  const createOrder = (orderData) => {
    const order = {
      id: generateId(),
      ...orderData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      orderNo: `ORD${Date.now()}`
    }
    
    orders.value.unshift(order)
    saveOrders()
    return order
  }

  const updateOrderStatus = (orderId, status) => {
    const order = orders.value.find(o => o.id === orderId)
    if (order) {
      order.status = status
      saveOrders()
    }
  }

  const cancelOrder = (orderId) => {
    const order = orders.value.find(o => o.id === orderId)
    if (order && order.status === 'pending') {
      order.status = 'cancelled'
      saveOrders()
      return true
    }
    return false
  }

  const getOrdersByStatus = (status) => {
    return orders.value.filter(o => o.status === status)
  }

  const getOrderById = (orderId) => {
    return orders.value.find(o => o.id === orderId)
  }

  const getAllOrders = () => {
    return orders.value
  }

  const getUserOrders = (userId) => {
    return orders.value.filter(o => o.userId === userId)
  }

  const deleteOrder = (orderId) => {
    orders.value = orders.value.filter(o => o.id !== orderId)
    saveOrders()
  }

  const pendingCount = computed(() => orders.value.filter(o => o.status === 'pending').length)
  const completedCount = computed(() => orders.value.filter(o => o.status === 'completed').length)

  return {
    orders,
    loadOrders,
    createOrder,
    updateOrderStatus,
    cancelOrder,
    getOrdersByStatus,
    getOrderById,
    getAllOrders,
    getUserOrders,
    deleteOrder,
    pendingCount,
    completedCount
  }
})
