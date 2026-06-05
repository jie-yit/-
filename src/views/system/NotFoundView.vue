<template>
  <div class="not-found-view">
    <div class="container">
      <h1>404 - 页面未找到</h1>
      <p>抱歉，您访问的页面不存在。</p>
      <router-link to="/" class="btn btn-primary">返回首页</router-link>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.not-found-view {
  padding: 60px 20px;
  text-align: center;
}

.not-found-view h1 {
  font-size: 32px;
  margin-bottom: 16px;
  color: #333;
}

.not-found-view p {
  font-size: 18px;
  color: #666;
  margin-bottom: 24px;
}
</style>