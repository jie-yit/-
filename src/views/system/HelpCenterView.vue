<template>
  <div class="help-center-view">
    <Header title="帮助中心" :showBack="true" />

    <div class="container">
      <div class="search-section">
        <el-input
          v-model="searchQuery"
          @keyup.enter="handleSearch"
          placeholder="搜索帮助内容..."
          class="search-input"
          :prefix-icon="Search"
        >
          <template #suffix>
            <button v-if="searchQuery" @click="clearSearch" class="clear-btn">
              <el-icon><Lock /></el-icon>
            </button>
          </template>
        </el-input>
      </div>

      <div class="categories-section">
        <h3 class="section-title">帮助分类</h3>
        <div class="categories-grid">
          <el-card
            v-for="category in categories"
            :key="category.id"
            :class="['category-card', { active: selectedCategory === category.id }]"
            @click="selectCategory(category.id)"
          >
            <div class="category-icon">{{ category.icon }}</div>
            <h4 class="category-name">{{ category.name }}</h4>
          </el-card>
        </div>
      </div>

      <div class="articles-section">
        <h3 class="section-title">
          {{ selectedCategoryName }}
          <span v-if="filteredArticles.length > 0" class="article-count">
            ({{ filteredArticles.length }})
          </span>
        </h3>

        <el-skeleton v-if="loading" :rows="5" animated />

        <div v-else-if="error" class="error-state">
          <el-empty description="加载失败" :image-size="100">
            <el-button type="primary" @click="retryLoad">重试</el-button>
          </el-empty>
        </div>

        <el-empty 
          v-else-if="filteredArticles.length === 0" 
          description="暂无相关帮助文章"
          :image-size="100"
        >
          <button 
            v-if="searchQuery || selectedCategory !== 'all'" 
            @click="resetFilters" 
            class="reset-btn"
          >
            重置筛选条件
          </button>
        </el-empty>

        <div v-else class="articles-list">
          <el-card
            v-for="article in filteredArticles"
            :key="article.id"
            class="article-card"
            @click="viewArticle(article)"
          >
            <div class="article-header">
              <h4 class="article-title">{{ article.title }}</h4>
              <button
                class="favorite-btn"
                @click.stop="toggleFavorite(article.id)"
                :class="{ favorited: isArticleFavorite(article.id) }"
              >
                <el-icon>
                  <Star v-if="isArticleFavorite(article.id)" />
                  <StarOff v-else />
                </el-icon>
              </button>
            </div>
            <p class="article-preview">{{ article.summary }}</p>
            <div class="article-meta">
              <el-tag size="small" type="primary">{{ getCategoryName(article.category) }}</el-tag>
              <span class="article-date">{{ formatDate(article.updatedAt) }}</span>
              <span v-if="article.viewCount" class="article-views">
                <el-icon><Key /></el-icon>
                {{ article.viewCount }}
              </span>
            </div>
          </el-card>
        </div>
      </div>
    </div>

    <el-dialog
      v-if="currentArticle"
      title="文章详情"
      :visible="!!currentArticle"
      @close="closeArticleDetail"
      width="90%"
      :max-width="800"
    >
      <div class="article-meta-detail">
        <el-tag size="small" type="primary">{{ getCategoryName(currentArticle.category) }}</el-tag>
        <span class="date">更新于: {{ formatDate(currentArticle.updatedAt) }}</span>
        <span v-if="currentArticle.viewCount" class="views">
          <el-icon><Key /></el-icon>
          {{ currentArticle.viewCount }} 次阅读
        </span>
      </div>
      <div class="article-content" v-html="currentArticle.content"></div>
      <template #footer>
        <div class="dialog-footer">
          <button
            class="favorite-btn"
            @click="toggleFavorite(currentArticle.id)"
            :class="{ favorited: isArticleFavorite(currentArticle.id) }"
          >
            <el-icon>
              <Star v-if="isArticleFavorite(currentArticle.id)" />
              <StarOff v-else />
            </el-icon>
            {{ isArticleFavorite(currentArticle.id) ? '已收藏' : '收藏' }}
          </button>
          <el-button type="primary" @click="closeArticleDetail">关闭</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useHelpCenterStore } from '@/stores/helpCenter'
import Header from '@/components/Header.vue'
import { Key, Lock, Star } from '@element-plus/icons-vue'

const helpCenterStore = useHelpCenterStore()

const {
  categories,
  selectedCategory,
  searchQuery,
  loading,
  error,
  currentArticle,
  filteredArticles,
  selectedCategoryName,
  isArticleFavorite
} = helpCenterStore

onMounted(() => {
  initializeData()
})

const initializeData = async () => {
  try {
    await Promise.all([
      helpCenterStore.loadCategories(),
      helpCenterStore.loadArticles(),
      helpCenterStore.loadUserFavorites()
    ])
  } catch (error) {
    console.error('Failed to initialize help center data:', error)
  }
}

let searchTimeout = null
watch(searchQuery, (newQuery) => {
  if (searchTimeout) {
    clearTimeout(searchTimeout)
  }
  if (newQuery.trim()) {
    searchTimeout = setTimeout(() => {
      helpCenterStore.searchArticles(newQuery)
    }, 300)
  } else {
    helpCenterStore.loadArticles()
  }
})

