<script setup>
// 建议页面的数据
const adviceData = {
  title: "建议",
  description: "这里收集了朋友们、同学和网友对我的建议和评价。",
  advices: []
}
</script>

<template>
  <div class="advice-view">
    <h1 class="page-title">{{ adviceData.title }}</h1>
    
    <div class="advice-container">
      <div class="advice-description">
        <p>{{ adviceData.description }}</p>
      </div>
      
      <div class="advice-list">
        <div v-if="adviceData.advices.length === 0" class="no-advice">
          <p>目前还没有建议，快来提交第一条建议吧！</p>
        </div>
        <div 
          v-else
          v-for="advice in adviceData.advices" 
          :key="advice.id"
          class="advice-item"
        >
          <div class="advice-header">
            <div class="advice-author">
              <div class="author-avatar">
                <span>{{ advice.name.charAt(0) }}</span>
              </div>
              <div class="author-info">
                <h3>{{ advice.name }}</h3>
                <p class="author-contact">{{ advice.role }}</p>
              </div>
            </div>
            <div class="advice-date">
              {{ advice.date }}
            </div>
          </div>
          <div class="advice-content">
            <p>{{ advice.content }}</p>
          </div>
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
  </div>
</template>

<style scoped>
.advice-view {
  margin-top: 2rem;
}

.page-title {
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #333;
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
  display: grid;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.advice-item {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  transition: all 0.3s;
}

.advice-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.advice-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #eee;
}

.advice-author {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.author-avatar {
  width: 50px;
  height: 50px;
  background-color: #42b883;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
}

.author-info h3 {
  margin: 0 0 0.25rem 0;
  color: #333;
  font-size: 1.2rem;
}

.author-contact {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}

.advice-date {
  color: #999;
  font-size: 0.85rem;
}

.advice-content {
  color: #555;
  line-height: 1.7;
  font-size: 1.05rem;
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
  .advice-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
  
  .advice-author {
    flex-direction: column;
    text-align: center;
    gap: 0.5rem;
  }
  
  .form-group input,
  .form-group textarea {
    width: 100%;
  }
}
</style>
