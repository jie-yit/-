<template>
  <div class="product-list-view">
    <Header :title="categoryName" />

    <div class="search-bar">
      <div class="search-input-wrapper">
        <span class="search-icon">🔍</span>
        <input 
          type="text" 
          v-model="searchKeyword"
          placeholder="搜索商品..."
          class="search-input"
          @input="handleSearch"
        />
        <button v-if="searchKeyword" class="search-clear" @click="clearSearch">×</button>
      </div>
    </div>

    <div class="filter-section">
      <div class="filter-tabs">
        <button 
          v-for="tab in filterTabs" 
          :key="tab.id"
          :class="['filter-tab', { active: activeFilter === tab.id }]"
          @click="activeFilter = tab.id"
        >
          {{ tab.name }}
        </button>
      </div>
    </div>

    <div class="advanced-filter-section">
      <div class="filter-row">
        <div 
          class="filter-item" 
          :class="{ active: priceDropdownOpen }"
          @click="togglePriceDropdown"
        >
          <span>{{ getPriceText() }}</span>
          <span class="arrow">{{ priceDropdownOpen ? '↑' : '↓' }}</span>
        </div>
        <div 
          class="filter-item" 
          :class="{ active: brandDropdownOpen }"
          @click="toggleBrandDropdown"
        >
          <span>{{ getBrandText() }}</span>
          <span class="arrow">{{ brandDropdownOpen ? '↑' : '↓' }}</span>
        </div>
        <div 
          class="filter-item" 
          :class="{ active: showSaleOnly }"
          @click="toggleSaleOnly"
        >
          <span>只看特惠</span>
          <span class="toggle-icon" v-if="showSaleOnly">✓</span>
        </div>
      </div>

      <div v-if="priceDropdownOpen" class="dropdown-menu price-dropdown">
        <div class="dropdown-header">
          <span>价格区间</span>
          <button class="reset-btn" @click="resetPrice">重置</button>
        </div>
        <div class="price-options">
          <button 
            v-for="option in priceOptions" 
            :key="option.id"
            :class="['price-option', { active: selectedPrice === option.id }]"
            @click="selectPrice(option.id)"
          >
            {{ option.label }}
          </button>
        </div>
      </div>

      <div v-if="brandDropdownOpen" class="dropdown-menu brand-dropdown">
        <div class="dropdown-header">
          <span>品牌筛选</span>
          <button class="reset-btn" @click="resetBrand">重置</button>
        </div>
        <div class="brand-options">
          <button 
            v-for="brand in brandOptions" 
            :key="brand"
            :class="['brand-option', { active: selectedBrand === brand }]"
            @click="selectBrand(brand)"
          >
            {{ brand }}
          </button>
        </div>
      </div>
    </div>

    <div class="products-grid">
      <ProductCard 
        v-for="product in filteredProducts" 
        :key="product.id" 
        :product="product" 
        @show-detail="showProductDetail"
      />
    </div>

    <!-- 商品详情弹窗 -->
    <div v-if="selectedProduct" class="product-detail-modal" @click.self="closeModal">
      <div class="modal-content">
        <div class="modal-header">
          <button class="close-btn" @click="closeModal">×</button>
        </div>
        <div class="modal-body">
          <div class="detail-image-section">
            <img :src="selectedProduct.image" :alt="selectedProduct.name" class="detail-image" />
          </div>
          <div class="detail-info-section">
            <div class="detail-price">
              <span class="price-symbol">¥</span>
              <span class="current-price">{{ selectedProduct.price.toLocaleString() }}</span>
              <span v-if="selectedProduct.originalPrice" class="original-price">¥{{ selectedProduct.originalPrice.toLocaleString() }}</span>
            </div>
            <h2 class="detail-title">{{ selectedProduct.name }}</h2>
            <p class="detail-desc">{{ selectedProduct.desc }}</p>
            <div class="detail-stats">
              <span class="stat">销量: {{ formatSales(selectedProduct.sales) }}</span>
              <span class="stat">评分: {{ selectedProduct.rating }} ⭐</span>
              <span class="stat">库存: {{ selectedProduct.stock }}件</span>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="add-cart-btn" @click="addToCart">加入购物车</button>
          <button class="buy-now-btn" @click="buyNow">立即购买</button>
        </div>
      </div>
    </div>

    <div v-if="filteredProducts.length === 0" class="empty-state">
      <div class="empty-icon">📦</div>
      <p>暂无商品</p>
    </div>

    <BottomNav />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { categories, getProductsByCategory, searchProducts } from '@/data/products'
