import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { setLocalStorage, getLocalStorage } from '@/utils/storage'

const MESSAGES_KEY = 'messages'

export const useMessagesStore = defineStore('messages', () => {
  const messages = ref([])

  const loadMessages = () => {
    const saved = getLocalStorage(MESSAGES_KEY)
    if (saved) {
      messages.value = saved
    } else {
      // 初始化一些示例消息
      messages.value = [
        {
          id: 1,
          title: '订单发货通知',
          content: '您的订单已发货，物流单号：SF1234567890',
          type: 'order',
          read: false,
          time: new Date().toISOString()
        },
        {
          id: 2,
          title: '优惠活动提醒',
          content: '双十一活动即将开始，精选商品低至5折！',
          type: 'promotion',
          read: false,
          time: new Date(Date.now() - 3600000).toISOString()
        },
        {
          id: 3,
          title: '系统通知',
          content: '尊敬的用户，您的账户已完成实名认证',
          type: 'system',
          read: false,
          time: new Date(Date.now() - 7200000).toISOString()
        }
      ]
      saveMessages()
    }
  }

  const saveMessages = () => {
    setLocalStorage(MESSAGES_KEY, messages.value)
  }

  const markAsRead = (messageId) => {
    const message = messages.value.find(m => m.id === messageId)
    if (message) {
      message.read = true
      saveMessages()
    }
  }

  const markAllAsRead = () => {
    messages.value.forEach(m => m.read = true)
    saveMessages()
  }

  const deleteMessage = (messageId) => {
    messages.value = messages.value.filter(m => m.id !== messageId)
    saveMessages()
  }

  const addMessage = (message) => {
    messages.value.unshift({
      id: Date.now(),
      ...message,
      read: false,
      time: new Date().toISOString()
    })
    saveMessages()
  }

  const unreadCount = computed(() => messages.value.filter(m => !m.read).length)

  return {
    messages,
    loadMessages,
    markAsRead,
    markAllAsRead,
    deleteMessage,
    addMessage,
    unreadCount
  }
})