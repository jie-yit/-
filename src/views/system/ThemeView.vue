<template>
  <div class="theme-view">
    <div class="container">
      <h2 class="page-title">主题设置</h2>

      <div class="theme-preview-section">
        <div class="preview-container" :class="`theme-${selectedTheme}`">
          <div class="preview-header">
            <h3>预览效果</h3>
          </div>
          <div class="preview-content">
            <p>这是主题预览内容，您可以在这里看到不同主题的效果。</p>
            <button class="btn btn-primary preview-btn">主要按钮</button>
            <button class="btn btn-secondary preview-btn">次要按钮</button>
          </div>
        </div>
      </div>

      <div class="theme-options-section">
        <h3 class="section-title">主题选择</h3>
        
        <div class="theme-grid">
          <div 
            v-for="theme in availableThemes" 
            :key="theme.value"
            class="theme-card"
            :class="{ active: selectedTheme === theme.value }"
            @click="selectTheme(theme.value)"
          >
            <div class="theme-colors">
              <div class="theme-primary" :style="{ backgroundColor: theme.colors.primary }"></div>
              <div class="theme-secondary" :style="{ backgroundColor: theme.colors.secondary }"></div>
              <div class="theme-background" :style="{ backgroundColor: theme.colors.background }"></div>
            </div>
            <h4 class="theme-name">{{ theme.name }}</h4>
          </div>
        </div>

        <div class="custom-theme-section" v-if="selectedTheme === 'custom'">
          <h4>自定义主题</h4>
          <div class="color-pickers">
            <div class="color-picker-item">
              <label>主色调</label>
              <input 
                type="color" 
                v-model="customColors.primary"
                class="color-input"
              />
            </div>
            <div class="color-picker-item">
              <label>次要色</label>
              <input 
                type="color" 
                v-model="customColors.secondary"
                class="color-input"
              />
            </div>
            <div class="color-picker-item">
              <label>背景色</label>
              <input 
                type="color" 
                v-model="customColors.background"
                class="color-input"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="theme-actions">
        <button 
          @click="applyTheme" 
          class="btn btn-primary apply-btn"
          :disabled="!hasChanges"
        >
          应用主题
        </button>
        <button 
          @click="resetTheme" 
          class="btn btn-secondary reset-btn"
        >
          恢复默认
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

// 可用主题
const availableThemes = ref([
  {
    value: 'light',
    name: '浅色主题',
    colors: {
      primary: '#409EFF',
      secondary: '#67C23A',
      background: '#f5f5f5'
    }
  },
  {
    value: 'dark',
    name: '深色主题',
    colors: {
      primary: '#409EFF',
      secondary: '#67C23A',
      background: '#1a1a1a'
    }
  },
  {
    value: 'blue',
    name: '蓝色主题',
    colors: {
      primary: '#1890FF',
      secondary: '#52C41A',
      background: '#f0f9ff'
    }
  },
  {
    value: 'green',
    name: '绿色主题',
    colors: {
      primary: '#52C41A',
      secondary: '#FA8C16',
      background: '#f6ffed'
    }
  },
  {
    value: 'custom',
    name: '自定义',
    colors: {
      primary: '#409EFF',
      secondary: '#67C23A',
      background: '#f5f5f5'
    }
  }
])

// 当前选中的主题
const selectedTheme = ref('light')
const customColors = ref({
  primary: '#409EFF',
  secondary: '#67C23A',
  background: '#f5f5f5'
})

// 原始值用于比较变化
const originalTheme = ref('light')
const originalCustomColors = ref({ ...customColors.value })

onMounted(() => {
  // 从 localStorage 加载保存的主题
  const savedTheme = localStorage.getItem('app_theme')
  const savedCustomColors = localStorage.getItem('custom_theme_colors')
  
  if (savedTheme) {
    selectedTheme.value = savedTheme
    originalTheme.value = savedTheme
    
    if (savedTheme === 'custom' && savedCustomColors) {
      customColors.value = JSON.parse(savedCustomColors)
      originalCustomColors.value = { ...customColors.value }
    }
  }
})

// 检查是否有更改
const hasChanges = computed(() => {
  if (selectedTheme.value !== originalTheme.value) {
    return true
  }
  
  if (selectedTheme.value === 'custom') {
    return (
      customColors.value.primary !== originalCustomColors.value.primary ||
      customColors.value.secondary !== originalCustomColors.value.secondary ||
      customColors.value.background !== originalCustomColors.value.background
    )
  }
  
  return false
})

// 选择主题
const selectTheme = (themeValue) => {
  selectedTheme.value = themeValue
  
  // 如果选择自定义主题，加载当前自定义颜色
  if (themeValue === 'custom') {
    // 自定义颜色已经在 customColors 中
  }
}

