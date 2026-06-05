# 商品图片资源管理

## 📁 目录结构

```
public/
└── images/
    ├── iPhone 15 Pro Max.png        # iPhone 15 Pro Max
    ├── MacBook Pro 14 英寸.jpg       # MacBook Pro 14英寸
    ├── AirPods Pro 2.png            # AirPods Pro 2
    ├── 智能扫地机器人.jpg            # 智能扫地机器人
    ├── 无线蓝牙耳机.jpg              # 无线蓝牙耳机
    ├── 机械键盘 RGB.jpg             # 机械键盘RGB
    ├── 智能手表.png                 # 智能手表
    ├── 4K 智能电视.webp             # 4K智能电视
    ├── 羽绒服男款.webp              # 羽绒服男款
    ├── 运动鞋跑步鞋.jpg             # 运动鞋跑步鞋
    ├── 护肤品套装.jpg              # 护肤品套装
    ├── 口红礼盒.jpg                # 口红礼盒
    ├── 坚果零食大礼包.png           # 坚果零食大礼包
    ├── 进口牛奶.jpg               # 进口牛奶
    ├── 运动背包.jpg               # 运动背包
    ├── 瑜伽垫.png                 # 瑜伽垫
    ├── 婴儿奶粉.jpg               # 婴儿奶粉
    ├── 儿童玩具.png               # 儿童玩具
    ├── 平板电脑.png               # 平板电脑
    └── 无线鼠标.jpg               # 无线鼠标
```

## 📋 图片-商品映射表

| 商品ID | 商品名称 | 图片文件 | 路径 |
|--------|----------|----------|------|
| 1 | iPhone 15 Pro Max | iPhone 15 Pro Max.png | /images/iPhone 15 Pro Max.png |
| 2 | MacBook Pro 14英寸 | MacBook Pro 14 英寸.jpg | /images/MacBook Pro 14 英寸.jpg |
| 3 | AirPods Pro 2 | AirPods Pro 2.png | /images/AirPods Pro 2.png |
| 4 | 智能扫地机器人 | 智能扫地机器人.jpg | /images/智能扫地机器人.jpg |
| 5 | 无线蓝牙耳机 | 无线蓝牙耳机.jpg | /images/无线蓝牙耳机.jpg |
| 6 | 机械键盘RGB | 机械键盘 RGB.jpg | /images/机械键盘 RGB.jpg |
| 7 | 智能手表 | 智能手表.png | /images/智能手表.png |
| 8 | 4K智能电视 | 4K 智能电视.webp | /images/4K 智能电视.webp |
| 9 | 羽绒服男款 | 羽绒服男款.webp | /images/羽绒服男款.webp |
| 10 | 运动鞋跑步鞋 | 运动鞋跑步鞋.jpg | /images/运动鞋跑步鞋.jpg |
| 11 | 护肤品套装 | 护肤品套装.jpg | /images/护肤品套装.jpg |
| 12 | 口红礼盒 | 口红礼盒.jpg | /images/口红礼盒.jpg |
| 13 | 坚果零食大礼包 | 坚果零食大礼包.png | /images/坚果零食大礼包.png |
| 14 | 进口牛奶 | 进口牛奶.jpg | /images/进口牛奶.jpg |
| 15 | 运动背包 | 运动背包.jpg | /images/运动背包.jpg |
| 16 | 瑜伽垫 | 瑜伽垫.png | /images/瑜伽垫.png |
| 17 | 婴儿奶粉 | 婴儿奶粉.jpg | /images/婴儿奶粉.jpg |
| 18 | 儿童玩具 | 儿童玩具.png | /images/儿童玩具.png |
| 19 | 平板电脑 | 平板电脑.png | /images/平板电脑.png |
| 20 | 无线鼠标 | 无线鼠标.jpg | /images/无线鼠标.jpg |

## 📝 命名规范

### 文件名格式
```
{商品名称}.{扩展名}
```

### 示例
- `iPhone 15 Pro Max.png` - 商品名称为 iPhone 15 Pro Max
- `羽绒服男款.webp` - 商品名称为 羽绒服男款

## 🔄 更新流程

### 1. 添加新商品图片
1. 将图片文件放入 `public/images/` 目录
2. 按照商品名称重命名文件
3. 更新 `src/data/products.js` 中的图片路径
4. 运行 `npm run build` 验证

### 2. 替换现有商品图片
1. 删除旧图片文件
2. 放入新图片文件（保持相同文件名）
3. 刷新浏览器查看效果

### 3. 图片优化建议
- 推荐格式：WebP (兼容性好) / PNG / JPEG
- 推荐尺寸：400x400 像素
- 文件大小：建议 < 100KB
- 保持正方形比例

## ⚠️ 注意事项

1. **图片路径**：在Vue组件中使用 `/images/` 开头的绝对路径
2. **大小写敏感**：Linux服务器上文件名区分大小写
3. **缓存问题**：更换图片后可能需要清除浏览器缓存
4. **文件扩展名**：支持 `.jpg`、`.png`、`.webp` 格式
5. **空格处理**：文件名中的空格需要保留，在URL中会自动编码

## 📊 图片统计

- 总图片数：20个
- 覆盖商品：20个
- 独立图片：20个商品各有独立图片
- 共用图片：0个商品共用图片

## 📋 图片格式说明

当前项目使用的图片格式包括：
- **PNG**：8个文件（适合图标、透明背景）
- **JPG**：10个文件（适合照片）
- **WebP**：2个文件（适合需要更小体积的图片）

## ✅ 完成状态

- ✅ 所有图片文件已按照商品名称正确命名
- ✅ 商品数据中的图片路径已更新
- ✅ 项目构建成功
- ✅ 图片与商品100%匹配
