<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUser } from '../composables/useUser'
import { aboutData, updateAboutData } from '../data/GuanYuWoShuJu'

const router = useRouter()
const { isLoggedIn, isAdmin } = useUser()

// 表单数据
const formData = ref({
  name: '',
  title: '',
  bio: '',
  skills: ''
})

// 错误信息
const errors = ref({})

// 加载现有数据
onMounted(() => {
  formData.value = {
    name: aboutData.name,
    title: aboutData.title,
    bio: aboutData.bio,
    skills: aboutData.skills.join(', ')
  }
})

// 验证表单
const validateForm = () => {
  errors.value = {}
  
  if (!formData.value.name.trim()) {
    errors.value.name = '姓名不能为空'
  }
  
  if (!formData.value.title.trim()) {
    errors.value.title = '头衔不能为空'
  }
  
  if (!formData.value.bio.trim()) {
    errors.value.bio = '简介不能为空'
  }
  
  if (!formData.value.skills.trim()) {
    errors.value.skills = '技能栈不能为空'
  }
  
  return Object.keys(errors.value).length === 0
}

// 提交表单
const submitForm = () => {
  if (!validateForm()) return
  
  try {
    // 处理技能栈，转换为数组
    const skillsArray = formData.value.skills
      .split(',')
      .map(skill => skill.trim())
      .filter(skill => skill.length > 0)
    
    // 更新数据
    updateAboutData({
      ...formData.value,
      skills: skillsArray
    })
    
    router.push('/about')
  } catch (error) {
    console.error('更新关于我信息失败:', error)
  }
}

// 取消编辑
const cancelEdit = () => {
  router.push('/about')
}
</script>

<template>
  <div class="about-edit-view">
    <h1 class="page-title">编辑关于我</h1>
    
    <div class="form-container">
      <div v-if="!isLoggedIn || !isAdmin" class="permission-denied">
        <p>您没有权限访问此页面，请先登录管理员账号。</p>
        <router-link to="/login" class="login-link">前往登录</router-link>
      </div>
      
      <form v-else @submit.prevent="submitForm" class="about-form">
        <div class="form-group">
          <label for="name">姓名</label>
          <input 
            type="text" 
            id="name" 
            v-model="formData.name"
            placeholder="请输入姓名"
            class="form-input"
          />
          <div v-if="errors.name" class="error-message">{{ errors.name }}</div>
        </div>
        
        <div class="form-group">
          <label for="title">头衔</label>
          <input 
            type="text" 
            id="title" 
            v-model="formData.title"
            placeholder="请输入头衔"
            class="form-input"
          />
          <div v-if="errors.title" class="error-message">{{ errors.title }}</div>
        </div>
        
        <div class="form-group">
          <label for="bio">简介</label>
          <textarea 
            id="bio" 
            v-model="formData.bio"
            placeholder="请输入个人简介"
            class="form-textarea"
            rows="5"
          ></textarea>
          <div v-if="errors.bio" class="error-message">{{ errors.bio }}</div>
        </div>
        
        <div class="form-group">
          <label for="skills">技能栈</label>
          <input 
            type="text" 
            id="skills" 
            v-model="formData.skills"
            placeholder="请输入技能栈，用逗号分隔"
            class="form-input"
          />
          <div v-if="errors.skills" class="error-message">{{ errors.skills }}</div>
          <p class="help-text">示例：HTML5, CSS3, JavaScript, Vue.js</p>
        </div>
        
        <div class="form-actions">
          <button type="button" @click="cancelEdit" class="btn btn-cancel">取消</button>
          <button type="submit" class="btn btn-submit">更新信息</button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.about-edit-view {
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

.permission-denied {
  text-align: center;
  padding: 3rem 0;
}

.permission-denied p {
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 2rem;
}

.login-link {
  display: inline-block;
  padding: 0.8rem 2rem;
  background-color: #42b883;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  font-weight: bold;
  transition: background-color 0.3s;
}

.login-link:hover {
  background-color: #369e6f;
}

.about-form {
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
.form-textarea {
  padding: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  color: #333;
  transition: border-color 0.3s;
}

.form-input:focus,
.form-textarea:focus {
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

.help-text {
  color: #666;
  font-size: 0.85rem;
  margin-top: 0.5rem;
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
  .about-edit-view {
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