const selectCategory = (categoryId) => {
  helpCenterStore.setSelectedCategory(categoryId)
  helpCenterStore.loadArticles()
}

const viewArticle = async (article) => {
  try {
    await helpCenterStore.loadArticleById(article.id)
  } catch (error) {
    console.error('Failed to load article details:', error)
  }
}

const closeArticleDetail = () => {
  helpCenterStore.clearCurrentArticle()
}

const toggleFavorite = async (articleId) => {
  try {
    await helpCenterStore.toggleFavorite(articleId)
  } catch (error) {
    console.error('Failed to toggle favorite:', error)
  }
}

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    helpCenterStore.searchArticles(searchQuery.value)
  } else {
    helpCenterStore.loadArticles()
  }
}

const clearSearch = () => {
  helpCenterStore.resetSearch()
  helpCenterStore.loadArticles()
}

const resetFilters = () => {
  helpCenterStore.setSelectedCategory('all')
  helpCenterStore.resetSearch()
  helpCenterStore.loadArticles()
}

const retryLoad = () => {
  if (searchQuery.value) {
    helpCenterStore.searchArticles(searchQuery.value)
  } else {
    helpCenterStore.loadArticles()
  }
}

const getCategoryName = (categoryId) => {
  const category = categories.value.find(cat => cat.id === categoryId)
  return category ? category.name : categoryId
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN')
}
</script>

<style lang="scss" scoped>
.help-center-view {
  min-height: 100vh;
  background: #f5f7fa;
  padding-bottom: 30px;

  .container {
    padding: 16px;
    max-width: 1200px;
    margin: 0 auto;
  }

  .search-section {
    margin-bottom: 24px;

    .search-input {
      border-radius: 24px;
    }

    .clear-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 0;

      :deep(.el-icon) {
        color: #999;
      }
    }
  }

  .section-title {
    font-size: 18px;
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 8px;

    .article-count {
      font-size: 14px;
      font-weight: normal;
      color: #6b7280;
    }
  }

  .categories-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 12px;
    margin-bottom: 24px;
  }

  .category-card {
    text-align: center;
    cursor: pointer;
    border-radius: 12px;
    border: 2px solid transparent;
    transition: all 0.3s ease;

    &:hover {
      border-color: #ff4400;
    }

    &.active {
      border-color: #ff4400;
      background: rgba(255, 68, 0, 0.05);
    }

    :deep(.el-card__body) {
      padding: 16px;
    }

    .category-icon {
      font-size: 28px;
      margin-bottom: 8px;
    }

    .category-name {
      font-size: 14px;
      font-weight: 500;
      color: #374151;
      margin: 0;
    }
  }

  .articles-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .article-card {
    cursor: pointer;
    border-radius: 12px;
    border: none;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    transition: all 0.2s ease;

    &:hover {
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
    }

    :deep(.el-card__body) {
      padding: 16px;
    }

    .article-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 8px;

      .article-title {
        font-size: 16px;
        font-weight: 600;
        color: #1f2937;
        margin: 0;
        flex: 1;
        line-height: 1.4;
      }

      .favorite-btn {
        background: none;
        border: none;
        cursor: pointer;
        padding: 4px;
        margin-left: 8px;

        :deep(.el-icon) {
          font-size: 20px;
          color: #ddd;
        }

        &.favorited :deep(.el-icon) {
          color: #ffd700;
        }
      }
    }

    .article-preview {
      font-size: 14px;
      color: #6b7280;
      line-height: 1.5;
      margin: 0 0 12px 0;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .article-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      align-items: center;
      font-size: 13px;
      color: #9ca3af;

      .article-date {
        font-style: italic;
      }

      .article-views {
        display: flex;
        align-items: center;
        gap: 4px;

        :deep(.el-icon) {
          font-size: 12px;
        }
      }
    }
  }

  .error-state,
  .empty-state {
    text-align: center;
    padding: 40px 20px;

    .reset-btn {
      background: #ff4400;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 20px;
      font-size: 14px;
      cursor: pointer;
      margin-top: 16px;

      &:hover {
        background: #e63900;
      }
    }
  }
}

:deep(.el-dialog) {
  border-radius: 16px;
  overflow: hidden;

  .article-meta-detail {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 16px;
    font-size: 14px;
    color: #6b7280;
    align-items: center;

    .date {
      font-style: italic;
    }

    .views {
      display: flex;
      align-items: center;
      gap: 4px;
    }
  }

  .article-content {
    line-height: 1.8;
    font-size: 15px;
    color: #374151;
    max-height: 400px;
    overflow-y: auto;
  }

  .dialog-footer {
    display: flex;
    justify-content: flex-end;
    gap: 12px;

    .favorite-btn {
      background: none;
      border: 1px solid #ddd;
      padding: 8px 16px;
      border-radius: 20px;
      cursor: pointer;
      font-size: 14px;
      color: #6b7280;
      display: flex;
      align-items: center;
      gap: 4px;

      &.favorited {
        border-color: #ffd700;
        color: #ffd700;
      }

      :deep(.el-icon) {
        font-size: 16px;
      }
    }
  }
}
</style>