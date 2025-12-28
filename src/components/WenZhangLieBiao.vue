<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  articles: {
    type: Array,
    required: true
  }
})

const router = useRouter()

const sortedArticles = computed(() => {
  return [...props.articles].sort((a, b) => {
    return new Date(b.date) - new Date(a.date)
  })
})

const goToArticle = (id) => {
  router.push(`/articles/${id}`)
}
</script>

<template>
  <div class="article-list">
    <div 
      v-for="article in sortedArticles" 
      :key="article.id" 
      class="article-item"
      @click="goToArticle(article.id)"
    >
      <h2 class="article-title">{{ article.title }}</h2>
      <div class="article-meta">
        <span class="author">{{ article.author }}</span>
        <span class="date">{{ article.date }}</span>
      </div>
      <div class="article-excerpt">
        {{ article.content.replace(/\#+/g, '').replace(/\n/g, ' ').substring(0, 100) }}...
      </div>
    </div>
    
    <div v-if="sortedArticles.length === 0" class="no-articles">
      暂无文章
    </div>
  </div>
</template>

<style scoped>
.article-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.article-item {
  background-color: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
  cursor: pointer;
  transition: box-shadow 0.3s ease;
}

.article-item:hover {
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.article-title {
  color: #333;
  font-size: 1.5rem;
  margin-bottom: 10px;
}

.article-meta {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 15px;
  display: flex;
  gap: 20px;
}

.article-excerpt {
  color: #555;
  line-height: 1.5;
}

.no-articles {
  text-align: center;
  color: #888;
  padding: 50px 0;
}
</style>