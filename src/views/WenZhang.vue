<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import WenZhangLieBiao from '../components/WenZhangLieBiao.vue'
import posts from '../data/WenZhangShuJu.json'
import { useUser } from '../composables/useUser'

const router = useRouter()
const articles = ref([])
const { isAdmin } = useUser()

onMounted(() => {
  articles.value = posts
})

const goToAddArticle = () => {
  router.push('/articles/upload')
}
</script>

<template>
  <div class="articles-container">
    <h1>文章列表</h1>
    <div class="admin-actions" v-if="isAdmin">
      <button @click="goToAddArticle" class="add-btn">添加文章</button>
    </div>
    <WenZhangLieBiao :articles="articles" />
  </div>
</template>

<style scoped>
.articles-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 20px;
}

.admin-actions {
  text-align: right;
  margin-bottom: 20px;
}

.add-btn {
  background-color: #4CAF50;
  color: white;
  border: none;
  padding: 10px 15px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

.add-btn:hover {
  background-color: #45a049;
}
</style>