// 应用主题
const applyTheme = () => {
  // 保存到 localStorage
  localStorage.setItem('app_theme', selectedTheme.value)
  
  if (selectedTheme.value === 'custom') {
    localStorage.setItem('custom_theme_colors', JSON.stringify(customColors.value))
  }
  
  // 应用主题到页面
  applyThemeToDocument()
  
  // 更新原始值
  originalTheme.value = selectedTheme.value
  if (selectedTheme.value === 'custom') {
    originalCustomColors.value = { ...customColors.value }
  }
  
  alert('主题已应用！')
}

// 恢复默认主题
const resetTheme = () => {
  selectedTheme.value = 'light'
  customColors.value = {
    primary: '#409EFF',
    secondary: '#67C23A',
    background: '#f5f5f5'
  }
  originalTheme.value = 'light'
  originalCustomColors.value = { ...customColors.value }
  
  // 清除 localStorage 中的自定义设置
  localStorage.removeItem('app_theme')
  localStorage.removeItem('custom_theme_colors')
  
  // 应用默认主题
  document.body.className = 'theme-light'
  
  alert('已恢复默认主题！')
}

// 应用主题到文档
const applyThemeToDocument = () => {
  document.body.className = `theme-${selectedTheme.value}`
  
  if (selectedTheme.value === 'custom') {
    // 应用自定义 CSS 变量
    document.documentElement.style.setProperty('--primary-color', customColors.value.primary)
    document.documentElement.style.setProperty('--secondary-color', customColors.value.secondary)
    document.documentElement.style.setProperty('--bg-color', customColors.value.background)
  }
}
</script>

<style scoped lang="scss">
@import "@/styles/mixins.scss";
.theme-view {
  padding: 20px 0;
  
  .page-title {
    font-size: 24px;
    color: $text-color;
    margin-bottom: 32px;
    text-align: center;
  }
  
  .theme-preview-section {
    margin-bottom: 32px;
    
    .preview-container {
      @include card-style;
      padding: 24px;
      
      &.theme-light {
        background-color: #f5f5f5;
        color: #333333;
      }
      
      &.theme-dark {
        background-color: #1a1a1a;
        color: #ffffff;
      }
      
      &.theme-blue {
        background-color: #f0f9ff;
        color: #333333;
      }
      
      &.theme-green {
        background-color: #f6ffed;
        color: #333333;
      }
      
      &.theme-custom {
        /* 自定义主题通过 CSS 变量应用 */
        background-color: var(--bg-color, #f5f5f5);
        color: var(--text-color, #333333);
      }
      
      .preview-header {
        margin-bottom: 16px;
        
        h3 {
          margin: 0;
          color: inherit;
        }
      }
      
      .preview-content {
        p {
          margin-bottom: 16px;
          color: inherit;
        }
        
        .preview-btn {
          margin-right: 8px;
          margin-bottom: 8px;
        }
      }
    }
  }
  
  .theme-options-section {
    .section-title {
      font-size: 18px;
      color: $text-color;
      margin-bottom: 24px;
      text-align: center;
    }
    
    .theme-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
      
      .theme-card {
        @include card-style;
        cursor: pointer;
        transition: all 0.2s ease;
        text-align: center;
        
        &:hover {
          transform: translateY(-2px);
          box-shadow: $shadow-lg;
        }
        
        &.active {
          border: 2px solid $primary-color;
          transform: translateY(-2px);
        }
        
        .theme-colors {
          display: flex;
          height: 60px;
          margin-bottom: 12px;
          border-radius: 8px;
          overflow: hidden;
          
          .theme-primary,
          .theme-secondary,
          .theme-background {
            flex: 1;
          }
        }
        
        .theme-name {
          margin: 0;
          color: $text-color;
          font-size: 14px;
        }
      }
    }
    
    .custom-theme-section {
      @include card-style;
      padding: 20px;
      
      h4 {
        margin: 0 0 16px 0;
        color: $text-color;
        text-align: center;
      }
      
      .color-pickers {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 16px;
        
        .color-picker-item {
          display: flex;
          flex-direction: column;
          
          label {
            margin-bottom: 8px;
            color: $text-color;
            font-weight: 600;
          }
          
          .color-input {
            width: 100%;
            height: 40px;
            border: none;
            border-radius: 8px;
            cursor: pointer;
          }
        }
      }
    }
  }
  
  .theme-actions {
    display: flex;
    gap: 16px;
    justify-content: center;
    margin-top: 32px;
    
    @include respond-to(sm) {
      flex-direction: column;
    }
    
    .apply-btn,
    .reset-btn {
      padding: 12px 24px;
      font-size: 16px;
    }
  }
}
</style>