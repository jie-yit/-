import { defineStore } from 'pinia'
import {
  getHelpCategories,
  getHelpArticles,
  getHelpArticleById,
  searchHelpArticles,
  toggleArticleFavorite,
  getUserFavoriteArticles,
  incrementArticleViewCount
} from '@/utils/helpCenterApi'

export const useHelpCenterStore = defineStore('helpCenter', {
  state: () => ({
    // 分类数据
    categories: [],
    // 文章列表
    articles: [],
    // 当前选中的分类
    selectedCategory: 'all',
    // 搜索关键词
    searchQuery: '',
    // 加载状态
    loading: false,
    // 错误信息
    error: null,
    // 当前查看的文章详情
    currentArticle: null,
    // 用户收藏的文章ID集合
    favoriteArticleIds: new Set(),
    // 分页信息
    pagination: {
      page: 1,
      limit: 10,
      total: 0
    }
  }),

  getters: {
    // 获取当前分类名称
    selectedCategoryName: (state) => {
      if (state.selectedCategory === 'all') {
        return '全部'
      }
      const category = state.categories.find(cat => cat.id === state.selectedCategory)
      return category ? category.name : '全部'
    },

    // 获取过滤后的文章列表
    filteredArticles: (state) => {
      let filtered = [...state.articles]
      
      // 根据分类过滤
      if (state.selectedCategory !== 'all') {
        filtered = filtered.filter(article => 
          article.category === state.selectedCategory
        )
      }
      
      // 根据搜索关键词过滤
      if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase()
        filtered = filtered.filter(article => 
          article.title.toLowerCase().includes(query) ||
          article.summary.toLowerCase().includes(query) ||
          (article.content && article.content.toLowerCase().includes(query))
        )
      }
      
      return filtered
    },

    // 检查文章是否被收藏
    isArticleFavorite: (state) => {
      return (articleId) => state.favoriteArticleIds.has(articleId)
    },

    // 获取收藏的文章列表
    favoriteArticles: (state) => {
      return state.articles.filter(article => 
        state.favoriteArticleIds.has(article.id)
      )
    }
  },

  actions: {
    // 加载帮助分类
    async loadCategories() {
      this.loading = true
      this.error = null
      try {
        const categories = await getHelpCategories()
        // 添加"全部"分类
        this.categories = [
          { id: 'all', name: '全部', icon: '📚' },
          ...categories
        ]
      } catch (error) {
        this.error = '加载分类失败'
        console.error('Failed to load categories:', error)
      } finally {
        this.loading = false
      }
    },

    // 加载文章列表
    async loadArticles(params = {}) {
      this.loading = true
      this.error = null
      try {
        const response = await getHelpArticles({
          category: this.selectedCategory === 'all' ? undefined : this.selectedCategory,
          search: this.searchQuery || undefined,
          page: params.page || this.pagination.page,
          limit: params.limit || this.pagination.limit,
          ...params
        })
        
        if (Array.isArray(response)) {
          // 如果返回的是数组，直接赋值
          this.articles = response
          this.pagination.total = response.length
        } else {
          // 如果返回的是分页对象
          this.articles = response.data || []
          this.pagination.total = response.total || response.data?.length || 0
          this.pagination.page = response.page || this.pagination.page
          this.pagination.limit = response.limit || this.pagination.limit
        }
      } catch (error) {
        this.error = '加载文章失败'
        console.error('Failed to load articles:', error)
      } finally {
        this.loading = false
      }
    },

    // 加载单个文章详情
    async loadArticleById(id) {
      this.loading = true
      this.error = null
      try {
        const article = await getHelpArticleById(id)
        this.currentArticle = article
        
        // 增加阅读次数
        await incrementArticleViewCount(id)
        
        return article
      } catch (error) {
        this.error = '加载文章详情失败'
        console.error('Failed to load article:', error)
        throw error
      } finally {
        this.loading = false
      }
    },

    // 搜索文章
    async searchArticles(query) {
      this.searchQuery = query
      if (query.trim()) {
        this.loading = true
        this.error = null
        try {
          const results = await searchHelpArticles(query)
          this.articles = results
        } catch (error) {
          this.error = '搜索失败'
          console.error('Search failed:', error)
        } finally {
          this.loading = false
        }
      } else {
        // 如果搜索关键词为空，重新加载文章列表
        await this.loadArticles()
      }
    },

    // 切换文章收藏状态
    async toggleFavorite(articleId) {
      const isCurrentlyFavorite = this.favoriteArticleIds.has(articleId)
      try {
        await toggleArticleFavorite(articleId, !isCurrentlyFavorite)
        
        if (isCurrentlyFavorite) {
          this.favoriteArticleIds.delete(articleId)
        } else {
          this.favoriteArticleIds.add(articleId)
        }
      } catch (error) {
        console.error('Failed to toggle favorite:', error)
        // 如果操作失败，恢复原来的状态
        if (isCurrentlyFavorite) {
          this.favoriteArticleIds.add(articleId)
        } else {
          this.favoriteArticleIds.delete(articleId)
        }
        throw error
      }
    },

    // 加载用户收藏的文章
    async loadUserFavorites() {
      this.loading = true
      this.error = null
      try {
        const favorites = await getUserFavoriteArticles()
        const favoriteIds = new Set(favorites.map(article => article.id))
        this.favoriteArticleIds = favoriteIds
        
        // 如果当前没有文章数据，也加载完整的文章列表
        if (this.articles.length === 0) {
          await this.loadArticles()
        }
      } catch (error) {
        this.error = '加载收藏失败'
        console.error('Failed to load favorites:', error)
      } finally {
        this.loading = false
      }
    },

    // 设置选中的分类
    setSelectedCategory(categoryId) {
      this.selectedCategory = categoryId
      this.pagination.page = 1 // 重置页码
    },

    // 清除当前文章详情
    clearCurrentArticle() {
      this.currentArticle = null
    },

    // 重置搜索
    resetSearch() {
      this.searchQuery = ''
    },

    // 重置所有状态
    reset() {
      this.$reset()
    }
  }
})