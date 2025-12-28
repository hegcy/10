<script setup>
import { ref, onMounted } from 'vue'
import { useUser } from '../composables/useUser'
import { projects } from '../data/XiangMuShuJu'

const { isAdmin } = useUser()
const projectsData = ref({
  title: "个人项目",
  description: "这里展示了我完成的一些个人项目和作品。",
  projects: projects
})
</script>

<template>
  <div class="projects-view">
    <h1 class="page-title">{{ projectsData.title }}</h1>
    
    <div class="projects-container">
      <div class="projects-description">
        <p>{{ projectsData.description }}</p>
      </div>
      
      <!-- 管理员操作按钮 -->
      <div v-if="isAdmin" class="admin-actions">
        <router-link to="/projects/add" class="add-project-btn">添加项目</router-link>
      </div>
      
      <div class="projects-list">
        <div 
          v-for="project in projectsData.projects" 
          :key="project.id"
          class="project-card"
        >
          <div class="project-header">
            <h3 class="project-name">{{ project.name }}</h3>
            <span class="project-status" :class="project.status === '已完成' ? 'status-completed' : 'status-progress'">{{ project.status }}</span>
          </div>
          <div class="project-meta">
            <span class="project-category">{{ project.category }}</span>
            <span class="project-technology">{{ project.technology }}</span>
          </div>
          <p class="project-description">{{ project.description }}</p>
          <div class="project-action">
            <router-link v-if="project.link.startsWith('/')" :to="project.link" class="project-link">查看项目</router-link>
            <a v-else :href="project.link" class="project-link" target="_blank" rel="noopener noreferrer">查看项目</a>
            <router-link v-if="isAdmin" :to="'/projects/edit/' + project.id" class="edit-project-btn">编辑项目</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.projects-view {
  margin-top: 2rem;
}

.page-title {
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #333;
}

.projects-container {
  max-width: 1000px;
  margin: 0 auto;
}

.projects-description {
  background-color: white;
  padding: 1.5rem 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  margin-bottom: 2rem;
}

.projects-description p {
  color: #555;
  line-height: 1.7;
  font-size: 1.1rem;
}

.projects-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.project-card {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  transition: all 0.3s;
}

.project-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.12);
}

.project-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
}

.project-name {
  margin: 0;
  color: #333;
  font-size: 1.4rem;
}

.project-status {
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: bold;
}

.status-completed {
  background-color: #42b883;
  color: white;
}

.status-progress {
  background-color: #ff9800;
  color: white;
}

.project-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.project-category,
.project-technology {
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: bold;
  background-color: #e9ecef;
  color: #495057;
}

.project-description {
  color: #555;
  line-height: 1.6;
  font-size: 0.95rem;
  margin-bottom: 1.5rem;
}

.project-action {
  text-align: right;
}

.project-link {
  display: inline-block;
  padding: 0.8rem 1.5rem;
  background-color: #42b883;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  font-weight: bold;
  transition: background-color 0.3s;
}

.project-link:hover {
  background-color: #369e6f;
}

/* 管理员操作按钮样式 */
.admin-actions {
  margin-bottom: 2rem;
  text-align: right;
}

.add-project-btn {
  display: inline-block;
  padding: 0.8rem 1.5rem;
  background-color: #42b883;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  font-weight: bold;
  transition: background-color 0.3s;
}

.add-project-btn:hover {
  background-color: #369e6f;
}

/* 编辑项目按钮 */
.edit-project-btn {
  display: inline-block;
  padding: 0.8rem 1.5rem;
  background-color: #2c3e50;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  font-weight: bold;
  margin-left: 0.8rem;
  transition: background-color 0.3s;
}

.edit-project-btn:hover {
  background-color: #34495e;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .projects-list {
    grid-template-columns: 1fr;
  }
  
  .project-header {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .project-action {
    text-align: center;
  }
}
</style>