<template>
  <div class="favorites-view">
    <Header title="我的收藏" />

    <div v-if="favoriteItems.length === 0" class="empty-favorites">
      <el-empty description="还没有收藏商品">
        <template #image>
          <div class="empty-icon">❤️</div>
        </template>
        <el-button type="primary" @click="goToProducts">去逛逛</el-button>
      </el-empty>
    </div>

    <div v-else class="favorites-content">
      <div class="favorites-list">
        <el-card 
          v-for="item in favoriteItems" 
          :key="item.id"
          class="favorite-item"
          @click="goToProduct(item.id)"
        >
          <div class="favorite-item-body">
            <img :src="item.image" :alt="item.name" class="item-image" />
            <div class="item-info">
              <h3 class="item-name">{{ item.name }}</h3>
              <p class="item-desc">{{ item.desc }}</p>
              <div class="item-bottom">
                <span class="item-price">{{ formatPrice(item.price) }}</span>
                <el-button 
                  type="text" 
                  @click.stop="removeFavorite(item.id)"
                  class="remove-btn"
                >
                  <el-icon><Star /></el-icon>
                  取消收藏
                </el-button>
              </div>
            </div>
          </div>
        </el-card>
      </div>

      <div class="bottom-action">
        <el-button type="warning" size="large" class="clear-btn" @click="clearAll">
          <el-icon><Lock /></el-icon>
          清空全部
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useFavoritesStore } from '@/stores/favorites'
import { formatPrice as fp } from '@/utils/helpers'
import Header from '@/components/Header.vue'
import { Star, Lock } from '@element-plus/icons-vue'

const router = useRouter()
const favoritesStore = useFavoritesStore()

const favoriteItems = ref([])

onMounted(() => {
  favoritesStore.loadFavorites()
  favoriteItems.value = favoritesStore.items
})

const formatPrice = (price) => fp(price)

const goToProduct = (productId) => {
  router.push({ name: 'ProductDetail', params: { id: productId } })
}

const goToProducts = () => {
  router.push({ name: 'Products' })
}

const removeFavorite = (productId) => {
  ElMessageBox.confirm(
    '确定要取消收藏该商品吗？',
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    favoritesStore.removeFavorite(productId)
    favoriteItems.value = favoritesStore.items
    ElMessage.success('已取消收藏')
  }).catch(() => {
    ElMessage.info('已取消操作')
  })
}

const clearAll = () => {
  ElMessageBox.confirm(
    '确定要清空所有收藏吗？',
    '警告',
    {
      confirmButtonText: '确定清空',
      cancelButtonText: '取消',
      type: 'danger'
    }
  ).then(() => {
    favoritesStore.clearFavorites()
    favoriteItems.value = []
    ElMessage.success('已清空所有收藏')
  }).catch(() => {
    ElMessage.info('已取消操作')
  })
}
</script>

<style lang="scss">
.favorites-view {
  min-height: 100vh;
  background: #f5f7fa;
  padding-bottom: 100px;

  .empty-favorites {
    padding: 60px 20px;
    text-align: center;

    .empty-icon {
      font-size: 80px;
      margin-bottom: 16px;
      opacity: 0.5;
    }
  }

  .favorites-content {
    .favorites-list {
      padding: 16px;

      .favorite-item {
        margin-bottom: 12px;
        border-radius: 12px;
        border: none;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
        cursor: pointer;

        :deep(.el-card__body) {
          padding: 0;
        }

        .favorite-item-body {
          display: flex;
          gap: 12px;
          padding: 16px;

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

              .remove-btn {
                color: #6b7280;
                font-size: 13px;
              }
            }
          }
        }
      }
    }

    .bottom-action {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      padding: 12px 16px;
      padding-bottom: calc(12px + env(safe-area-inset-bottom));
      background: white;
      box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);

      .clear-btn {
        width: 100%;
        height: 48px;
        font-size: 16px;
        font-weight: 600;
        border-radius: 24px;
      }
    }
  }
}
</style>