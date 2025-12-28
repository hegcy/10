<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUser } from '../composables/useUser'
import { aboutData } from '../data/GuanYuWoShuJu'

const router = useRouter()
const { isAdmin } = useUser()

// 跳转到编辑页面
const goToEdit = () => {
  router.push('/about/edit')
}
</script>

<template>
  <div class="about-view">
    <h1 class="page-title">关于我</h1>
    
    <div class="about-container">
      <!-- 管理员编辑按钮 -->
      <div v-if="isAdmin" class="admin-actions">
        <button @click="goToEdit" class="edit-about-btn">编辑关于我</button>
      </div>
      
      <div class="about-header">
        <div class="avatar">
          <div class="avatar-placeholder">
            <span>{{ aboutData.name.charAt(0) }}</span>
          </div>
        </div>
        <div class="personal-info">
          <h2>{{ aboutData.name }}</h2>
          <p class="title">{{ aboutData.title }}</p>
          <p class="bio">{{ aboutData.bio }}</p>
        </div>
      </div>
      
      <div class="about-content">
        <div class="skills-section">
          <h3>技能栈</h3>
          <div class="skills-container">
            <div 
              v-for="(skill, index) in aboutData.skills" 
              :key="index"
              class="skill-tag"
            >
              {{ skill }}
            </div>
          </div>
        </div>
        
        <div class="blog-info">
          <h3>关于博客</h3>
          <p>
            这是我的个人技术博客，用于分享前端开发、编程技巧、学习经验等内容。
            希望通过这个博客与更多志同道合的开发者交流，共同成长。
          </p>
          <p>
            博客使用 Vue 3 + Vite 构建，采用了响应式设计，适配各种设备。
            后续会持续更新更多优质内容，欢迎关注！
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.about-view {
  margin-top: 2rem;
}

.page-title {
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #333;
}

.about-container {
  max-width: 800px;
  margin: 0 auto;
}

.about-header {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid #e0e0e0;
}

.avatar {
  width: 120px;
  height: 120px;
}

.avatar-placeholder {
  width: 100%;
  height: 100%;
  background-color: #42b883;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  color: white;
  font-weight: bold;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.personal-info h2 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.title {
  color: #666;
  font-size: 1.1rem;
  margin-bottom: 1rem;
}

.bio {
  color: #555;
  line-height: 1.7;
  font-size: 1.1rem;
}

.about-content {
  display: grid;
  gap: 2rem;
}

.skills-section, .social-section, .blog-info {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
}

.skills-section h3, .social-section h3, .blog-info h3 {
  font-size: 1.3rem;
  margin-bottom: 1.5rem;
  color: #333;
}

.skills-container {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.skill-tag {
  background-color: #f0f0f0;
  color: #333;
  padding: 0.6rem 1.2rem;
  border-radius: 20px;
  font-size: 0.95rem;
  transition: all 0.3s;
}

.skill-tag:hover {
  background-color: #42b883;
  color: white;
  transform: translateY(-2px);
}

.social-links {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.social-link {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background-color: #f5f5f5;
  border-radius: 8px;
  text-decoration: none;
  color: #333;
  transition: all 0.3s;
}

.social-link:hover {
  background-color: #42b883;
  color: white;
  transform: translateX(5px);
}

.social-link .icon {
  font-size: 1.5rem;
  width: 30px;
  text-align: center;
}

.social-link .name {
  font-size: 1rem;
}

.blog-info p {
  color: #555;
  line-height: 1.7;
  margin-bottom: 1rem;
}

/* 管理员操作按钮样式 */
.admin-actions {
  margin-bottom: 2rem;
  text-align: right;
}

.edit-about-btn {
  padding: 0.8rem 1.5rem;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s;
}

.edit-about-btn:hover {
  background-color: #369e6f;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .about-header {
    flex-direction: column;
    text-align: center;
  }
  
  .skills-container {
    justify-content: center;
  }
  
  .social-links {
    align-items: center;
  }
  
  .social-link {
    width: 100%;
    max-width: 300px;
  }
}
</style>