<script setup>
// 整合首页需要的数据
const aboutData = {
  name: "何广鑫",
  title: "广东科学技术职业学校的学生",
  bio: "热爱技术，喜欢分享，目前正在学习前端开发相关知识。",
  skills: [
    "HTML5", "CSS3", "JavaScript",
    "Vue.js", "Vite"
  ]
}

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

const adviceData = {
  title: "建议",
  description: "这里收集了朋友们、同学和网友对我的建议和评价。",
  advices: []
}
</script>

<template>
  <div class="home-view">
    <!-- 关于我部分 -->
    <section class="about-section">
      <h1 class="page-title">关于我</h1>
      <div class="about-container">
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
        </div>
      </div>
    </section>

    <!-- 联系方式部分 -->
    <section class="contact-section">
      <h1 class="page-title">联系方式</h1>
      <div class="contact-container">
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
    </section>

    <!-- 建议部分 -->
    <section class="advice-section">
      <h1 class="page-title">{{ adviceData.title }}</h1>
      <div class="advice-container">
        <div class="advice-description">
          <p>{{ adviceData.description }}</p>
        </div>
        
        <div class="advice-list">
          <div v-if="adviceData.advices.length === 0" class="no-advice">
            <p>目前还没有建议，快来提交第一条建议吧！</p>
          </div>
        </div>
        
        <div class="advice-form-section">
          <h2>提交建议</h2>
          <form class="advice-form">
            <div class="form-group">
              <label for="name">您的姓名</label>
              <input type="text" id="name" name="name" required placeholder="请输入您的姓名">
            </div>
            <div class="form-group">
              <label for="role">您的联系方式</label>
              <input type="text" id="role" name="role" placeholder="可以写'无'" value="无">
            </div>
            <div class="form-group">
              <label for="advice">您的建议</label>
              <textarea 
                id="advice" 
                name="advice" 
                rows="5" 
                required 
                placeholder="请输入您的建议或评价..."
              ></textarea>
            </div>
            <button type="submit" class="submit-btn">提交建议</button>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-view {
  margin-top: 2rem;
}

.page-title {
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #333;
  text-align: center;
}

/* 关于我部分样式 */
.about-section {
  margin-bottom: 4rem;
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

.skills-section {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
}

.skills-section h3 {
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

/* 联系方式部分样式 */
.contact-section {
  margin-bottom: 4rem;
}

.contact-container {
  max-width: 800px;
  margin: 0 auto;
  display: grid;
  gap: 2rem;
}

.social-section, .contact-details {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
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

/* 建议部分样式 */
.advice-section {
  margin-bottom: 4rem;
}

.advice-container {
  max-width: 800px;
  margin: 0 auto;
}

.advice-description {
  background-color: white;
  padding: 1.5rem 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  margin-bottom: 2rem;
}

.advice-description p {
  color: #555;
  line-height: 1.7;
  font-size: 1.1rem;
}

.advice-list {
  margin-bottom: 2rem;
}

.no-advice {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  text-align: center;
  color: #666;
}

.advice-form-section {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
}

.advice-form-section h2 {
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  color: #333;
}

.advice-form {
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

.form-group input,
.form-group textarea {
  padding: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #42b883;
  box-shadow: 0 0 0 2px rgba(66, 184, 131, 0.2);
}

.submit-btn {
  padding: 1rem;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s;
}

.submit-btn:hover {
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
  
  .detail-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
}
</style>