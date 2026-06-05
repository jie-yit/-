export const categories = [
  { id: '1', name: '手机数码', icon: '📱' },
  { id: '2', name: '电脑办公', icon: '💻' },
  { id: '3', name: '家居家电', icon: '🏠' },
  { id: '4', name: '服饰鞋包', icon: '👔' },
  { id: '5', name: '美妆护肤', icon: '💄' },
  { id: '6', name: '食品生鲜', icon: '🍎' },
  { id: '7', name: '运动户外', icon: '⚽' },
  { id: '8', name: '母婴用品', icon: '🍼' }
]

export const products = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    desc: 'A17 Pro芯片，钛金属设计，专业相机系统',
    price: 9999,
    originalPrice: 10999,
    image: '/images/iPhone 15 Pro Max.png',
    categoryId: '1',
    sales: 12580,
    rating: 4.9,
    stock: 256
  },
  {
    id: '2',
    name: 'MacBook Pro 14英寸',
    desc: 'M3 Pro芯片，Liquid Retina XDR显示屏',
    price: 14999,
    originalPrice: 15999,
    image: '/images/MacBook Pro 14 英寸.jpg',
    categoryId: '2',
    sales: 5620,
    rating: 4.8,
    stock: 128
  },
  {
    id: '3',
    name: 'AirPods Pro 2',
    desc: '主动降噪，个性化空间音频',
    price: 1899,
    originalPrice: 1999,
    image: '/images/AirPods Pro 2.png',
    categoryId: '1',
    sales: 18920,
    rating: 4.7,
    stock: 512
  },
  {
    id: '4',
    name: '智能扫地机器人',
    desc: '激光导航，自动集尘，APP控制',
    price: 2999,
    originalPrice: 3499,
    image: '/images/智能扫地机器人.jpg',
    categoryId: '3',
    sales: 8650,
    rating: 4.6,
    stock: 196
  },
  {
    id: '5',
    name: '无线蓝牙耳机',
    desc: '40小时续航，Hi-Fi音质',
    price: 599,
    originalPrice: 799,
    image: '/images/无线蓝牙耳机.jpg',
    categoryId: '1',
    sales: 23450,
    rating: 4.5,
    stock: 888
  },
  {
    id: '6',
    name: '机械键盘RGB',
    desc: '热插拔轴体，全键无冲，RGB背光',
    price: 499,
    originalPrice: 699,
    image: '/images/机械键盘 RGB.jpg',
    categoryId: '2',
    sales: 6780,
    rating: 4.7,
    stock: 342
  },
  {
    id: '7',
    name: '智能手表',
    desc: '健康监测，运动追踪，长续航',
    price: 1299,
    originalPrice: 1599,
    image: '/images/智能手表.png',
    categoryId: '1',
    sales: 15680,
    rating: 4.8,
    stock: 423
  },
  {
    id: '8',
    name: '4K智能电视',
    desc: '55英寸，HDR10，语音控制',
    price: 3999,
    originalPrice: 4999,
    image: '/images/4K 智能电视.webp',
    categoryId: '3',
    sales: 4320,
    rating: 4.6,
    stock: 89
  },
  {
    id: '9',
    name: '羽绒服男款',
    desc: '90%白鸭绒，防风保暖',
    price: 899,
    originalPrice: 1299,
    image: '/images/羽绒服男款.webp',
    categoryId: '4',
    sales: 9870,
    rating: 4.5,
    stock: 567
  },
  {
    id: '10',
    name: '运动鞋跑步鞋',
    desc: '透气网面，缓震科技，轻便舒适',
    price: 599,
    originalPrice: 799,
    image: '/images/运动鞋跑步鞋.jpg',
    categoryId: '4',
    sales: 14560,
    rating: 4.7,
    stock: 723
  },
  {
    id: '11',
    name: '护肤品套装',
    desc: '保湿补水，紧致修护，礼盒装',
    price: 699,
    originalPrice: 999,
    image: '/images/护肤品套装.jpg',
    categoryId: '5',
    sales: 11230,
    rating: 4.8,
    stock: 445
  },
  {
    id: '12',
    name: '口红礼盒',
    desc: '多色套装，持久显色，滋润不拔干',
    price: 399,
    originalPrice: 599,
    image: '/images/口红礼盒.jpg',
    categoryId: '5',
    sales: 17890,
    rating: 4.6,
    stock: 678
  },
  {
    id: '13',
    name: '坚果零食大礼包',
    desc: '混合坚果，营养健康，送礼佳品',
    price: 168,
    originalPrice: 258,
    image: '/images/坚果零食大礼包.png',
    categoryId: '6',
    sales: 32450,
    rating: 4.9,
    stock: 1200
  },
  {
    id: '14',
    name: '进口牛奶',
    desc: '澳洲奶源，全脂高钙，1L*6盒',
    price: 89,
    originalPrice: 129,
    image: '/images/进口牛奶.jpg',
    categoryId: '6',
    sales: 28900,
    rating: 4.7,
    stock: 2000
  },
  {
    id: '15',
    name: '运动背包',
    desc: '大容量，防水面料，多功能分区',
    price: 299,
    originalPrice: 399,
    image: '/images/运动背包.jpg',
    categoryId: '7',
    sales: 7890,
    rating: 4.5,
    stock: 334
  },
  {
    id: '16',
    name: '瑜伽垫',
    desc: 'TPE材质，防滑耐用，加厚加宽',
    price: 129,
    originalPrice: 199,
    image: '/images/瑜伽垫.png',
    categoryId: '7',
    sales: 15340,
    rating: 4.6,
    stock: 876
  },
  {
    id: '17',
    name: '婴儿奶粉',
    desc: '进口奶源，接近母乳，易吸收',
    price: 299,
    originalPrice: 399,
    image: '/images/婴儿奶粉.jpg',
    categoryId: '8',
    sales: 21560,
    rating: 4.9,
    stock: 567
  },
  {
    id: '18',
    name: '儿童玩具',
    desc: '益智积木，安全材质，启蒙教育',
    price: 168,
    originalPrice: 258,
    image: '/images/儿童玩具.png',
    categoryId: '8',
    sales: 18900,
    rating: 4.7,
    stock: 789
  },
  {
    id: '19',
    name: '平板电脑',
    desc: '10.9英寸，M2芯片，支持Apple Pencil',
    price: 5999,
    originalPrice: 6499,
    image: '/images/平板电脑.png',
    categoryId: '1',
    sales: 9870,
    rating: 4.8,
    stock: 234
  },
  {
    id: '20',
    name: '无线鼠标',
    desc: '静音按键，多设备切换，长续航',
    price: 129,
    originalPrice: 199,
    image: '/images/无线鼠标.jpg',
    categoryId: '2',
    sales: 16540,
    rating: 4.5,
    stock: 654
  }
]

export const getProductsByCategory = (categoryId) => {
  if (!categoryId) return products
  return products.filter(p => p.categoryId === categoryId)
}

export const getProductById = (id) => {
  return products.find(p => p.id === id)
}

export const searchProducts = (keyword) => {
  if (!keyword) return products
  const lowerKeyword = keyword.toLowerCase()
  return products.filter(p => 
    p.name.toLowerCase().includes(lowerKeyword) ||
    p.desc.toLowerCase().includes(lowerKeyword)
  )
}

export const getHotProducts = () => {
  return [...products].sort((a, b) => b.sales - a.sales).slice(0, 8)
}

export const getNewProducts = () => {
  return [...products].reverse().slice(0, 6)
}