const n=[{id:1,title:"如何下载Vue",content:`如何下载Vue

Vue是一款流行的JavaScript框架，用于构建用户界面。以下是下载和使用Vue的几种方式：

1. 使用CDN引入

最简单的方式是通过CDN直接引入Vue：

\`\`\`html
<script src="https://unpkg.com/vue@3/dist/vue.global.js"><\/script>
\`\`\`


2. 使用npm安装

在项目中使用npm安装Vue：

\`\`\`bash
npm install vue@latest
\`\`\`


3. 使用Vue CLI

使用Vue CLI创建新项目：

\`\`\`bash
npm install -g @vue/cli
vue create my-project
\`\`\`


4. 使用Vite

使用Vite快速创建Vue项目：

\`\`\`bash
npm create vite@latest my-vue-app -- --template vue
cd my-vue-app
npm install
npm run dev
\`\`\`


5. 下载离线版本

你也可以从Vue官网下载离线版本：

https://vuejs.org/guide/quick-start.html#download-and-self-host

选择适合你的方式开始使用Vue吧！`,author:"管理员",date:"2023-06-15"},{id:2,title:"Vue的基础代码",content:`Vue的基础代码

以下是Vue 3的基础代码结构示例：

1. 创建Vue应用

\`\`\`javascript
import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')
\`\`\`


2. 基础组件结构

\`\`\`vue
<template>
  <div>
    <h1>{{ message }}</h1>
    <button @click="count++">点击次数: {{ count }}</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const message = ref('Hello Vue!')
const count = ref(0)
<\/script>

<style scoped>
h1 {
  color: blue;
}
</style>
\`\`\`


3. 响应式数据

\`\`\`javascript
import { ref, reactive } from 'vue'

// 基本类型响应式
const count = ref(0)

// 对象响应式
const user = reactive({
  name: '张三',
  age: 25
})
\`\`\`


4. 计算属性

\`\`\`javascript
import { ref, computed } from 'vue'

const count = ref(0)
const doubleCount = computed(() => count.value * 2)
\`\`\`


5. 生命周期钩子

\`\`\`javascript
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  console.log('组件已挂载')
})

onUnmounted(() => {
  console.log('组件已卸载')
})
\`\`\`

这些是Vue 3的基础代码结构，掌握这些可以帮助你快速开始Vue开发。`,author:"管理员",date:"2023-06-16"},{id:3,title:"数据类型-数组",content:`数据类型-数组

在Vue中，数组是常用的数据类型之一，用于存储和管理列表数据。

1. 数组的创建

\`\`\`javascript
import { ref, reactive } from 'vue'

// 使用ref创建数组
const fruits = ref(['苹果', '香蕉', '橙子'])

// 使用reactive创建数组
const vegetables = reactive(['胡萝卜', '西红柿', '黄瓜'])
\`\`\`


2. 数组的基本操作

\`\`\`javascript
// 添加元素
fruits.value.push('葡萄')
fruits.value.unshift('草莓')

// 删除元素
fruits.value.pop() // 删除最后一个元素
fruits.value.shift() // 删除第一个元素
fruits.value.splice(1, 1) // 删除索引1的元素

// 修改元素
fruits.value[0] = '蓝莓'

// 查找元素
const index = fruits.value.indexOf('香蕉')
\`\`\`


3. 响应式更新

在Vue中，以下数组方法会触发视图更新：

- push()
- pop()
- shift()
- unshift()
- splice()
- sort()
- reverse()


4. 计算属性与数组

\`\`\`javascript
// 过滤数组
const filteredFruits = computed(() => {
  return fruits.value.filter(fruit => fruit.includes('苹'))
})

// 数组长度
const fruitCount = computed(() => fruits.value.length)
\`\`\`


5. v-for指令

在模板中使用v-for渲染数组：

\`\`\`vue
<ul>
  <li v-for="(fruit, index) in fruits" :key="index">
    {{ index + 1 }}. {{ fruit }}
  </li>
</ul>
\`\`\`

数组是Vue中非常重要的数据结构，合理使用数组可以高效地管理列表数据。`,author:"管理员",date:"2023-06-17"},{id:4,title:"程序控制流",content:`程序控制流

在Vue的JavaScript代码中，你可以使用各种程序控制流语句来控制代码的执行流程。

1. 条件语句

if-else语句

\`\`\`javascript
if (count.value > 10) {
  message.value = '数量大于10'
} else if (count.value > 5) {
  message.value = '数量大于5'
} else {
  message.value = '数量小于等于5'
}
\`\`\`


三元运算符

\`\`\`javascript
message.value = count.value > 10 ? '数量大于10' : '数量小于等于10'
\`\`\`


switch语句

\`\`\`javascript
switch (type.value) {
  case 'A':
    message.value = '类型A'
    break
  case 'B':
    message.value = '类型B'
    break
  default:
    message.value = '未知类型'
}
\`\`\`


2. 循环语句

for循环

\`\`\`javascript
for (let i = 0; i < fruits.value.length; i++) {
  console.log(fruits.value[i])
}
\`\`\`


for...in循环

\`\`\`javascript
for (const index in fruits.value) {
  console.log(fruits.value[index])
}
\`\`\`


for...of循环

\`\`\`javascript
for (const fruit of fruits.value) {
  console.log(fruit)
}
\`\`\`


while循环

\`\`\`javascript
let i = 0
while (i < fruits.value.length) {
  console.log(fruits.value[i])
  i++
}
\`\`\`


3. 异常处理

\`\`\`javascript
try {
  // 可能会出错的代码
  const result = riskyOperation()
} catch (error) {
  // 处理错误
  console.error('发生错误:', error)
} finally {
  // 无论是否出错都会执行
  cleanup()
}
\`\`\`


4. 模板中的条件渲染

\`\`\`vue
<div v-if="isLoggedIn">
  欢迎回来！
</div>
<div v-else>
  请先登录
</div>

<div v-show="isVisible">
  这个元素会根据isVisible的值显示或隐藏
</div>
\`\`\`

程序控制流是编写逻辑代码的基础，掌握这些语句可以帮助你实现各种复杂的业务逻辑。`,author:"管理员",date:"2023-06-18"},{id:5,title:"函数-涂鸦",content:`函数-涂鸦

函数是JavaScript中的核心概念，也是Vue应用中常用的代码组织方式。

1. 函数的定义

普通函数

\`\`\`javascript
function add(a, b) {
  return a + b
}
\`\`\`


箭头函数

\`\`\`javascript
const add = (a, b) => a + b
\`\`\`


方法定义

\`\`\`javascript
const user = {
  name: '张三',
  greet() {
    return \`你好，我是\${this.name}\`
  }
}
\`\`\`


2. 函数参数

默认参数

\`\`\`javascript
function greet(name = '游客') {
  return \`你好，\${name}！\`
}
\`\`\`


剩余参数

\`\`\`javascript
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0)
}
\`\`\`


3. 高阶函数

函数作为参数

\`\`\`javascript
function forEach(arr, callback) {
  for (let i = 0; i < arr.length; i++) {
    callback(arr[i], i)
  }
}

forEach([1, 2, 3], (num) => console.log(num))
\`\`\`


函数作为返回值

\`\`\`javascript
function makeMultiplier(factor) {
  return function(number) {
    return number * factor
  }
}

const double = makeMultiplier(2)
console.log(double(5)) // 输出: 10
\`\`\`


4. Vue中的函数使用

事件处理函数

\`\`\`vue
<button @click="handleClick">点击我</button>

<script setup>
function handleClick() {
  console.log('按钮被点击了')
}
<\/script>
\`\`\`


计算属性函数

\`\`\`javascript
import { ref, computed } from 'vue'

const count = ref(0)
const doubleCount = computed(() => count.value * 2)
\`\`\`


生命周期钩子函数

\`\`\`javascript
import { onMounted } from 'vue'

onMounted(() => {
  console.log('组件已挂载')
})
\`\`\`


5. 涂鸦应用中的函数示例

在涂鸦应用中，我们可以使用函数来处理各种操作：

\`\`\`javascript
// 绘制函数
function drawLine(ctx, x1, y1, x2, y2, color) {
  ctx.beginPath()
  ctx.moveTo(x1, y1)
  ctx.lineTo(x2, y2)
  ctx.strokeStyle = color
  ctx.stroke()
}

// 清除画布函数
function clearCanvas(ctx, width, height) {
  ctx.clearRect(0, 0, width, height)
}

// 保存画布函数
function saveCanvas(canvas) {
  return canvas.toDataURL('image/png')
}
\`\`\`

函数是代码复用和组织的重要方式，合理使用函数可以使代码更加模块化和可维护。`,author:"管理员",date:"2023-06-19"}];export{n as p};
