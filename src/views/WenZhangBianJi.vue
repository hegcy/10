<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import posts from '../data/WenZhangShuJu.json'
import { useUser } from '../composables/useUser'

const { isAdmin } = useUser()

const route = useRoute()
const router = useRouter()

const formData = ref({
  title: '',
  content: '',
  author: '',
  date: ''
})

const error = ref('')
const articleId = ref(null)

onMounted(() => {
  // 检查是否为管理员，如果不是则重定向到文章列表
  if (!isAdmin.value) {
    router.push('/articles')
    return
  }
  
  const id = parseInt(route.params.id)
  articleId.value = id
  
  const article = posts.find(p => p.id === id)
  if (article) {
    formData.value = { ...article }
  } else {
    router.push('/articles')
  }
})

const submitForm = () => {
  // 表单验证
  if (!formData.value.title.trim()) {
    error.value = '请输入文章标题'
    return
  }
  
  if (!formData.value.content.trim()) {
    error.value = '请输入文章内容'
    return
  }
  
  // 更新文章
  const updatedArticle = {
    id: articleId.value,
    ...formData.value
  }
  
  // 在实际项目中，这里应该调用API来更新文章
  // 由于这是前端演示，我们只在控制台输出
  console.log('更新后的文章:', updatedArticle)
  
  // 返回文章详情
  router.push(`/articles/${articleId.value}`)
}

const goBack = () => {
  router.push(`/articles/${articleId.value}`)
}
</script>

<template>
  <div class="article-edit">
    <h1>编辑文章</h1>
    
    <div class="error" v-if="error">{{ error }}</div>
    
    <form @submit.prevent="submitForm" class="article-form">
      <div class="form-group">
        <label for="title">标题:</label>
        <input 
          type="text" 
          id="title" 
          v-model="formData.title" 
          placeholder="请输入文章标题"
        >
      </div>
      
      <div class="form-group">
        <label for="content">内容:</label>
        <textarea 
          id="content" 
          v-model="formData.content" 
          placeholder="请输入文章内容（支持Markdown格式）"
          rows="20"
        ></textarea>
      </div>
      
      <div class="form-group">
        <label for="author">作者:</label>
        <input 
          type="text" 
          id="author" 
          v-model="formData.author" 
          placeholder="请输入作者名称"
        >
      </div>
      
      <div class="form-group">
        <label for="date">日期:</label>
        <input 
          type="date" 
          id="date" 
          v-model="formData.date"
        >
      </div>
      
      <div class="form-actions">
        <button type="button" @click="goBack" class="cancel-btn">取消</button>
        <button type="submit" class="submit-btn">保存</button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.article-edit {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  color: #333;
  margin-bottom: 20px;
  text-align: center;
}

.error {
  background-color: #ffebee;
  color: #c62828;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 20px;
}

.article-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.form-group label {
  font-weight: bold;
  color: #555;
}

.form-group input,
.form-group textarea {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
}

.form-group textarea {
  resize: vertical;
  font-family: 'Courier New', Courier, monospace;
}

.form-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}

.cancel-btn {
  background-color: #9e9e9e;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

.cancel-btn:hover {
  background-color: #757575;
}

.submit-btn {
  background-color: #2196F3;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

.submit-btn:hover {
  background-color: #0b7dda;
}
</style>