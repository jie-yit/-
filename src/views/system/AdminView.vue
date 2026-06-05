<template>
  <div class="admin-view">
    <Header title="管理员面板" />

    <div class="admin-content">
      <div class="stats-grid">
        <el-card class="stat-card stat-card-clickable" shadow="hover" @click="showUserList = true">
          <div class="stat-icon-wrapper user-icon">
            <el-icon size="32" color="#409EFF"><User /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ userStats.total }}</div>
            <div class="stat-label">总用户数</div>
          </div>
        </el-card>
        <el-card class="stat-card stat-card-clickable" shadow="hover" @click="showOrderList = true">
          <div class="stat-icon-wrapper order-icon">
            <el-icon size="32" color="#67c23a"><ShoppingCart /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ orderStats.total }}</div>
            <div class="stat-label">总订单数</div>
          </div>
        </el-card>
        <el-card class="stat-card stat-card-clickable" shadow="hover" @click="showOrderList = true">
          <div class="stat-icon-wrapper money-icon">
            <el-icon size="32" color="#e6a23c"><Wallet /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">¥{{ orderStats.totalAmount }}</div>
            <div class="stat-label">订单总额</div>
          </div>
        </el-card>
        <el-card class="stat-card stat-card-clickable" shadow="hover" @click="showProductList = true">
          <div class="stat-icon-wrapper product-icon">
            <el-icon size="32" color="#f56c6c"><Box /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ productStats.total }}</div>
            <div class="stat-label">商品总数</div>
          </div>
        </el-card>
      </div>

      <div class="action-section">
        <el-card header="用户管理" class="action-card">
          <div class="action-buttons">
            <el-button type="primary" size="large" class="action-btn" @click="showUserList = true">
              <el-icon><User /></el-icon>
              查看用户列表
            </el-button>
            <el-button type="success" size="large" class="action-btn" @click="addNewUser = true">
              <el-icon><Plus /></el-icon>
              添加用户
            </el-button>
          </div>
        </el-card>

        <el-card header="订单管理" class="action-card">
          <div class="action-buttons">
            <el-button type="primary" size="large" class="action-btn" @click="showOrderList = true">
              <el-icon><List /></el-icon>
              查看所有订单
            </el-button>
            <el-button type="warning" size="large" class="action-btn" @click="showPendingOrders = true">
              <el-icon><Clock /></el-icon>
              待处理订单
            </el-button>
          </div>
        </el-card>

        <el-card header="商品管理" class="action-card">
          <div class="action-buttons">
            <el-button type="primary" size="large" class="action-btn" @click="showProductList = true">
              <el-icon><Box /></el-icon>
              商品列表
            </el-button>
            <el-button type="success" size="large" class="action-btn" @click="addNewProduct = true">
              <el-icon><Plus /></el-icon>
              添加商品
            </el-button>
          </div>
        </el-card>

        <el-card header="系统设置" class="action-card">
          <div class="action-buttons">
            <el-button type="danger" size="large" class="action-btn" @click="clearAllData">
              <el-icon><RefreshLeft /></el-icon>
              重置所有数据
            </el-button>
          </div>
        </el-card>
      </div>
    </div>

    <el-dialog title="用户列表" v-model="showUserList" width="90%" max-width="600px" class="admin-dialog">
      <el-table :data="allUsers" border>
        <el-table-column label="头像">
          <template #default="scope">
            <img :src="scope.row.avatar" class="avatar-img" />
          </template>
        </el-table-column>
        <el-table-column prop="username" label="用户名" />
        <el-table-column prop="email" label="邮箱" />
        <el-table-column prop="role" label="角色">
          <template #default="scope">
            <el-tag :type="scope.row.role === 'admin' ? 'warning' : 'success'">
              {{ scope.row.role === 'admin' ? '管理员' : '普通用户' }}
            </el-tag>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>

    <el-dialog title="订单列表" v-model="showOrderList" width="90%" max-width="800px" class="admin-dialog">
      <el-table :data="allOrders" border>
        <el-table-column prop="id" label="订单号" />
        <el-table-column prop="createdAt" label="创建时间" />
        <el-table-column prop="status" label="状态">
          <template #default="scope">
            <el-tag :type="getStatusType(scope.row.status)">
              {{ getStatusText(scope.row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="totalPrice" label="金额" />
      </el-table>
    </el-dialog>

    <el-dialog title="待处理订单" v-model="showPendingOrders" width="90%" max-width="800px" class="admin-dialog">
      <el-table :data="pendingOrders" border>
        <el-table-column prop="id" label="订单号" />
        <el-table-column prop="createdAt" label="创建时间" />
        <el-table-column prop="status" label="状态">
          <template #default="scope">
            <el-tag :type="getStatusType(scope.row.status)">
              {{ getStatusText(scope.row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="totalPrice" label="金额" />
      </el-table>
    </el-dialog>

    <el-dialog title="添加新用户" v-model="addNewUser" width="90%" max-width="400px" class="admin-dialog">
      <el-form :model="newUser" label-width="80px">
        <el-form-item label="用户名">
          <el-input v-model="newUser.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input v-model="newUser.email" type="email" placeholder="请输入邮箱" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="newUser.password" type="password" placeholder="请输入密码" />
        </el-form-item>
        <el-form-item label="角色">
          <el-select v-model="newUser.role">
            <el-option label="普通用户" value="user" />
            <el-option label="管理员" value="admin" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="addNewUser = false">取消</el-button>
        <el-button type="primary" @click="handleAddUser">添加用户</el-button>
      </template>
    </el-dialog>

    <el-dialog title="商品列表" v-model="showProductList" width="90%" max-width="800px" class="admin-dialog">
      <el-select v-model="productFilter" class="filter-select" style="margin-bottom: 16px;">
        <el-option label="全部" value="all" />
        <el-option label="上架中" value="active" />
        <el-option label="已下架" value="inactive" />
      </el-select>
      <el-table :data="filteredProducts" border>
        <el-table-column label="商品图片">
          <template #default="scope">
            <img :src="scope.row.image" class="product-img" />
          </template>
        </el-table-column>
        <el-table-column prop="name" label="商品名称" />
        <el-table-column prop="price" label="价格" />
        <el-table-column prop="stock" label="库存" />
        <el-table-column prop="status" label="状态">
          <template #default="scope">
            <el-tag :type="scope.row.status === 'active' ? 'success' : 'info'">
              {{ scope.row.status === 'active' ? '上架中' : '已下架' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作">
          <template #default="scope">
            <el-button 
              :type="scope.row.status === 'active' ? 'warning' : 'success'" 
              size="small"
              @click="toggleProductStatus(scope.row)"
            >
              {{ scope.row.status === 'active' ? '下架' : '上架' }}
            </el-button>
            <el-button type="danger" size="small" @click="deleteProduct(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>

    <el-dialog title="添加新商品" v-model="addNewProduct" width="90%" max-width="500px" class="admin-dialog">
      <el-form :model="newProduct" label-width="100px">
        <el-form-item label="商品名称">
          <el-input v-model="newProduct.name" placeholder="请输入商品名称" />
        </el-form-item>
        <el-form-item label="商品描述">
          <el-input v-model="newProduct.description" type="textarea" placeholder="请输入商品描述" />
        </el-form-item>
        <el-form-item label="图片URL">
          <el-input v-model="newProduct.image" placeholder="请输入商品图片链接" />
        </el-form-item>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="价格">
              <el-input v-model="newProduct.price" type="number" placeholder="请输入价格" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="原价">
              <el-input v-model="newProduct.originalPrice" type="number" placeholder="请输入原价" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="库存">
              <el-input v-model="newProduct.stock" type="number" placeholder="请输入库存" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="分类">
              <el-select v-model="newProduct.category">
                <el-option label="电子产品" value="electronics" />
                <el-option label="服装" value="clothing" />
                <el-option label="食品" value="food" />
                <el-option label="图书" value="books" />
                <el-option label="家居" value="home" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="标签">
          <el-input v-model="newProduct.tagsInput" placeholder="多个标签用逗号分隔" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="addNewProduct = false">取消</el-button>
        <el-button type="primary" @click="handleAddProduct">添加商品</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import { useOrdersStore } from '@/stores/orders'
import { products } from '@/data/products'
import { generateId } from '@/utils/helpers'
import Header from '@/components/Header.vue'
import { 
  User, ShoppingCart, Wallet, Box, Plus, List, Clock, RefreshLeft 
} from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const userStore = useUserStore()
const ordersStore = useOrdersStore()

const showUserList = ref(false)
const showOrderList = ref(false)
const showPendingOrders = ref(false)
const showProductList = ref(false)
const addNewUser = ref(false)
const addNewProduct = ref(false)
const productFilter = ref('all')

const newUser = ref({
  username: '',
  email: '',
  password: '',
  role: 'user'
})

const newProduct = ref({
  name: '',
  description: '',
  image: '',
  price: '',
  originalPrice: '',
  stock: '',
  category: 'electronics',
  tagsInput: ''
})

const allUsers = computed(() => userStore.getAllUsers())
const allOrders = computed(() => ordersStore.getAllOrders())
const pendingOrders = computed(() => ordersStore.getOrdersByStatus('pending'))

const userStats = computed(() => ({
  total: allUsers.value.length,
  admin: allUsers.value.filter(u => u.role === 'admin').length,
  normal: allUsers.value.filter(u => u.role === 'user').length
}))

const orderStats = computed(() => {
  const orders = allOrders.value
  return {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    completed: orders.filter(o => o.status === 'completed').length,
    totalAmount: orders.reduce((sum, o) => sum + parseFloat(o.totalPrice.replace('¥', '')), 0).toFixed(2)
  }
})

const productStats = computed(() => ({
  total: products.length,
  active: products.filter(p => p.status === 'active').length,
  inactive: products.filter(p => p.status === 'inactive').length
}))

const filteredProducts = computed(() => {
  if (productFilter.value === 'all') return products
  return products.filter(p => p.status === productFilter.value)
})

const getStatusText = (status) => {
  const statusMap = {
    pending: '待付款',
    paid: '已付款',
    shipped: '已发货',
    completed: '已完成',
    cancelled: '已取消'
  }
  return statusMap[status] || status
}

const getStatusType = (status) => {
  const typeMap = {
    pending: 'warning',
    paid: 'primary',
    shipped: 'info',
    completed: 'success',
    cancelled: 'info'
  }
  return typeMap[status] || 'info'
}

const handleAddUser = () => {
  if (!newUser.value.username || !newUser.value.email || !newUser.value.password) {
    ElMessage.error('请填写完整信息')
    return
  }

  const users = userStore.getAllUsers()
  const newUserObj = {
    id: generateId(),
    ...newUser.value,
    phone: '',
    createdAt: new Date().toISOString(),
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${newUser.value.username}`
  }

  users.push(newUserObj)
  userStore.updateUserInfo(newUserObj)
  
  ElMessage.success('用户添加成功')
  newUser.value = { username: '', email: '', password: '', role: 'user' }
  addNewUser.value = false
}

const handleAddProduct = () => {
  if (!newProduct.value.name || !newProduct.value.price || !newProduct.value.stock) {
    ElMessage.error('请填写商品名称、价格和库存')
    return
  }

  const tags = newProduct.value.tagsInput.split(',').map(t => t.trim()).filter(t => t)

  const newProductObj = {
    id: generateId(),
    name: newProduct.value.name,
    description: newProduct.value.description || '暂无描述',
    image: newProduct.value.image || 'https://via.placeholder.com/200',
    price: `¥${parseFloat(newProduct.value.price).toFixed(2)}`,
    originalPrice: newProduct.value.originalPrice ? `¥${parseFloat(newProduct.value.originalPrice).toFixed(2)}` : null,
    stock: parseInt(newProduct.value.stock),
    category: newProduct.value.category,
    tags: tags.length > 0 ? tags : ['新品'],
    status: 'active',
    sales: 0,
    rating: 4.5
  }

  products.push(newProductObj)
  
  ElMessage.success('商品添加成功')
  newProduct.value = {
    name: '',
    description: '',
    image: '',
    price: '',
    originalPrice: '',
    stock: '',
    category: 'electronics',
    tagsInput: ''
  }
  addNewProduct.value = false
}

const toggleProductStatus = (product) => {
  product.status = product.status === 'active' ? 'inactive' : 'active'
  const statusText = product.status === 'active' ? '上架' : '下架'
  ElMessage.success(`商品 "${product.name}" 已${statusText}`)
}

const deleteProduct = (product) => {
  ElMessageBox.confirm(
    `确定要删除商品 "${product.name}" 吗？`,
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    const index = products.findIndex(p => p.id === product.id)
    if (index > -1) {
      products.splice(index, 1)
      ElMessage.success('商品删除成功')
    }
  }).catch(() => {
    ElMessage.info('已取消删除')
  })
}

const clearAllData = () => {
  ElMessageBox.confirm(
    '确定要重置所有数据吗？这将删除所有用户、订单等信息，仅保留默认管理员账户。',
    '警告',
    {
      confirmButtonText: '确定重置',
      cancelButtonText: '取消',
      type: 'danger'
    }
  ).then(() => {
    localStorage.clear()
    sessionStorage.clear()
    ElMessage.success('数据已重置')
    userStore.restoreFromStorage()
  }).catch(() => {
    ElMessage.info('已取消操作')
  })
}

onMounted(() => {
  ordersStore.loadOrders()
})
</script>

<style lang="scss">
.admin-view {
  min-height: 100vh;
  background: #f5f7fa;
  padding-bottom: 100px;

  .admin-content {
    padding: 20px;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
    margin-bottom: 20px;

    .stat-card {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 20px;

        &.stat-card-clickable {
          cursor: pointer;
          transition: all 0.2s ease;

          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
          }

          &:active {
            transform: translateY(0);
          }
        }

      .stat-icon-wrapper {
        width: 56px;
        height: 56px;
        border-radius: 14px;
        display: flex;
        align-items: center;
        justify-content: center;

        &.user-icon { background: linear-gradient(135deg, #409EFF 0%, #66b1ff 100%); }
        &.order-icon { background: linear-gradient(135deg, #67c23a 0%, #85ce61 100%); }
        &.money-icon { background: linear-gradient(135deg, #e6a23c 0%, #f0c78a 100%); }
        &.product-icon { background: linear-gradient(135deg, #f56c6c 0%, #f89898 100%); }
      }

      .stat-info {
        flex: 1;

        .stat-value {
          font-size: 28px;
          font-weight: 700;
          color: #1f2937;
        }

        .stat-label {
          font-size: 13px;
          color: #6b7280;
        }
      }
    }
  }

  .action-section {
    .action-card {
      margin-bottom: 16px;

      :deep(.el-card__header) {
        font-size: 16px;
        font-weight: 600;
        color: #1f2937;
        border-bottom: 1px solid #e5e7eb;
      }

      .action-buttons {
        display: flex;
        gap: 12px;

        .action-btn {
          flex: 1;
          height: 48px;
          font-size: 15px;
        }
      }
    }
  }

  .admin-dialog {
    :deep(.el-dialog) {
      margin: 20px;
      max-height: calc(100vh - 40px);
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    :deep(.el-dialog__body) {
      flex: 1;
      overflow-y: auto;
      max-height: calc(100vh - 160px);
    }

    :deep(.el-dialog__header) {
      position: sticky;
      top: 0;
      z-index: 10;
      background: white;
    }

    .avatar-img {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      object-fit: cover;
    }

    .product-img {
      width: 50px;
      height: 50px;
      border-radius: 8px;
      object-fit: cover;
    }

    .filter-select {
      width: 150px;
      float: right;
    }
  }
}
</style>