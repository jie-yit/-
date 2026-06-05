<template>
  <div class="message-center-view">
    <Header title="消息中心" />

    <div class="message-container">
      <el-tabs v-model="selectedFilter" class="message-tabs">
        <el-tab-pane label="全部消息" name="all">
          <div v-if="loading" class="loading">
            <el-spinner size="medium" />
          </div>
          <div v-else-if="getMessagesByFilter('all').length === 0" class="empty-state">
            <el-empty description="暂无消息" />
          </div>
          <div v-else>
            <el-card 
              v-for="message in getMessagesByFilter('all')" 
              :key="message.id"
              :class="['message-card', { unread: !message.read }]"
              @click="viewMessage(message)"
            >
              <div class="message-header">
                <div class="message-title">{{ message.title }}</div>
                <div class="message-time">{{ formatDate(message.createdAt) }}</div>
              </div>
              <div class="message-preview">
                {{ message.content.replace(/<[^>]*>/g, '').substring(0, 100) }}{{ message.content.length > 100 ? '...' : '' }}
              </div>
              <el-tag :type="getTagType(message.category)" class="message-tag">
                {{ getCategoryText(message.category) }}
              </el-tag>
            </el-card>
          </div>
        </el-tab-pane>
        <el-tab-pane label="系统通知" name="system">
          <div v-if="getMessagesByFilter('system').length === 0" class="empty-state">
            <el-empty description="暂无系统通知" />
          </div>
          <div v-else>
            <el-card 
              v-for="message in getMessagesByFilter('system')" 
              :key="message.id"
              :class="['message-card', { unread: !message.read }]"
              @click="viewMessage(message)"
            >
              <div class="message-header">
                <div class="message-title">{{ message.title }}</div>
                <div class="message-time">{{ formatDate(message.createdAt) }}</div>
              </div>
              <div class="message-preview">
                {{ message.content.replace(/<[^>]*>/g, '').substring(0, 100) }}{{ message.content.length > 100 ? '...' : '' }}
              </div>
              <el-tag type="info" class="message-tag">系统通知</el-tag>
            </el-card>
          </div>
        </el-tab-pane>
        <el-tab-pane label="订单消息" name="order">
          <div v-if="getMessagesByFilter('order').length === 0" class="empty-state">
            <el-empty description="暂无订单消息" />
          </div>
          <div v-else>
            <el-card 
              v-for="message in getMessagesByFilter('order')" 
              :key="message.id"
              :class="['message-card', { unread: !message.read }]"
              @click="viewMessage(message)"
            >
              <div class="message-header">
                <div class="message-title">{{ message.title }}</div>
                <div class="message-time">{{ formatDate(message.createdAt) }}</div>
              </div>
              <div class="message-preview">
                {{ message.content.replace(/<[^>]*>/g, '').substring(0, 100) }}{{ message.content.length > 100 ? '...' : '' }}
              </div>
              <el-tag type="success" class="message-tag">订单消息</el-tag>
            </el-card>
          </div>
        </el-tab-pane>
        <el-tab-pane label="促销活动" name="promotion">
          <div v-if="getMessagesByFilter('promotion').length === 0" class="empty-state">
            <el-empty description="暂无促销活动" />
          </div>
          <div v-else>
            <el-card 
              v-for="message in getMessagesByFilter('promotion')" 
              :key="message.id"
              :class="['message-card', { unread: !message.read }]"
              @click="viewMessage(message)"
            >
              <div class="message-header">
                <div class="message-title">{{ message.title }}</div>
                <div class="message-time">{{ formatDate(message.createdAt) }}</div>
              </div>
              <div class="message-preview">
                {{ message.content.replace(/<[^>]*>/g, '').substring(0, 100) }}{{ message.content.length > 100 ? '...' : '' }}
              </div>
              <el-tag type="warning" class="message-tag">促销活动</el-tag>
            </el-card>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>

    <el-dialog 
      v-if="selectedMessage" 
      title="消息详情" 
      :visible.sync="showDialog"
      width="90%"
      max-width="600px"
    >
      <div class="dialog-body">
        <div class="message-meta">
          <el-tag :type="getTagType(selectedMessage.category)">
            {{ getCategoryText(selectedMessage.category) }}
          </el-tag>
          <span class="message-date">{{ formatDate(selectedMessage.createdAt) }}</span>
        </div>
        <h3 class="dialog-title">{{ selectedMessage.title }}</h3>
        <div class="message-content" v-html="selectedMessage.content"></div>
      </div>
      <template #footer>
        <el-button type="primary" @click="showDialog = false">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Header from '@/components/Header.vue'
import { Key, Lock } from '@element-plus/icons-vue'

