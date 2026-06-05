import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { setLocalStorage, getLocalStorage } from '@/utils/storage'
import { generateId } from '@/utils/helpers'

const ADDRESSES_KEY = 'addresses'

export const useAddressesStore = defineStore('addresses', () => {
  const addresses = ref([])

  const loadAddresses = () => {
    const saved = getLocalStorage(ADDRESSES_KEY)
    if (saved) {
      addresses.value = saved
    }
  }

  const saveAddresses = () => {
    setLocalStorage(ADDRESSES_KEY, addresses.value)
  }

  const addAddress = (address) => {
    const newAddress = {
      id: generateId(),
      ...address,
      isDefault: addresses.value.length === 0
    }
    
    if (newAddress.isDefault) {
      addresses.value.forEach(addr => addr.isDefault = false)
    }
    
    addresses.value.push(newAddress)
    saveAddresses()
    return newAddress
  }

  const updateAddress = (addressId, updates) => {
    const index = addresses.value.findIndex(a => a.id === addressId)
    if (index !== -1) {
      if (updates.isDefault) {
        addresses.value.forEach(addr => addr.isDefault = false)
      }
      addresses.value[index] = { ...addresses.value[index], ...updates }
      saveAddresses()
      return addresses.value[index]
    }
    return null
  }

  const deleteAddress = (addressId) => {
    const address = addresses.value.find(a => a.id === addressId)
    if (address && address.isDefault && addresses.value.length > 1) {
      const remaining = addresses.value.filter(a => a.id !== addressId)
      remaining[0].isDefault = true
    }
    addresses.value = addresses.value.filter(a => a.id !== addressId)
    saveAddresses()
  }

  const setDefaultAddress = (addressId) => {
    addresses.value.forEach(addr => {
      addr.isDefault = addr.id === addressId
    })
    saveAddresses()
  }

  const getDefaultAddress = () => {
    return addresses.value.find(a => a.isDefault) || addresses.value[0] || null
  }

  const getUserAddresses = (userId) => {
    return addresses.value.filter(a => a.userId === userId)
  }

  const getAddressById = (addressId) => {
    return addresses.value.find(a => a.id === addressId)
  }

  return {
    addresses,
    loadAddresses,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
    getDefaultAddress,
    getUserAddresses,
    getAddressById
  }
})
