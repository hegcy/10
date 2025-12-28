<script setup>
// 联系方式页面的数据
const contactData = {
  name: "何广鑫",
  title: "广东科学技术职业学校的学生",
  contact: {
    email: "heguangxin@example.com",
    github: "https://github.com/heguangxin",
    weibo: "https://weibo.com/heguangxin"
  },
  socialLinks: [
    { name: "GitHub", url: "https://github.com/heguangxin", icon: "💻" },
    { name: "微博", url: "https://weibo.com/heguangxin", icon: "📱" },
    { name: "邮箱", url: "mailto:heguangxin@example.com", icon: "✉️" }
  ]
}
</script>

<template>
  <div class="contact-view">
    <h1 class="page-title">联系方式</h1>
    
    <div class="contact-container">
      <div class="contact-info">
        <div class="contact-header">
          <div class="avatar">
            <div class="avatar-placeholder">
              <span>{{ contactData.name.charAt(0) }}</span>
            </div>
          </div>
          <div class="personal-info">
            <h2>{{ contactData.name }}</h2>
            <p class="title">{{ contactData.title }}</p>
          </div>
        </div>
        
        <div class="social-section">
          <h3>联系方式</h3>
          <div class="social-links">
            <a 
              v-for="(link, index) in contactData.socialLinks" 
              :key="index"
              :href="link.url"
              :target="link.url.startsWith('mailto') ? '_self' : '_blank'"
              class="social-link"
            >
              <span class="icon">{{ link.icon }}</span>
              <span class="name">{{ link.name }}</span>
            </a>
          </div>
        </div>
        
        <div class="contact-details">
          <h3>联系详情</h3>
          <div class="detail-item">
            <span class="detail-label">邮箱:</span>
            <span class="detail-value">{{ contactData.contact.email }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">GitHub:</span>
            <a :href="contactData.contact.github" target="_blank" class="detail-value">
              {{ contactData.contact.github }}
            </a>
          </div>
          <div class="detail-item">
            <span class="detail-label">微博:</span>
            <a :href="contactData.contact.weibo" target="_blank" class="detail-value">
              {{ contactData.contact.weibo }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.contact-view {
  margin-top: 2rem;
}

.page-title {
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #333;
}

.contact-container {
  max-width: 800px;
  margin: 0 auto;
}

.contact-info {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
}

.contact-header {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 2rem;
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
}

.social-section, .contact-details {
  margin-bottom: 2rem;
}

.social-section h3, .contact-details h3 {
  font-size: 1.3rem;
  margin-bottom: 1.5rem;
  color: #333;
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

.contact-details {
  background-color: #f9f9f9;
  padding: 1.5rem;
  border-radius: 8px;
}

.detail-item {
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.detail-label {
  width: 80px;
  font-weight: bold;
  color: #333;
}

.detail-value {
  color: #555;
  text-decoration: none;
}

.detail-value:hover {
  color: #42b883;
  text-decoration: underline;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .contact-header {
    flex-direction: column;
    text-align: center;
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