const loading = ref(true)
const messages = ref([])
const selectedFilter = ref('all')
const selectedMessage = ref(null)
const showDialog = ref(false)

onMounted(() => {
  loadMessages()
})

const loadMessages = () => {
  setTimeout(() => {
    const savedMessages = localStorage.getItem('user_messages')
    if (savedMessages) {
      messages.value = JSON.parse(savedMessages)
    } else {
      const mockMessages = [
        {
          id: '1',
          title: '您的订单已发货',
          content: '<p>亲爱的用户，您的订单 ORD123456789 已经发货，请注意查收。</p><p>物流公司：顺丰快递</p><p>运单号：SF123456789CN</p>',
          category: 'order',
          read: false,
          createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
        },
        {
          id: '2',
          title: '系统维护通知',
          content: '<p>尊敬的用户，为了提供更好的服务体验，我们将于今晚 2:00-4:00 进行系统维护。</p><p>维护期间可能会出现短暂的服务中断，请您谅解。</p>',
          category: 'system',
          read: true,
          createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: '3',
          title: '双十一大促开始啦！',
          content: '<p>🎉 双十一狂欢节正式开启！</p><p>全场商品低至5折，满299减50，满599减100！</p><p>活动时间：11月1日-11月11日</p>',
          category: 'promotion',
          read: false,
          createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString()
        },
        {
          id: '4',
          title: '账户安全提醒',
          content: '<p>检测到您的账户在新设备上登录，请确认是否为您本人操作。</p><p>如非本人操作，请立即修改密码并联系客服。</p>',
          category: 'system',
          read: false,
          createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString()
        }
      ]
      messages.value = mockMessages
      localStorage.setItem('user_messages', JSON.stringify(mockMessages))
    }
    loading.value = false
  }, 500)
}

const getMessagesByFilter = (filter) => {
  if (filter === 'all') return messages.value
  return messages.value.filter(msg => msg.category === filter)
}

const formatDate = (dateString) => {
  const date = new Date(dateString)
  const now = new Date()
  const diffInHours = (now - date) / (1000 * 60 * 60)
  
  if (diffInHours < 1) {
    const diffInMinutes = Math.floor(diffInHours * 60)
    return `${diffInMinutes}分钟前`
  } else if (diffInHours < 24) {
    return `${Math.floor(diffInHours)}小时前`
  } else {
    return date.toLocaleDateString('zh-CN', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
}

const getCategoryText = (category) => {
  const categoryMap = {
    system: '系统通知',
    order: '订单消息',
    promotion: '促销活动'
  }
  return categoryMap[category] || category
}

const getTagType = (category) => {
  const typeMap = {
    system: 'info',
    order: 'success',
    promotion: 'warning'
  }
  return typeMap[category] || 'info'
}

const viewMessage = (message) => {
  selectedMessage.value = message
  showDialog.value = true
  
  if (!message.read) {
    message.read = true
    localStorage.setItem('user_messages', JSON.stringify(messages.value))
  }
}
</script>

<style lang="scss">
.message-center-view {
  min-height: 100vh;
  background: #f5f7fa;
  padding-bottom: 100px;

  .message-container {
    padding: 16px;
  }

  .message-tabs {
    :deep(.el-tabs__header) {
      margin-bottom: 16px;
      background: white;
      padding: 8px;
      border-radius: 12px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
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

  .loading {
    display: flex;
    justify-content: center;
    padding: 40px;
  }

  .empty-state {
    padding: 40px;
    text-align: center;
  }

  .message-card {
    margin-bottom: 12px;
    border-radius: 12px;
    border: none;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    cursor: pointer;
    transition: all 0.2s ease;

    &:active {
      transform: scale(0.99);
    }

    &.unread {
      border-left: 4px solid #ff6b35;

      .message-title {
        font-weight: 600;
      }
    }

    :deep(.el-card__body) {
      padding: 16px;
    }

    .message-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;

      .message-title {
        font-size: 16px;
        color: #1f2937;
      }

      .message-time {
        font-size: 12px;
        color: #9ca3af;
      }
    }

    .message-preview {
      font-size: 14px;
      color: #6b7280;
      line-height: 1.4;
      margin-bottom: 12px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .message-tag {
      font-size: 12px;
    }
  }

  .dialog-body {
    .message-meta {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;

      .message-date {
        font-size: 13px;
        color: #9ca3af;
      }
    }

    .dialog-title {
      font-size: 18px;
      font-weight: 600;
      color: #1f2937;
      margin-bottom: 16px;
    }

    .message-content {
      font-size: 15px;
      color: #374151;
      line-height: 1.6;

      p {
        margin: 8px 0;
      }
    }
  }
}
</style>