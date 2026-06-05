class Storage {
  constructor(storageType = 'localStorage') {
    this.storage = storageType === 'sessionStorage' ? sessionStorage : localStorage
  }

  set(key, value, expires = null) {
    try {
      const data = {
        value: typeof value === 'object' ? JSON.stringify(value) : value,
        expires: expires ? Date.now() + expires : null,
        timestamp: Date.now()
      }
      this.storage.setItem(key, JSON.stringify(data))
    } catch (error) {
      console.error('Storage set error:', error)
    }
  }

  get(key) {
    try {
      const item = this.storage.getItem(key)
      if (!item) return null

      const data = JSON.parse(item)

      if (data.expires && Date.now() > data.expires) {
        this.remove(key)
        return null
      }

      try {
        return JSON.parse(data.value)
      } catch {
        return data.value
      }
    } catch (error) {
      console.error('Storage get error:', error)
      return null
    }
  }

  remove(key) {
    this.storage.removeItem(key)
  }

  clear() {
    this.storage.clear()
  }

  has(key) {
    return this.storage.getItem(key) !== null
  }

  keys() {
    return Object.keys(this.storage)
  }
}

const localStorageUtil = new Storage('localStorage')
const sessionStorageUtil = new Storage('sessionStorage')

export { Storage, localStorageUtil, sessionStorageUtil }

export const setLocalStorage = (key, value, expires) => localStorageUtil.set(key, value, expires)
export const getLocalStorage = (key) => localStorageUtil.get(key)
export const removeLocalStorage = (key) => localStorageUtil.remove(key)
export const clearLocalStorage = () => localStorageUtil.clear()
export const hasLocalStorage = (key) => localStorageUtil.has(key)

export const setSessionStorage = (key, value, expires) => sessionStorageUtil.set(key, value, expires)
export const getSessionStorage = (key) => sessionStorageUtil.get(key)
export const removeSessionStorage = (key) => sessionStorageUtil.remove(key)
export const clearSessionStorage = () => sessionStorageUtil.clear()
export const hasSessionStorage = (key) => sessionStorageUtil.has(key)
