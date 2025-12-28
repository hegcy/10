<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// Canvas相关
const canvasRef = ref(null)
let canvas = null
let ctx = null

// 绘画状态
const isDrawing = ref(false)
const lastX = ref(0)
const lastY = ref(0)

// 工具设置
const brushColor = ref('#000000')
const brushSize = ref(5)
const eraserMode = ref(false)

// 初始化Canvas
onMounted(() => {
  canvas = canvasRef.value
  ctx = canvas.getContext('2d')
  
  // 设置Canvas大小
  resizeCanvas()
  window.addEventListener('resize', resizeCanvas)
  
  // 绑定事件
  canvas.addEventListener('mousedown', startDrawing)
  canvas.addEventListener('mousemove', draw)
  canvas.addEventListener('mouseup', stopDrawing)
  canvas.addEventListener('mouseout', stopDrawing)
  
  // 触摸事件支持
  canvas.addEventListener('touchstart', handleTouchStart)
  canvas.addEventListener('touchmove', handleTouchMove)
  canvas.addEventListener('touchend', handleTouchEnd)
})

onUnmounted(() => {
  window.removeEventListener('resize', resizeCanvas)
})

// 调整Canvas大小
const resizeCanvas = () => {
  const container = canvas.parentElement
  canvas.width = container.clientWidth
  canvas.height = container.clientHeight
}

// 开始绘画
const startDrawing = (e) => {
  isDrawing.value = true
  const rect = canvas.getBoundingClientRect()
  lastX.value = e.clientX - rect.left
  lastY.value = e.clientY - rect.top
  
  ctx.beginPath()
  ctx.moveTo(lastX.value, lastY.value)
}

// 绘画
const draw = (e) => {
  if (!isDrawing.value) return
  
  const rect = canvas.getBoundingClientRect()
  const currentX = e.clientX - rect.left
  const currentY = e.clientY - rect.top
  
  ctx.strokeStyle = eraserMode.value ? '#ffffff' : brushColor.value
  ctx.lineWidth = brushSize.value
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  
  ctx.lineTo(currentX, currentY)
  ctx.stroke()
  
  lastX.value = currentX
  lastY.value = currentY
}

// 停止绘画
const stopDrawing = () => {
  isDrawing.value = false
  ctx.closePath()
}

// 触摸事件处理
const handleTouchStart = (e) => {
  e.preventDefault()
  const touch = e.touches[0]
  const mouseEvent = new MouseEvent('mousedown', {
    clientX: touch.clientX,
    clientY: touch.clientY
  })
  canvas.dispatchEvent(mouseEvent)
}

const handleTouchMove = (e) => {
  e.preventDefault()
  const touch = e.touches[0]
  const mouseEvent = new MouseEvent('mousemove', {
    clientX: touch.clientX,
    clientY: touch.clientY
  })
  canvas.dispatchEvent(mouseEvent)
}

const handleTouchEnd = (e) => {
  e.preventDefault()
  const mouseEvent = new MouseEvent('mouseup', {})
  canvas.dispatchEvent(mouseEvent)
}

// 清除画布
const clearCanvas = () => {
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
}

// 切换橡皮擦模式
const toggleEraser = () => {
  eraserMode.value = !eraserMode.value
}

// 设置画笔颜色
const setColor = (color) => {
  brushColor.value = color
  eraserMode.value = false
}

// 设置画笔大小
const setSize = (size) => {
  brushSize.value = size
}
</script>

<template>
  <div class="tuya-container">
    <div class="canvas-wrapper">
      <canvas ref="canvasRef"></canvas>
    </div>
    
    <div class="toolbar">
      <div class="tool-section">
        <h3>画笔颜色</h3>
        <div class="color-palette">
          <button 
            v-for="color in ['#000000', '#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#800000', '#008000', '#000080']" 
            :key="color"
            class="color-btn"
            :style="{ backgroundColor: color }"
            @click="setColor(color)"
          ></button>
        </div>
      </div>
      
      <div class="tool-section">
        <h3>画笔大小</h3>
        <input 
          type="range" 
          min="1" 
          max="30" 
          v-model.number="brushSize"
          class="size-slider"
        >
        <span class="size-value">{{ brushSize }}px</span>
      </div>
      
      <div class="tool-section">
        <button 
          class="eraser-btn"
          :class="{ active: eraserMode }"
          @click="toggleEraser"
        >
          {{ eraserMode ? '画笔模式' : '橡皮擦' }}
        </button>
      </div>
      
      <div class="tool-section">
        <button class="clear-btn" @click="clearCanvas">
          清除画布
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tuya-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.canvas-wrapper {
  flex: 1;
  overflow: hidden;
  background-color: #ffffff;
  border: 1px solid #ddd;
}

canvas {
  display: block;
  width: 100%;
  height: 100%;
  cursor: crosshair;
}

.toolbar {
  background-color: #f5f5f5;
  padding: 15px;
  border-top: 1px solid #ddd;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  align-items: center;
}

.tool-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tool-section h3 {
  margin: 0;
  font-size: 14px;
  color: #333;
}

.color-palette {
  display: flex;
  gap: 8px;
}

.color-btn {
  width: 30px;
  height: 30px;
  border: 2px solid #ddd;
  border-radius: 50%;
  cursor: pointer;
  transition: transform 0.2s;
}

.color-btn:hover {
  transform: scale(1.1);
}

.size-slider {
  width: 150px;
}

.size-value {
  font-size: 14px;
  color: #666;
  text-align: center;
}

.eraser-btn, .clear-btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s;
}

.eraser-btn {
  background-color: #2196F3;
  color: white;
}

.eraser-btn:hover {
  background-color: #0b7dda;
}

.eraser-btn.active {
  background-color: #ff9800;
}

.clear-btn {
  background-color: #f44336;
  color: white;
}

.clear-btn:hover {
  background-color: #d32f2f;
}
</style>