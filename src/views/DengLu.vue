<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUser } from '../composables/useUser'

const router = useRouter()
const { login } = useUser()

// 登录表单数据
const loginForm = ref({
  username: '',
  password: ''
})

// 错误信息
const errorMessage = ref('')

// 处理登录表单提交
const handleLogin = (e) => {
  e.preventDefault()
  
  // 简单的登录验证（实际项目中应该使用更安全的验证方式）
  if (loginForm.value.username === 'hegcy' && loginForm.value.password === '15948726Hgx') {
    // 登录成功，使用useUser中的login函数
    login(loginForm.value.username)
    
    // 显示成功提示
    alert('登录成功！')
    
    // 重定向回之前的页面或首页
    router.push('/')
  } else {
    // 登录失败，显示错误信息
    errorMessage.value = '用户名或密码错误！'
  }
}

// 返回首页
const goBack = () => {
  router.push('/')
}
</script>

<template>
  <div class="login-view">
    <h1 class="page-title">登录</h1>
    
    <div class="login-container">
      <form class="login-form" @submit="handleLogin">
        <div class="form-group">
          <label for="username">用户名</label>
          <input type="text" id="username" v-model="loginForm.username" required placeholder="请输入用户名">
        </div>
        
        <div class="form-group">
          <label for="password">密码</label>
          <input type="password" id="password" v-model="loginForm.password" required placeholder="请输入密码">
        </div>
        
        <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>
        
        <div class="form-actions">
          <button type="button" @click="goBack" class="cancel-button">取消</button>
          <button type="submit" class="login-button">登录</button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.login-view {
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 70vh;
}

.page-title {
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #333;
}

.login-container {
  width: 100%;
  max-width: 400px;
  background-color: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.login-form {
  display: grid;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.form-group label {
  font-weight: 500;
  color: #333;
  font-size: 0.9rem;
}

.form-group input {
  padding: 0.75rem 1rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.3s;
}

.form-group input:focus {
  border-color: #42b883;
}

.error-message {
  color: #ff4d4f;
  font-size: 0.875rem;
  margin-top: -1rem;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 1rem;
}

.cancel-button {
  padding: 0.75rem 1.5rem;
  background-color: #f0f0f0;
  color: #333;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s;
}

.cancel-button:hover {
  background-color: #e0e0e0;
}

.login-button {
  padding: 0.75rem 1.5rem;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s;
}

.login-button:hover {
  background-color: #339966;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .login-container {
    padding: 1.5rem;
  }
  
  .form-actions {
    flex-direction: column;
  }
  
  .cancel-button,
  .login-button {
    width: 100%;
  }
}
</style>