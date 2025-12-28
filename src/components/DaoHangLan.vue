<script setup>
import { useUser } from '../composables/useUser'
import { useRouter } from 'vue-router'

const { isLoggedIn, username, logout, isAdmin } = useUser()
const router = useRouter()

// 处理登出
const handleLogout = () => {
  logout()
  alert('已成功登出！')
  router.push('/')
}
</script>

<template>
  <header class="navbar">
    <div class="container">
      <h1 class="blog-title">
        <router-link to="/">我的博客</router-link>
      </h1>
      <nav class="nav-links">
        <router-link to="/" class="nav-link" active-class="active">首页</router-link>

        <router-link to="/about" class="nav-link" active-class="active">关于我</router-link>
        <router-link to="/minigames" class="nav-link" active-class="active">小游戏</router-link>
        <router-link to="/articles" class="nav-link" active-class="active">文章</router-link>
        <router-link to="/projects" class="nav-link" active-class="active">项目</router-link>
        <router-link to="/advice" class="nav-link" active-class="active">建议</router-link>
        <router-link to="/contact" class="nav-link" active-class="active">联系方式</router-link>
        
        <!-- 登录/登出按钮 -->
        <div class="user-actions">
          <template v-if="isLoggedIn">
            <span class="username">{{ username }}</span>
            <button @click="handleLogout" class="logout-button">登出</button>
          </template>
          <template v-else>
            <router-link to="/login" class="login-button">登录</router-link>
          </template>
        </div>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  background-color: #333;
  color: white;
  padding: 1rem 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.blog-title {
  margin: 0;
  font-size: 1.5rem;
}

.blog-title a {
  color: white;
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 1.5rem;
}

.nav-link {
  color: white;
  text-decoration: none;
  transition: color 0.3s;
}

.nav-link:hover {
  color: #42b883;
}

.nav-link.active {
  color: #42b883;
  font-weight: 600;
  border-bottom: 2px solid #42b883;
}

/* 用户操作样式 */
.user-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-left: auto;
}

.username {
  color: white;
  font-weight: 500;
}

.login-button {
  padding: 0.5rem 1rem;
  background-color: #42b883;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  font-size: 0.875rem;
  transition: background-color 0.3s;
}

.login-button:hover {
  background-color: #339966;
}

.logout-button {
  padding: 0.5rem 1rem;
  background-color: #ff4d4f;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 0.875rem;
  cursor: pointer;
  transition: background-color 0.3s;
}

.logout-button:hover {
  background-color: #ff7875;
}
</style>