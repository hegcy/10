<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUser } from '../composables/useUser'
import { projects, updateProject } from '../data/XiangMuShuJu'

const router = useRouter()
const route = useRoute()
const { isLoggedIn, username, isAdmin } = useUser()

// 获取项目ID
const projectId = computed(() => parseInt(route.params.id))

// 表单数据
const formData = ref({
  name: '',
  category: '',
  technology: '',
  description: '',
  link: '#',
  status: '已完成'
})

// 错误信息
const errors = ref({})

// 项目是否存在
const projectExists = ref(true)

// 加载项目数据
onMounted(() => {
  const project = projects.find(p => p.id === projectId.value)
  if (project) {
    formData.value = { ...project }
  } else {
    projectExists.value = false
  }
})

// 验证表单
const validateForm = () => {
  errors.value = {}
  
  if (!formData.value.name.trim()) {
    errors.value.name = '项目名称不能为空'
  }
  
  if (!formData.value.category.trim()) {
    errors.value.category = '项目分类不能为空'
  }
  
  if (!formData.value.technology.trim()) {
    errors.value.technology = '技术栈不能为空'
  }
  
  if (!formData.value.description.trim()) {
    errors.value.description = '项目描述不能为空'
  }
  
  return Object.keys(errors.value).length === 0
}

// 提交表单
const submitForm = () => {
  if (!validateForm()) return
  
  try {
    updateProject(projectId.value, formData.value)
    router.push('/xiangmu')
  } catch (error) {
    console.error('更新项目失败:', error)
  }
}

// 取消编辑
const cancelEdit = () => {
  router.push('/xiangmu')
}
</script>

<template>
  <div class="project-form-view">
    <h1 class="page-title">编辑项目</h1>
    
    <div class="form-container">
      <!-- 权限验证 -->
      <div v-if="!isLoggedIn || !isAdmin" class="permission-denied">
        <p>您没有权限访问此页面，请先登录管理员账号。</p>
        <router-link to="/denglu" class="login-link">前往登录</router-link>
      </div>
      
      <!-- 项目不存在 -->
      <div v-else-if="!projectExists" class="not-found">
        <p>未找到该项目。</p>
        <router-link to="/xiangmu" class="back-link">返回项目列表</router-link>
      </div>
      
      <!-- 编辑表单 -->
      <form v-else @submit.prevent="submitForm" class="project-form">
        <div class="form-group">
          <label for="name">项目名称</label>
          <input 
            type="text" 
            id="name" 
            v-model="formData.name"
            placeholder="请输入项目名称"
            class="form-input"
          />
          <div v-if="errors.name" class="error-message">{{ errors.name }}</div>
        </div>
        
        <div class="form-group">
          <label for="category">项目分类</label>
          <input 
            type="text" 
            id="category" 
            v-model="formData.category"
            placeholder="请输入项目分类"
            class="form-input"
          />
          <div v-if="errors.category" class="error-message">{{ errors.category }}</div>
        </div>
        
        <div class="form-group">
          <label for="technology">技术栈</label>
          <input 
            type="text" 
            id="technology" 
            v-model="formData.technology"
            placeholder="请输入技术栈"
            class="form-input"
          />
          <div v-if="errors.technology" class="error-message">{{ errors.technology }}</div>
        </div>
        
        <div class="form-group">
          <label for="description">项目描述</label>
          <textarea 
            id="description" 
            v-model="formData.description"
            placeholder="请输入项目描述"
            class="form-textarea"
            rows="5"
          ></textarea>
          <div v-if="errors.description" class="error-message">{{ errors.description }}</div>
        </div>
        
        <div class="form-group">
          <label for="link">项目链接</label>
          <input 
            type="url" 
            id="link" 
            v-model="formData.link"
            placeholder="请输入项目链接"
            class="form-input"
          />
        </div>
        
        <div class="form-group">
          <label for="status">项目状态</label>
          <select 
            id="status" 
            v-model="formData.status"
            class="form-select"
          >
            <option value="已完成">已完成</option>
            <option value="开发中">开发中</option>
          </select>
        </div>
        
        <div class="form-actions">
          <button type="button" @click="cancelEdit" class="btn btn-cancel">取消</button>
          <button type="submit" class="btn btn-submit">更新项目</button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.project-form-view {
  margin-top: 2rem;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
  padding: 0 2rem;
}

.page-title {
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #333;
  text-align: center;
}

.form-container {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
}

.permission-denied,
.not-found {
  text-align: center;
  padding: 3rem 0;
}

.permission-denied p,
.not-found p {
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 2rem;
}

.login-link,
.back-link {
  display: inline-block;
  padding: 0.8rem 2rem;
  background-color: #42b883;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  font-weight: bold;
  transition: background-color 0.3s;
}

.login-link:hover,
.back-link:hover {
  background-color: #369e6f;
}

.project-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-weight: bold;
  color: #333;
  font-size: 1rem;
}

.form-input,
.form-textarea,
.form-select {
  padding: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  color: #333;
  transition: border-color 0.3s;
}

.form-input:focus,
.form-textarea:focus,
.form-select:focus {
  outline: none;
  border-color: #42b883;
}

.form-textarea {
  resize: vertical;
  min-height: 120px;
}

.error-message {
  color: #e74c3c;
  font-size: 0.85rem;
  margin-top: 0.25rem;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 2rem;
}

.btn {
  padding: 0.8rem 2rem;
  border: none;
  border-radius: 4px;
  font-weight: bold;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s;
}

.btn-cancel {
  background-color: #95a5a6;
  color: white;
}

.btn-cancel:hover {
  background-color: #7f8c8d;
}

.btn-submit {
  background-color: #42b883;
  color: white;
}

.btn-submit:hover {
  background-color: #369e6f;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .project-form-view {
    padding: 0 1rem;
  }
  
  .form-actions {
    flex-direction: column;
  }
  
  .btn {
    width: 100%;
  }
}
</style>