<script setup>
</script>

<template>
  <footer class="footer">
    <div class="container">
      <!-- 快捷方式部分 -->
      <div class="footer-links">
        <router-link to="/" class="footer-link">首页</router-link>
        <router-link to="/categories" class="footer-link">分类</router-link>
        <router-link to="/games" class="footer-link">游戏</router-link>
        <router-link to="/projects" class="footer-link">项目</router-link>
        <router-link to="/about" class="footer-link">关于我</router-link>
        <router-link to="/advice" class="footer-link">建议</router-link>
        <router-link to="/contact" class="footer-link">联系方式</router-link>
      </div>
      
      <p>&copy; {{ new Date().getFullYear() }} 何广鑫的博客. 保留所有权利.</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background-color: #333;
  color: white;
  text-align: center;
  padding: 2rem 0;
  margin-top: 2rem;
}

.footer-links {
  margin-bottom: 1.5rem;
}

.footer-link {
  color: #ddd;
  text-decoration: none;
  margin: 0 1rem;
  font-size: 0.9rem;
  transition: color 0.3s;
}

.footer-link:hover {
  color: white;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .footer-link {
    display: inline-block;
    margin: 0.5rem 0.5rem;
  }
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}
</style>