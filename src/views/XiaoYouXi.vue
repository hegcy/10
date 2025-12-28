<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'

// 小游戏页面数据
const gamesData = {
  title: "小游戏",
  description: "这里有一些简单有趣的小游戏可以直接游玩。"
}

// 贪吃蛇游戏状态
const snakeGame = ref({
  canvas: null,
  ctx: null,
  snake: [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 }
  ],
  food: { x: 15, y: 15 },
  dx: 1,
  dy: 0,
  score: 0,
  speed: 100,
  gameLoop: null,
  gameOver: false
})

// 游戏设置
const gridSize = 20
const tileCount = 20

// 新增：用户添加的游戏列表
const userGames = ref([])

// 新增：添加游戏的表单数据
const newGame = ref({
  name: '',
  category: '',
  description: '',
  link: ''
})

// 新增：AI 辅助提示
const aiSuggestion = ref('')
const isGenerating = ref(false)

// 新增：从 localStorage 加载用户游戏
const loadUserGames = () => {
  const savedGames = localStorage.getItem('userGames')
  if (savedGames) {
    userGames.value = JSON.parse(savedGames)
  }
}

// 新增：保存用户游戏到 localStorage
const saveUserGames = () => {
  localStorage.setItem('userGames', JSON.stringify(userGames.value))
}

// 新增：添加新游戏
const addNewGame = () => {
  if (!newGame.value.name || !newGame.value.description) {
    alert('请填写游戏名称和描述')
    return
  }

  const game = {
    id: Date.now(),
    ...newGame.value,
    createdAt: new Date().toISOString()
  }

  userGames.value.push(game)
  saveUserGames()

  // 清空表单
  newGame.value = {
    name: '',
    category: '',
    description: '',
    link: ''
  }
}

// 新增：AI 辅助生成游戏建议
const generateGameSuggestion = async () => {
  isGenerating.value = true
  aiSuggestion.value = '正在生成游戏建议...'

  // 模拟 AI 生成建议（实际项目中可以接入真实的 AI API）
  setTimeout(() => {
    const suggestions = [
      { name: '打砖块', category: '休闲', description: '经典的打砖块游戏，使用球和挡板消除所有砖块', link: '' },
      { name: '俄罗斯方块', category: '益智', description: '经典的俄罗斯方块游戏，将方块堆叠成完整的行', link: '' },
      { name: '2048', category: '益智', description: '合并数字方块，尝试得到2048', link: '' },
      { name: '五子棋', category: '策略', description: '经典的五子棋游戏，先连成五子获胜', link: '' },
      { name: '记忆翻牌', category: '益智', description: '翻转卡片，找到所有配对的卡片', link: '' }
    ]

    const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)]
    aiSuggestion.value = `推荐游戏：${randomSuggestion.name}\n分类：${randomSuggestion.category}\n描述：${randomSuggestion.description}`

    // 自动填充表单
    newGame.value = randomSuggestion
    isGenerating.value = false
  }, 1000)
}

// 初始化游戏
const initGame = () => {
  const canvas = document.getElementById('snakeCanvas')
  const ctx = canvas.getContext('2d')
  
  snakeGame.value.canvas = canvas
  snakeGame.value.ctx = ctx
  
  // 设置画布大小
  canvas.width = gridSize * tileCount
  canvas.height = gridSize * tileCount
  
  // 开始游戏循环
  startGame()
}

// 开始游戏
const startGame = () => {
  snakeGame.value.gameOver = false
  snakeGame.value.score = 0
  snakeGame.value.snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 }
  ]
  snakeGame.value.dx = 1
  snakeGame.value.dy = 0
  snakeGame.value.food = generateFood()
  
  if (snakeGame.value.gameLoop) {
    clearInterval(snakeGame.value.gameLoop)
  }
  
  snakeGame.value.gameLoop = setInterval(drawGame, snakeGame.value.speed)
}

// 生成食物位置
const generateFood = () => {
  const food = {
    x: Math.floor(Math.random() * tileCount),
    y: Math.floor(Math.random() * tileCount)
  }
  
  // 确保食物不在蛇身上
  for (const segment of snakeGame.value.snake) {
    if (segment.x === food.x && segment.y === food.y) {
      return generateFood()
    }
  }
  
  return food
}

