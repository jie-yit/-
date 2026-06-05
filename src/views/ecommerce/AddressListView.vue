<template>
  <div class="address-list-view">
    <Header title="收货地址" :showBack="true" />

    <div class="content">
      <div v-if="addresses.length === 0" class="empty-state">
        <el-empty description="暂无收货地址">
          <template #image>
            <div class="empty-icon">📭</div>
          </template>
          <el-button type="primary" @click="goToAdd">添加地址</el-button>
        </el-empty>
      </div>

      <div v-else class="address-list">
        <el-card 
          v-for="address in addresses" 
          :key="address.id"
          class="address-item"
        >
          <div class="address-card-body">
            <div class="address-info">
              <div class="address-top">
                <span class="name">{{ address.name }}</span>
                <span class="phone">{{ address.phone }}</span>
                <el-tag v-if="address.isDefault" type="primary" size="small">默认</el-tag>
              </div>
              <div class="address-detail">
                {{ address.province }}{{ address.city }}{{ address.district }}{{ address.detail }}
              </div>
            </div>
            <div class="address-actions">
              <el-button 
                type="text" 
                :disabled="address.isDefault" 
                @click="setAsDefault(address)"
                :class="{ disabled: address.isDefault }"
              >
                <el-icon><User /></el-icon>
                {{ address.isDefault ? '已默认' : '设为默认' }}
              </el-button>
              <el-button type="text" @click="editAddress(address)">
                <el-icon><Key /></el-icon>
                编辑
              </el-button>
              <el-button type="text" @click="deleteAddress(address)">
                <el-icon><Lock /></el-icon>
                删除
              </el-button>
            </div>
          </div>
        </el-card>
      </div>
    </div>

    <div v-if="addresses.length > 0" class="bottom-add">
      <el-button type="primary" size="large" class="add-new-btn" @click="goToAdd">
        <el-icon><Key /></el-icon>
        新增地址
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAddressesStore } from '@/stores/addresses'
import Header from '@/components/Header.vue'
import { User, Key, Lock } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const addressesStore = useAddressesStore()

const addresses = computed(() => addressesStore.addresses)

onMounted(() => {
  addressesStore.loadAddresses()
})

const goToAdd = () => {
  router.push('/address/add')
}

const selectAddress = (address) => {
  if (route.query.from === 'checkout') {
    router.replace({ name: 'Checkout', query: { addressId: address.id } })
  }
}

const setAsDefault = (address) => {
  if (address.isDefault) return
  addressesStore.setDefaultAddress(address.id)
  ElMessage.success('已设为默认地址')
}

const editAddress = (address) => {
  router.push(`/address/${address.id}/edit`)
}

const deleteAddress = (address) => {
  ElMessageBox.confirm(
    '确定要删除该地址吗？',
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    addressesStore.deleteAddress(address.id)
    ElMessage.success('删除成功')
  }).catch(() => {
    ElMessage.info('已取消操作')
  })
}
</script>

<style lang="scss">
.address-list-view {
  min-height: 100vh;
  background: #f5f7fa;
  padding-bottom: 100px;

  .content {
    padding: 16px;
  }

  .empty-state {
    padding: 40px 20px;
    text-align: center;

    .empty-icon {
      font-size: 80px;
      margin-bottom: 16px;
    }
  }

  .address-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .address-item {
    border-radius: 12px;
    border: none;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

    :deep(.el-card__body) {
      padding: 0;
    }

    .address-card-body {
      padding: 16px;

      .address-info {
        margin-bottom: 12px;

        .address-top {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 8px;

          .name {
            font-size: 16px;
            font-weight: 600;
            color: #1f2937;
          }

          .phone {
            font-size: 15px;
            color: #6b7280;
          }
        }

        .address-detail {
          font-size: 14px;
          color: #6b7280;
          line-height: 1.6;
        }
      }

      .address-actions {
        display: flex;
        gap: 20px;
        padding-top: 12px;
        border-top: 1px solid #f3f4f6;

        :deep(.el-button) {
          font-size: 13px;
          padding: 0;

          &.disabled {
            opacity: 0.4;
            cursor: not-allowed;
          }
        }
      }
    }
  }

  .bottom-add {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    padding: 12px 16px;
    padding-bottom: calc(12px + env(safe-area-inset-bottom));
    background: white;
    box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.06);

    .add-new-btn {
      width: 100%;
      height: 48px;
      font-size: 16px;
      font-weight: 600;
      border-radius: 24px;
      background: linear-gradient(135deg, #ff4400 0%, #ff6b35 100%);
      border: none;
    }
  }
}
</style>