import { useCartStore } from '@/stores/cart'
import Header from '@/components/Header.vue'
import ProductCard from '@/components/ProductCard.vue'
import BottomNav from '@/components/BottomNav.vue'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()

const searchKeyword = ref(route.query.keyword || '')
const activeFilter = ref('default')
const selectedProduct = ref(null)

const filterTabs = [
  { id: 'default', name: '综合' },
  { id: 'new', name: '新品' },
  { id: 'sales', name: '销量' },
  { id: 'rating', name: '好评' }
]

const priceDropdownOpen = ref(false)
const brandDropdownOpen = ref(false)
const selectedPrice = ref(null)
const selectedBrand = ref(null)
const showSaleOnly = ref(false)

const priceOptions = [
  { id: '0-50', label: '¥50以内', min: 0, max: 50 },
  { id: '50-100', label: '¥50-100', min: 50, max: 100 },
  { id: '100-200', label: '¥100-200', min: 100, max: 200 },
  { id: '200-500', label: '¥200-500', min: 200, max: 500 },
  { id: '500-1000', label: '¥500-1000', min: 500, max: 1000 },
  { id: '1000+', label: '¥1000以上', min: 1000, max: Infinity }
]

const brandOptions = ['Apple', 'Xiaomi', 'Huawei', 'Nike', 'Adidas', '其他']

const categoryId = computed(() => route.params.categoryId)

const categoryName = computed(() => {
  if (categoryId.value) {
    const category = categories.find(c => c.id === categoryId.value)
    return category ? category.name : '商品分类'
  }
  return '全部商品'
})

const products = computed(() => {
  if (categoryId.value) {
    return getProductsByCategory(categoryId.value)
  }
  return searchProducts(searchKeyword.value)
})

const filteredProducts = computed(() => {
  let result = products.value

  if (showSaleOnly.value) {
    result = result.filter(p => p.originalPrice && p.originalPrice > p.price)
  }

  if (selectedPrice.value) {
    const priceOption = priceOptions.find(o => o.id === selectedPrice.value)
    if (priceOption) {
      result = result.filter(p => p.price >= priceOption.min && p.price <= priceOption.max)
    }
  }

  if (selectedBrand.value) {
    const brandKeywords = {
      'Apple': ['iPhone', 'MacBook', 'AirPods', 'Apple'],
      'Xiaomi': ['小米', 'Xiaomi'],
      'Huawei': ['华为', 'Huawei'],
      'Nike': ['Nike', '耐克'],
      'Adidas': ['Adidas', '阿迪达斯'],
      '其他': []
    }
    const keywords = brandKeywords[selectedBrand.value] || []
    if (keywords.length > 0) {
      result = result.filter(p => keywords.some(k => p.name.includes(k)))
    } else if (selectedBrand.value === '其他') {
      const allBrandKeywords = Object.values(brandKeywords).flat()
      result = result.filter(p => !allBrandKeywords.some(k => p.name.includes(k)))
    }
  }

  switch (activeFilter.value) {
    case 'new':
      result = [...result].sort((a, b) => b.id - a.id)
      break
    case 'sales':
      result = [...result].sort((a, b) => b.sales - a.sales)
      break
    case 'rating':
      result = [...result].sort((a, b) => b.rating - a.rating)
      break
  }

  return result
})

const getPriceText = () => {
  if (selectedPrice.value) {
    const option = priceOptions.find(o => o.id === selectedPrice.value)
    return option ? option.label : '价格'
  }
  return '价格'
}

const getBrandText = () => {
  return selectedBrand.value || '品牌'
}

const togglePriceDropdown = () => {
  priceDropdownOpen.value = !priceDropdownOpen.value
  if (priceDropdownOpen.value) {
    brandDropdownOpen.value = false
  }
}

