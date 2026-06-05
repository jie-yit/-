import axios from 'axios'

// 创建 axios 实例
const helpCenterApi = axios.create({
  baseURL: '/api/help-center', // 基础URL，可根据实际后端接口调整
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器 - 添加认证token（如果用户已登录）
helpCenterApi.interceptors.request.use(
  (config) => {
    // 从 localStorage 获取 token
    const token = localStorage.getItem('authToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器 - 处理通用错误
helpCenterApi.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    console.error('Help Center API Error:', error)
    // 可以在这里处理通用错误，如401未授权等
    return Promise.reject(error)
  }
)

/**
 * 获取帮助分类列表
 * @returns {Promise<Array>} 分类列表
 */
export const getHelpCategories = () => {
  return helpCenterApi.get('/categories')
}

/**
 * 获取帮助文章列表
 * @param {Object} params - 查询参数
 * @param {string} params.category - 分类ID
 * @param {string} params.search - 搜索关键词
 * @param {number} params.page - 页码
 * @param {number} params.limit - 每页数量
 * @returns {Promise<Object>} 文章列表和分页信息
 */
export const getHelpArticles = (params = {}) => {
  return helpCenterApi.get('/articles', { params })
}

/**
 * 获取单个帮助文章详情
 * @param {string|number} id - 文章ID
 * @returns {Promise<Object>} 文章详情
 */
export const getHelpArticleById = (id) => {
  return helpCenterApi.get(`/articles/${id}`)
}

/**
 * 搜索帮助文章
 * @param {string} query - 搜索关键词
 * @returns {Promise<Array>} 搜索结果
 */
export const searchHelpArticles = (query) => {
  return helpCenterApi.get('/search', { params: { q: query } })
}

/**
 * 收藏/取消收藏文章
 * @param {string|number} articleId - 文章ID
 * @param {boolean} isFavorite - 是否收藏
 * @returns {Promise<Object>} 操作结果
 */
export const toggleArticleFavorite = (articleId, isFavorite) => {
  if (isFavorite) {
    return helpCenterApi.post(`/articles/${articleId}/favorite`)
  } else {
    return helpCenterApi.delete(`/articles/${articleId}/favorite`)
  }
}

/**
 * 获取用户收藏的文章列表
 * @returns {Promise<Array>} 收藏的文章列表
 */
export const getUserFavoriteArticles = () => {
  return helpCenterApi.get('/favorites')
}

/**
 * 增加文章阅读次数
 * @param {string|number} articleId - 文章ID
 * @returns {Promise<Object>} 更新结果
 */
export const incrementArticleViewCount = (articleId) => {
  return helpCenterApi.post(`/articles/${articleId}/view`)
}

// 导出默认实例以便直接使用
export default helpCenterApi