// 绘制游戏
const drawGame = () => {
  // 清空画布
  snakeGame.value.ctx.fillStyle = '#000'
  snakeGame.value.ctx.fillRect(0, 0, snakeGame.value.canvas.width, snakeGame.value.canvas.height)
  
  // 绘制蛇
  snakeGame.value.ctx.fillStyle = '#42b883'
  for (const segment of snakeGame.value.snake) {
    snakeGame.value.ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2)
  }
  
  // 绘制食物
  snakeGame.value.ctx.fillStyle = '#ff4444'
  snakeGame.value.ctx.fillRect(snakeGame.value.food.x * gridSize, snakeGame.value.food.y * gridSize, gridSize - 2, gridSize - 2)
  
  // 移动蛇
  const head = { x: snakeGame.value.snake[0].x + snakeGame.value.dx, y: snakeGame.value.snake[0].y + snakeGame.value.dy }
  snakeGame.value.snake.unshift(head)
  
  // 检查是否吃到食物
  if (head.x === snakeGame.value.food.x && head.y === snakeGame.value.food.y) {
    snakeGame.value.score++
    snakeGame.value.food = generateFood()
  } else {
    // 移除尾巴
    snakeGame.value.snake.pop()
  }
  
  // 检查游戏结束条件
  checkGameOver()
  
  // 绘制分数
  snakeGame.value.ctx.fillStyle = '#fff'
  snakeGame.value.ctx.font = '16px Arial'
  snakeGame.value.ctx.fillText(`分数: ${snakeGame.value.score}`, 10, 20)
}

// 检查游戏结束
const checkGameOver = () => {
  const head = snakeGame.value.snake[0]
  
  // 检查是否撞墙
  if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
    endGame()
    return
  }
  
  // 检查是否撞到自己
  for (let i = 1; i < snakeGame.value.snake.length; i++) {
    if (head.x === snakeGame.value.snake[i].x && head.y === snakeGame.value.snake[i].y) {
      endGame()
      return
    }
  }
}

// 结束游戏
const endGame = () => {
  snakeGame.value.gameOver = true
  clearInterval(snakeGame.value.gameLoop)
  
  snakeGame.value.ctx.fillStyle = '#fff'
  snakeGame.value.ctx.font = '24px Arial'
  snakeGame.value.ctx.textAlign = 'center'
  snakeGame.value.ctx.fillText('游戏结束', snakeGame.value.canvas.width / 2, snakeGame.value.canvas.height / 2 - 20)
  snakeGame.value.ctx.font = '16px Arial'
  snakeGame.value.ctx.fillText(`最终分数: ${snakeGame.value.score}`, snakeGame.value.canvas.width / 2, snakeGame.value.canvas.height / 2 + 10)
  snakeGame.value.ctx.fillText('点击"开始游戏"重新开始', snakeGame.value.canvas.width / 2, snakeGame.value.canvas.height / 2 + 40)
}

// 处理键盘控制
const handleKeyDown = (e) => {
  // 上
  if (e.key === 'ArrowUp' && snakeGame.value.dy === 0) {
    snakeGame.value.dx = 0
    snakeGame.value.dy = -1
  }
  // 下
  if (e.key === 'ArrowDown' && snakeGame.value.dy === 0) {
    snakeGame.value.dx = 0
    snakeGame.value.dy = 1
  }
  // 左
  if (e.key === 'ArrowLeft' && snakeGame.value.dx === 0) {
    snakeGame.value.dx = -1
    snakeGame.value.dy = 0
  }
  // 右
  if (e.key === 'ArrowRight' && snakeGame.value.dx === 0) {
    snakeGame.value.dx = 1
    snakeGame.value.dy = 0
  }
}

// 组件挂载时初始化
onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
  // 初始化游戏
  initGame()
  // 加载用户游戏
  loadUserGames()
})

// 组件卸载时清理
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
  if (snakeGame.value.gameLoop) {
    clearInterval(snakeGame.value.gameLoop)
  }
})
</script>