const toggleBrandDropdown = () => {
  brandDropdownOpen.value = !brandDropdownOpen.value
  if (brandDropdownOpen.value) {
    priceDropdownOpen.value = false
  }
}

const toggleSaleOnly = () => {
  showSaleOnly.value = !showSaleOnly.value
}

const selectPrice = (priceId) => {
  selectedPrice.value = priceId
  priceDropdownOpen.value = false
}

const selectBrand = (brand) => {
  selectedBrand.value = brand
  brandDropdownOpen.value = false
}

const resetPrice = () => {
  selectedPrice.value = null
  priceDropdownOpen.value = false
}

const resetBrand = () => {
  selectedBrand.value = null
  brandDropdownOpen.value = false
}

const handleSearch = () => {
}

const clearSearch = () => {
  searchKeyword.value = ''
}

watch(() => route.params.categoryId, () => {
  searchKeyword.value = ''
  activeFilter.value = 'default'
  selectedPrice.value = null
  selectedBrand.value = null
  showSaleOnly.value = false
})

watch(() => route.query.keyword, (newKeyword) => {
  if (newKeyword) {
    searchKeyword.value = newKeyword
  }
})

const showProductDetail = (product) => {
  console.log('点击商品:', product)
  selectedProduct.value = product
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  selectedProduct.value = null
  document.body.style.overflow = ''
}

const formatSales = (sales) => {
  if (sales >= 10000) {
    return (sales / 10000).toFixed(1) + '万'
  }
  return sales
}

const addToCart = () => {
  if (selectedProduct.value) {
    cartStore.addItem(selectedProduct.value, 1)
    closeModal()
  }
}

const buyNow = () => {
  if (selectedProduct.value) {
    cartStore.addItem(selectedProduct.value, 1)
    closeModal()
    router.push({ name: 'Cart' })
  }
}
</script>

