<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import posts from '../data/WenZhangShuJu.json'
import { useUser } from '../composables/useUser'
import * as marked from 'marked'

const route = useRoute()
const router = useRouter()
const article = ref(null)
const { isAdmin } = useUser()

onMounted(() => {
  const id = parseInt(route.params.id)
  article.value = posts.find(post => post.id === id)
  
  if (!article.value) {
    router.push('/articles')
  }
})

// 解析Markdown内容
const parsedContent = computed(() => {
  if (!article.value) return ''
  
  try {
    // 配置marked选项
    const options = {
      // 使用默认渲染器，然后我们将在解析后处理HTML
    }
    
    // 使用marked.parse转换Markdown为HTML字符串
    const html = marked.parse(article.value.content, options)
    
    // 确保返回的是字符串
    let result = typeof html === 'string' ? html : String(html)
    
    // 现在手动处理code块，添加复制按钮功能
    // 查找所有<pre><code>块并添加自定义包装器
    result = result.replace(/<pre><code(?:\s+class="language-(\w+)")?>([\s\S]*?)<\/code><\/pre>/g, (match, language, code) => {
      const lang = language ? language : ''
      const codeId = `code-${Math.random().toString(36).substring(2, 11)}`
      
      // 注意：code已经被marked解析过，不需要再转义
      return `
        <div class="code-block-wrapper">
          <div class="code-header">
            <span class="language">${lang}</span>
            <button class="copy-btn" onclick="copyToClipboard('${codeId}')">复制代码</button>
          </div>
          <pre><code id="${codeId}" class="language-${lang}">${code}</code></pre>
        </div>
      `
    })
    
    return result
  } catch (error) {
    console.error('Markdown解析错误:', error)
    // 返回原始内容作为备用
    return article.value.content
  }
})

// 全局复制函数（因为按钮是通过innerHTML动态生成的）
window.copyToClipboard = (codeId) => {
  const codeElement = document.getElementById(codeId)
  if (codeElement) {
    const code = codeElement.textContent
    navigator.clipboard.writeText(code).then(() => {
      alert('代码已复制到剪贴板！')
    }).catch(err => {
      console.error('复制失败:', err)
    })
  }
}



const goToEdit = () => {
  router.push(`/articles/${article.value.id}/edit`)
}

const goBack = () => {
  router.push('/articles')
}
</script>

<template>
  <div class="article-detail" v-if="article">
    <div class="article-header">
      <h1>{{ article.title }}</h1>
      <div class="article-meta">
        <span>作者: {{ article.author }}</span>
        <span>日期: {{ article.date }}</span>
      </div>
    </div>
    
    <div class="admin-actions" v-if="isAdmin">
      <button @click="goToEdit" class="edit-btn">编辑文章</button>
    </div>
    
    <div class="article-content">
      <div v-html="parsedContent"></div>
    </div>
    
    <div class="article-footer">
      <button @click="goBack" class="back-btn">返回列表</button>
    </div>
  </div>
</template>

<style scoped>
.article-detail {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.article-header {
  margin-bottom: 20px;
}

.article-header h1 {
  color: #333;
  font-size: 2rem;
  margin-bottom: 10px;
}

.article-meta {
  color: #666;
  font-size: 0.9rem;
  display: flex;
  gap: 20px;
}

.admin-actions {
  margin-bottom: 20px;
  text-align: right;
}

.edit-btn {
  background-color: #2196F3;
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.edit-btn:hover {
  background-color: #0b7dda;
}

.article-content {
  background-color: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  line-height: 1.6;
  color: #333;
}

.article-content h1 {
  font-size: 1.8rem;
  margin-top: 20px;
  margin-bottom: 15px;
}

.article-content h2 {
  font-size: 1.5rem;
  margin-top: 20px;
  margin-bottom: 15px;
}

.article-content p {
  margin-bottom: 15px;
}

.article-content code {
  background-color: #e9e9e9;
  padding: 2px 5px;
  border-radius: 3px;
  font-family: 'Courier New', Courier, monospace;
}

.article-content pre {
  background-color: #282c34;
  color: #abb2bf;
  padding: 15px;
  border-radius: 5px;
  overflow-x: auto;
  margin-bottom: 15px;
  margin-top: 0;
}

.code-block-wrapper {
  margin-bottom: 15px;
  border-radius: 5px;
  overflow: hidden;
}

.code-header {
  background-color: #1e1e1e;
  color: #fff;
  padding: 8px 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.language {
  font-size: 14px;
  color: #61afef;
  font-family: 'Courier New', Courier, monospace;
}

.copy-btn {
  background-color: #61afef;
  color: #fff;
  border: none;
  padding: 5px 10px;
  border-radius: 3px;
  cursor: pointer;
  font-size: 12px;
  transition: background-color 0.2s;
}

.copy-btn:hover {
  background-color: #56b6c2;
}

.copy-btn:active {
  background-color: #40a8b7;
}

.article-content pre code {
  background-color: transparent;
  padding: 0;
}

.article-content ul, .article-content ol {
  margin-bottom: 15px;
  padding-left: 25px;
}

.article-content li {
  margin-bottom: 5px;
}

.article-footer {
  margin-top: 30px;
  text-align: center;
}

.back-btn {
  background-color: #9e9e9e;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

.back-btn:hover {
  background-color: #757575;
}
</style>