<script setup>
import { ref } from 'vue'
import TuYa from '../components/TuYa.vue'
</script>

<template>
  <div class="tuya-page">
    <header class="page-header">
      <h1>网页涂鸦项目</h1>
      <p>使用Canvas进行绘画创作</p>
    </header>
    
    <main class="page-content">
      <TuYa />
    </main>
    
    <footer class="page-footer">
      <p>© 2023 网页涂鸦项目</p>
    </footer>
  </div>
</template>

<style scoped>
.tuya-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f5f5f5;
}

.page-header {
  background-color: #333;
  color: white;
  padding: 20px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.page-header h1 {
  margin: 0 0 10px 0;
  font-size: 2rem;
}

.page-header p {
  margin: 0;
  font-size: 1rem;
  opacity: 0.8;
}

.page-content {
  flex: 1;
  padding: 20px;
}

.page-footer {
  background-color: #333;
  color: white;
  padding: 10px;
  text-align: center;
  font-size: 0.9rem;
  opacity: 0.8;
}
</style>