<style lang="scss">
.product-list-view {
  min-height: 100vh;
  background: $bg-color;
  padding-bottom: 80px;

  .search-bar {
    padding: $spacing-md $spacing-lg;
    background: $bg-white;

    .search-input-wrapper {
      display: flex;
      align-items: center;
      background: $bg-gray;
      border-radius: $radius-lg;
      padding: 0 $spacing-md;

      .search-icon {
        font-size: 16px;
        margin-right: $spacing-sm;
      }

      .search-input {
        flex: 1;
        height: 40px;
        background: transparent;
        border: none;
        outline: none;
        font-size: $font-size-sm;
      }

      .search-clear {
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: $text-placeholder;
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 16px;
        cursor: pointer;
      }
    }
  }

  .filter-section {
    background: $bg-white;
    padding: 12px 16px;
    border-top: 1px solid $border-light;

    .filter-tabs {
      display: flex;
      gap: 28px;
      align-items: center;

      .filter-tab {
        font-size: 14px;
        color: #666;
        background: transparent;
        border: none;
        padding: 8px 0;
        position: relative;
        cursor: pointer;
        transition: all 0.25s ease;
        font-weight: 400;

        &::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%) scaleX(0);
          width: 20px;
          height: 3px;
          background: #ff4400;
          border-radius: 2px;
          transition: all 0.25s ease;
        }

        &:active {
          opacity: 0.7;
        }

        &.active {
          color: #ff4400;
          font-weight: 600;

          &::after {
            transform: translateX(-50%) scaleX(1);
          }
        }
      }
    }
  }

  .advanced-filter-section {
    background: $bg-white;
    border-top: 1px solid $border-light;
    position: relative;

    .filter-row {
      display: flex;
      gap: 0;
      padding: 0;

      .filter-item {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        padding: 12px 8px;
        font-size: 13px;
        color: #333;
        cursor: pointer;
        transition: all 0.2s ease;
        border-right: 1px solid $border-light;
        background: white;

        &:last-child {
          border-right: none;
        }

        .arrow {
          font-size: 10px;
          transition: transform 0.2s ease;
        }

        .toggle-icon {
          font-size: 12px;
          color: #ff4400;
        }

        &.active {
          color: #ff4400;
          background: rgba(255, 68, 0, 0.05);
        }

        &:active {
          opacity: 0.7;
        }
      }
    }

    .dropdown-menu {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background: white;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      z-index: 100;
      max-height: 300px;
      overflow-y: auto;
      animation: dropdownSlide 0.2s ease;

      @keyframes dropdownSlide {
        from {
          opacity: 0;
          transform: translateY(-10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .dropdown-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 16px;
        border-bottom: 1px solid $border-light;
        font-size: 14px;
        font-weight: 500;

        .reset-btn {
          font-size: 12px;
          color: #999;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px 8px;

          &:hover {
            color: #ff4400;
          }
        }
      }

      .price-options, .brand-options {
        padding: 8px 0;
      }

      .price-option, .brand-option {
        display: block;
        width: 100%;
        text-align: left;
        padding: 12px 16px;
        font-size: 13px;
        color: #333;
        background: none;
        border: none;
        cursor: pointer;
        transition: all 0.15s ease;

        &:hover {
          background: rgba(255, 68, 0, 0.05);
        }

        &.active {
          color: #ff4400;
          background: rgba(255, 68, 0, 0.08);
          font-weight: 500;
        }

        &:active {
          opacity: 0.7;
        }
      }
    }
  }

  .products-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: $spacing-md;
    padding: $spacing-lg;
  }

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: $spacing-xl * 2;

    .empty-icon {
      font-size: 48px;
      margin-bottom: $spacing-md;
    }

    p {
      font-size: $font-size-base;
      color: $text-secondary;
    }
  }

  // 商品详情弹窗样式
  .product-detail-modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: flex-end;
    z-index: 1000;
    animation: fadeIn 0.3s ease;

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    .modal-content {
      background: white;
      width: 100%;
      max-height: 90vh;
      border-radius: 16px 16px 0 0;
      display: flex;
      flex-direction: column;
      animation: slideUp 0.3s ease;

      @keyframes slideUp {
        from {
          transform: translateY(100%);
        }
        to {
          transform: translateY(0);
        }
      }

      .modal-header {
        padding: 16px;
        display: flex;
        justify-content: flex-end;
        border-bottom: 1px solid #f0f0f0;

        .close-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: none;
          background: #f5f5f5;
          font-size: 20px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #666;
          
          &:hover {
            background: #e0e0e0;
          }
          
          &:active {
            transform: scale(0.95);
          }
        }
      }

      .modal-body {
        flex: 1;
        overflow-y: auto;
        padding: 16px;

        .detail-image-section {
          width: 100%;
          display: flex;
          justify-content: center;
          margin-bottom: 20px;

          .detail-image {
            width: 100%;
            max-width: 300px;
            height: 300px;
            object-fit: contain;
            border-radius: 8px;
          }
        }

        .detail-info-section {
          .detail-price {
            display: flex;
            align-items: baseline;
            gap: 8px;
            margin-bottom: 12px;

            .price-symbol {
              font-size: 16px;
              color: #ff4400;
              font-weight: 600;
            }

            .current-price {
              font-size: 28px;
              font-weight: 700;
              color: #ff4400;
            }

            .original-price {
              font-size: 14px;
              color: #999;
              text-decoration: line-through;
            }
          }

          .detail-title {
            font-size: 18px;
            font-weight: 600;
            color: #333;
            margin-bottom: 8px;
            line-height: 1.4;
          }

          .detail-desc {
            font-size: 14px;
            color: #666;
            margin-bottom: 16px;
            line-height: 1.5;
          }

          .detail-stats {
            display: flex;
            gap: 16px;
            padding: 12px;
            background: #f9f9f9;
            border-radius: 8px;

            .stat {
              font-size: 13px;
              color: #666;
            }
          }
        }
      }

      .modal-footer {
        padding: 16px;
        display: flex;
        gap: 12px;
        border-top: 1px solid #f0f0f0;

        .add-cart-btn,
        .buy-now-btn {
          flex: 1;
          height: 48px;
          border: none;
          border-radius: 24px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .add-cart-btn {
          background: linear-gradient(135deg, #ffa500 0%, #ff8c00 100%);
          color: white;
        }

        .buy-now-btn {
          background: linear-gradient(135deg, #ff4400 0%, #ff6b35 100%);
          color: white;
        }

        .add-cart-btn:active,
        .buy-now-btn:active {
          transform: scale(0.98);
        }
      }
    }
  }
}
</style>
