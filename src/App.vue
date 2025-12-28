<script setup>
import DaoHangLan from './components/DaoHangLan.vue'
import YeJiao from './components/YeJiao.vue'
</script>

<template>
  <div class="app">
    <DaoHangLan />
    <main class="main-content">
      <div class="container">
        <router-view />
      </div>
    </main>
    <YeJiao />
  </div>
</template>

<style scoped>
.main-content {
  padding: 2rem 0;
  min-height: calc(100vh - 180px);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.page-title {
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #333;
}
</style>