<template>
  <div class="games-view">
    <h1 class="page-title">{{ gamesData.title }}</h1>
    
    <div class="games-container">
      <div class="games-description">
        <p>{{ gamesData.description }}</p>
      </div>
      
      <!-- 内置游戏：贪吃蛇 -->
      <div class="games-section">
        <h2 class="game-title">贪吃蛇</h2>
        <div class="game-container">
          <div class="game-content">
            <canvas id="snakeCanvas"></canvas>
            <div class="game-controls">
              <button @click="startGame" class="game-button">开始游戏</button>
              <div class="game-info">
                <p>使用方向键控制蛇的移动</p>
                <p>吃到红色食物可以得分</p>
                <p>不要撞到墙或自己的身体</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 新增：添加新游戏的表单 -->
      <div class="games-section">
        <h2 class="game-title">添加新游戏</h2>
        <div class="add-game-container">
          <div class="ai-assist">
            <button @click="generateGameSuggestion" class="ai-button" :disabled="isGenerating">
              {{ isGenerating ? '生成中...' : 'AI 辅助添加' }}
            </button>
            <div v-if="aiSuggestion" class="ai-suggestion">
              <h3>AI 建议：</h3>
              <pre>{{ aiSuggestion }}</pre>
            </div>
          </div>

          <form class="game-form" @submit.prevent="addNewGame">
            <div class="form-group">
              <label for="gameName">游戏名称</label>
              <input 
                id="gameName" 
                v-model="newGame.name" 
                type="text" 
                placeholder="输入游戏名称"
                required
              />
            </div>

            <div class="form-group">
              <label for="gameCategory">游戏分类</label>
              <input 
                id="gameCategory" 
                v-model="newGame.category" 
                type="text" 
                placeholder="如：休闲、益智、策略等"
              />
            </div>

            <div class="form-group">
              <label for="gameDescription">游戏描述</label>
              <textarea 
                id="gameDescription" 
                v-model="newGame.description" 
                rows="3" 
                placeholder="输入游戏描述"
                required
              ></textarea>
            </div>

            <div class="form-group">
              <label for="gameLink">游戏链接（可选）</label>
              <input 
                id="gameLink" 
                v-model="newGame.link" 
                type="url" 
                placeholder="输入游戏链接地址"
              />
            </div>

            <button type="submit" class="submit-button">添加游戏</button>
          </form>
        </div>
      </div>

      <!-- 新增：用户添加的游戏列表 -->
      <div class="games-section" v-if="userGames.length > 0">
        <h2 class="game-title">我的游戏收藏</h2>
        <div class="user-games-list">
          <div 
            v-for="game in userGames" 
            :key="game.id"
            class="user-game-card"
          >
            <div class="user-game-info">
              <h3 class="user-game-name">{{ game.name }}</h3>
              <span v-if="game.category" class="user-game-category">{{ game.category }}</span>
              <p class="user-game-description">{{ game.description }}</p>
              <div v-if="game.link" class="user-game-link">
                <a :href="game.link" target="_blank" rel="noopener noreferrer">
                  访问游戏
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.games-view {
  margin-top: 2rem;
}

.page-title {
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #333;
}

.games-container {
  max-width: 1000px;
  margin: 0 auto;
}

.games-description {
  background-color: white;
  padding: 1.5rem 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  margin-bottom: 2rem;
}

.games-description p {
  color: #555;
  line-height: 1.7;
  font-size: 1.1rem;
}

.games-section {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  margin-bottom: 2rem;
}

.game-title {
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  color: #333;
  text-align: center;
}

.game-container {
  display: flex;
  justify-content: center;
}

.game-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}

#snakeCanvas {
  border: 2px solid #333;
  border-radius: 4px;
  background-color: #000;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.game-controls {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.game-button {
  background-color: #42b883;
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 4px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background-color 0.3s;
  font-weight: bold;
}

.game-button:hover {
  background-color: #35a06f;
}

.game-info {
  text-align: center;
  color: #555;
}

.game-info p {
  margin: 0.5rem 0;
  font-size: 0.95rem;
}

/* 新增：添加游戏表单样式 */
.add-game-container {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.ai-assist {
  background-color: #f0f8ff;
  padding: 1.5rem;
  border-radius: 8px;
  border-left: 4px solid #42b883;
}

.ai-button {
  background-color: #42b883;
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 4px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background-color 0.3s;
  margin-bottom: 1rem;
}

.ai-button:hover:not(:disabled) {
  background-color: #35a06f;
}

.ai-button:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}

.ai-suggestion {
  background-color: white;
  padding: 1rem;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.ai-suggestion h3 {
  margin-top: 0;
  margin-bottom: 0.5rem;
  color: #333;
  font-size: 1.1rem;
}

.ai-suggestion pre {
  margin: 0;
  white-space: pre-wrap;
  font-family: inherit;
  color: #555;
}

.game-form {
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
  font-size: 0.95rem;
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

.form-group textarea {
  resize: vertical;
  min-height: 100px;
}

.submit-button {
  background-color: #42b883;
  color: white;
  border: none;
  padding: 0.9rem 1.5rem;
  border-radius: 4px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background-color 0.3s;
  font-weight: bold;
  align-self: flex-start;
}

.submit-button:hover {
  background-color: #35a06f;
}

/* 新增：用户游戏列表样式 */
.user-games-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

.user-game-card {
  background-color: #f9f9f9;
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 1.5rem;
  transition: transform 0.3s, box-shadow 0.3s;
}

.user-game-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.user-game-name {
  font-size: 1.3rem;
  margin-top: 0;
  margin-bottom: 0.5rem;
  color: #333;
}

.user-game-category {
  display: inline-block;
  background-color: #42b883;
  color: white;
  padding: 0.2rem 0.6rem;
  border-radius: 20px;
  font-size: 0.8rem;
  margin-bottom: 0.8rem;
}

.user-game-description {
  color: #555;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.user-game-link a {
  color: #42b883;
  text-decoration: none;
  font-weight: bold;
  transition: color 0.3s;
}

.user-game-link a:hover {
  color: #35a06f;
  text-decoration: underline;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .games-section {
    padding: 1.5rem;
  }
  
  .game-title {
    font-size: 1.5rem;
  }
  
  .user-games-list {
    grid-template-columns: 1fr;
  }
}
</style>