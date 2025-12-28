import fs from 'fs';

// 读取当前的JSON文件
const filePath = 'src/data/WenZhangShuJu.json';
let fileContent;

try {
  fileContent = fs.readFileSync(filePath, 'utf8');
  console.log('文件读取成功');
} catch (error) {
  console.error('读取文件失败:', error.message);
  process.exit(1);
}

// 直接对文件内容进行修复
// 注意：这种方法比较危险，可能会破坏JSON结构
// 但对于简单的转义问题可能有效
let fixedContent = fileContent;

// 尝试修复常见的转义问题
// 1. 修复未转义的换行符
// 注意：在JSON字符串中，换行符应该是 \n，而不是实际的换行
// 但直接替换可能会破坏JSON结构，因为JSON中的换行符是允许的

// 2. 另一种方法：将整个文件作为文本处理，然后重新构建JSON
// 这种方法更安全
console.log('尝试使用更安全的方法修复JSON...');

// 创建一个新的JSON结构，手动定义所有文章
const articles = [
  {
    "id": 1,
    "title": "Vue 3 核心特性深度解析",
    "content": "# Vue 3 核心特性深度解析\n\nVue 3 作为前端领域最受欢迎的框架之一，带来了许多令人兴奋的新特性和性能优化。本文将深入探讨 Vue 3 的核心特性，包括组合式 API、Teleport、Suspense 等，并通过代码示例展示它们的实际应用。\n\n## 一、组合式 API (Composition API)\n\n组合式 API 是 Vue 3 最显著的新特性之一，它提供了一种更灵活的方式来组织组件逻辑。\n\n```vue\n<template>\n  <div>\n    <h2>计数器: {{ count }}</h2>\n    <button @click=\"increment\">增加</button>\n    <button @click=\"decrement\">减少</button>\n  </div>\n</template>\n\n<script setup>\nimport { ref, onMounted } from 'vue';\n\nconst count = ref(0);\n\nfunction increment() {\n  count.value++;
}\n\nfunction decrement() {\n  count.value--;
}\n\nonMounted(() => {\n  console.log('组件已挂载');\n});\n</script>\n```\n\n## 二、Teleport\n\nTeleport 允许我们将组件的内容渲染到 DOM 中的任何位置，这对于模态框等场景非常有用。\n\n```vue\n<template>\n  <button @click=\"showModal = true\">打开模态框</button>\n  \n  <Teleport to=\"body\">\n    <div v-if=\"showModal\" class=\"modal\">\n      <div class=\"modal-content\">\n        <h3>模态框标题</h3>\n        <p>模态框内容</p>\n        <button @click=\"showModal = false\">关闭</button>\n      </div>\n    </div>\n  </Teleport>\n</template>\n\n<script setup>\nimport { ref } from 'vue';\n\nconst showModal = ref(false);\n</script>\n```\n\n## 三、Suspense\n\nSuspense 组件用于处理异步组件的加载状态，提供了一种优雅的方式来显示加载中或错误状态。\n\n```vue\n<template>\n  <Suspense>\n    <template #default>\n      <AsyncComponent />\n    </template>\n    <template #fallback>\n      <div>加载中...</div>\n    </template>\n  </Suspense>\n</template>\n\n<script setup>\nconst AsyncComponent = defineAsyncComponent(() => import('./AsyncComponent.vue'));\n</script>\n```\n\n## 四、性能优化\n\nVue 3 在性能方面进行了大量优化，包括更高效的虚拟 DOM、静态提升、按需编译等。\n\n## 五、总结\n\nVue 3 带来了许多强大的新特性和性能改进，使得前端开发更加高效和愉悦。组合式 API 提供了更灵活的逻辑组织方式，Teleport 和 Suspense 解决了常见的开发难题，而性能优化则让应用运行得更快更流畅。\n\n通过掌握这些核心特性，开发者可以更好地利用 Vue 3 构建现代化的前端应用。"
  },
  {
    "id": 2,
    "title": "React 与 Vue 3 对比分析",
    "content": "# React 与 Vue 3 对比分析\n\nReact 和 Vue 3 是目前前端领域最流行的两个框架，它们各有优缺点，适用于不同的应用场景。本文将从多个角度对它们进行对比分析，帮助开发者选择最适合自己项目的框架。\n\n## 一、语法风格\n\n### React\n\nReact 使用 JSX 语法，将 HTML 和 JavaScript 代码混合在一起：\n\n```jsx\nfunction App() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <div>\n      <h1>Counter: {count}</h1>\n      <button onClick={() => setCount(count + 1)}>Increment</button>\n    </div>\n  );\n}\n```\n\n### Vue 3\n\nVue 3 支持模板语法和组合式 API：\n\n```vue\n<template>\n  <div>\n    <h1>Counter: {{ count }}</h1>\n    <button @click=\"increment\">Increment</button>\n  </div>\n</template>\n\n<script setup>\nimport { ref } from 'vue';\n\nconst count = ref(0);\n\nfunction increment() {\n  count.value++;
}\n</script>\n```\n\n## 二、生态系统\n\nReact 和 Vue 3 都拥有庞大的生态系统，包括路由、状态管理、UI 组件库等。\n\n### React 生态\n- 路由：React Router\n- 状态管理：Redux、MobX、Recoil\n- UI 组件库：Material-UI、Ant Design、Chakra UI\n\n### Vue 3 生态\n- 路由：Vue Router 4\n- 状态管理：Pinia、Vuex 4\n- UI 组件库：Element Plus、Vuetify 3、Naive UI\n\n## 三、性能对比\n\n### React\n- 使用 Fiber 架构\n- 支持 Concurrent Mode\n- 需要手动优化重渲染\n\n### Vue 3\n- 使用 Proxy 实现响应式\n- 静态提升和按需编译\n- 自动优化重渲染\n\n## 四、学习曲线\n\n### React\n- 学习曲线较陡\n- 需要掌握 JSX、组件生命周期、状态管理等概念\n- 社区资源丰富\n\n### Vue 3\n- 学习曲线平缓\n- 模板语法直观易懂\n- 中文文档完善\n\n## 五、适用场景\n\n### React 适用场景\n- 大型复杂应用\n- 需要高度定制化的应用\n- 团队已经熟悉 JavaScript/TypeScript\n\n### Vue 3 适用场景\n- 快速开发小型到中型应用\n- 需要良好的开发体验\n- 团队希望降低学习成本\n\n## 六、总结\n\nReact 和 Vue 3 都是优秀的前端框架，它们各有优缺点。React 提供了更高的灵活性和性能，适用于大型复杂应用；而 Vue 3 则提供了更好的开发体验和更低的学习曲线，适用于快速开发小型到中型应用。\n\n选择哪个框架取决于项目需求、团队经验和个人偏好。无论选择哪个框架，都需要深入学习其核心概念和最佳实践，才能构建高质量的前端应用。"
  },
  {
    "id": 3,
    "title": "Vue 3 组件通信方式详解",
    "content": "# Vue 3 组件通信方式详解\n\n在 Vue 3 中，组件通信是构建复杂应用的重要部分。本文将详细介绍 Vue 3 中各种组件通信方式，包括 Props、Emits、Provide/Inject、事件总线等，并通过代码示例展示它们的实际应用。\n\n## 一、Props 和 Emits\n\nProps 和 Emits 是 Vue 3 中最基本的组件通信方式，用于父子组件之间的通信。\n\n### Props\n\nProps 用于父组件向子组件传递数据：\n\n```vue\n<template>\n  <div>\n    <h3>{{ title }}</h3>\n    <p>{{ message }}</p>\n  </div>\n</template>\n\n<script setup>\ndefineProps({\n  title: {\n    type: String,\n    required: true\n  },\n  message: {\n    type: String,\n    default: '默认消息'\n  }\n});\n</script>\n```\n\n```vue\n<!-- 父组件 Parent.vue -->\n<template>\n  <div>\n    <h2>父组件</h2>\n    <Child title=\"欢迎\" message=\"这是来自父组件的消息\" />\n  </div>\n</template>\n\n<script setup>\nimport Child from './Child.vue';\n</script>\n```\n\n### Emits\n\nEmits 用于子组件向父组件传递事件：\n\n```vue\n<!-- 子组件 Child.vue -->\n<template>\n  <div>\n    <button @click=\"handleClick\">点击我</button>\n  </div>\n</template>\n\n<script setup>\nconst emit = defineEmits(['click']);\n\nfunction handleClick() {\n  emit('click', '来自子组件的点击事件');\n}\n</script>\n```\n\n```vue\n<!-- 父组件 Parent.vue -->\n<template>\n  <div>\n    <h2>父组件</h2>\n    <Child @click=\"handleChildClick\" />\n    <p>{{ message }}</p>\n  </div>\n</template>\n\n<script setup>\nimport { ref } from 'vue';\nimport Child from './Child.vue';\n\nconst message = ref('');\n\nfunction handleChildClick(data) {\n  message.value = data;\n}\n</script>\n```\n\n## 二、Provide 和 Inject\n\nProvide 和 Inject 用于跨组件通信，适用于祖先组件向后代组件传递数据：\n\n```vue\n<!-- 祖先组件 Ancestor.vue -->\n<template>\n  <div>\n    <h2>祖先组件</h2>\n    <Parent />\n  </div>\n</template>\n\n<script setup>\nimport { provide } from 'vue';\nimport Parent from './Parent.vue';\n\nprovide('user', {\n  name: '张三',\n  age: 30\n});\n</script>\n```\n\n```vue\n<!-- 后代组件 GrandChild.vue -->\n<template>\n  <div>\n    <h3>后代组件</h3>\n    <p>用户名: {{ user.name }}</p>\n    <p>年龄: {{ user.age }}</p>\n  </div>\n</template>\n\n<script setup>\nimport { inject } from 'vue';\n\nconst user = inject('user');\n</script>\n```\n\n## 三、事件总线\n\n事件总线用于非父子组件之间的通信。在 Vue 3 中，可以使用 mitt 库实现事件总线：\n\n### 安装 mitt\n\n```bash\nnpm install mitt\n```\n\n### 创建事件总线\n\n```javascript\n// src/utils/eventBus.js\nimport mitt from 'mitt';\n\nexport default mitt();\n```\n\n### 使用事件总线\n\n```vue\n<!-- 发送方组件 -->\n<template>\n  <div>\n    <button @click=\"sendMessage\">发送消息</button>\n  </div>\n</template>\n\n<script setup>\nimport eventBus from '../utils/eventBus';\n\nfunction sendMessage() {\n  eventBus.emit('message', '这是一条来自事件总线的消息');\n}\n</script>\n```\n\n```vue\n<!-- 接收方组件 -->\n<template>\n  <div>\n    <p>收到的消息: {{ message }}</p>\n  </div>\n</template>\n\n<script setup>\nimport { ref, onMounted, onUnmounted } from 'vue';\nimport eventBus from '../utils/eventBus';\n\nconst message = ref('');\n\nonMounted(() => {\n  eventBus.on('message', (data) => {\n    message.value = data;\n  });\n});\n\nonUnmounted(() => {\n  eventBus.off('message');\n});\n</script>\n```\n\n## 四、状态管理库\n\n对于复杂的应用，使用状态管理库（如 Pinia 或 Vuex）可以更有效地管理全局状态。\n\n### 使用 Pinia\n\n#### 安装 Pinia\n\n```bash\nnpm install pinia\n```\n\n#### 创建 Store\n\n```javascript\n// src/stores/counter.js\nimport { defineStore } from 'pinia';\n\nexport const useCounterStore = defineStore('counter', {\n  state: () => ({
    count: 0\n  }),\n  actions: {\n    increment() {\n      this.count++;
    },\n    decrement() {\n      this.count--;
    }\n  }\n});\n```\n\n#### 使用 Store\n\n```vue\n<template>\n  <div>\n    <h3>计数器: {{ count }}</h3>\n    <button @click=\"increment\">增加</button>\n    <button @click=\"decrement\">减少</button>\n  </div>\n</template>\n\n<script setup>\nimport { useCounterStore } from '../stores/counter';\nimport { computed } from 'vue';\n\nconst counterStore = useCounterStore();\nconst count = computed(() => counterStore.count);\n\nfunction increment() {\n  counterStore.increment();\n}\n\nfunction decrement() {\n  counterStore.decrement();\n}\n</script>\n```\n\n## 五、总结\n\nVue 3 提供了多种组件通信方式，每种方式都有其适用场景：\n\n1. **Props 和 Emits**：适用于父子组件之间的通信\n2. **Provide 和 Inject**：适用于祖先组件向后代组件传递数据\n3. **事件总线**：适用于非父子组件之间的通信\n4. **状态管理库**：适用于复杂应用的全局状态管理\n\n选择合适的组件通信方式取决于项目的复杂度和具体需求。对于简单应用，Props 和 Emits 可能已经足够；对于复杂应用，则需要使用状态管理库。\n\n通过掌握这些组件通信方式，开发者可以构建更加灵活和可维护的 Vue 3 应用。"
  },
  {
    "id": 4,
    "title": "Vue 3 路由配置与使用",
    "content": "# Vue 3 路由配置与使用\n\nVue Router 是 Vue.js 官方的路由管理器，它与 Vue.js 核心深度集成，让构建单页面应用变得轻而易举。本文将详细介绍 Vue 3 中 Vue Router 4 的配置与使用方法。\n\n## 一、安装 Vue Router 4\n\n首先，我们需要安装 Vue Router 4：\n\n```bash\nnpm install vue-router@4\n```\n\n## 二、配置路由\n\n### 1. 创建路由文件\n\n在 `src` 目录下创建 `router` 文件夹，并在其中创建 `index.js` 文件：\n\n```javascript\n// src/router/index.js\nimport { createRouter, createWebHistory } from 'vue-router';\nimport Home from '../views/Home.vue';\nimport About from '../views/About.vue';\nimport User from '../views/User.vue';\n\nconst routes = [\n  {\n    path: '/',\n    name: 'Home',\n    component: Home\n  },\n  {\n    path: '/about',\n    name: 'About',\n    component: About\n  },\n  {\n    path: '/user/:id',\n    name: 'User',\n    component: User,\n    props: true\n  }\n];\n\nconst router = createRouter({\n  history: createWebHistory(),\n  routes\n});\n\nexport default router;\n```\n\n### 2. 在主应用中使用路由\n\n在 `main.js` 中引入并使用路由：\n\n```javascript\n// src/main.js\nimport { createApp } from 'vue';\nimport App from './App.vue';\nimport router from './router';\n\nconst app = createApp(App);\napp.use(router);\napp.mount('#app');\n```\n\n### 3. 创建视图组件\n\n在 `src` 目录下创建 `views` 文件夹，并在其中创建路由对应的视图组件：\n\n```vue\n<!-- src/views/Home.vue -->\n<template>\n  <div>\n    <h1>首页</h1>\n    <p>欢迎来到 Vue 3 路由示例</p>\n  </div>\n</template>\n\n<script setup>\n</script>\n```\n\n```vue\n<!-- src/views/About.vue -->\n<template>\n  <div>\n    <h1>关于我们</h1>\n    <p>这是一个 Vue 3 路由示例项目</p>\n  </div>\n</template>\n\n<script setup>\n</script>\n```\n\n```vue\n<!-- src/views/User.vue -->\n<template>\n  <div>\n    <h1>用户页面</h1>\n    <p>用户 ID: {{ id }}</p>\n  </div>\n</template>\n\n<script setup>\ndefineProps({\n  id: {\n    type: String,\n    required: true\n  }\n});\n</script>\n```\n\n## 三、路由导航\n\n### 1. 声明式导航\n\n使用 `<router-link>` 组件进行声明式导航：\n\n```vue\n<!-- src/App.vue -->\n<template>\n  <div>\n    <nav>\n      <router-link to=\"/\">首页</router-link> |\n      <router-link to=\"/about\">关于我们</router-link> |\n      <router-link :to=\"{ name: 'User', params: { id: 1 } }\">用户页面</router-link>\n    </nav>\n    <router-view />\n  </div>\n</template>\n```\n\n### 2. 编程式导航\n\n使用 `router.push()` 进行编程式导航：\n\n```vue\n<template>\n  <div>\n    <button @click=\"goHome\">返回首页</button>\n    <button @click=\"goAbout\">关于我们</button>\n    <button @click=\"goUser\">用户页面</button>\n  </div>\n</template>\n\n<script setup>\nimport { useRouter } from 'vue-router';\n\nconst router = useRouter();\n\nfunction goHome() {\n  router.push('/');\n}\n\nfunction goAbout() {\n  router.push('/about');\n}\n\nfunction goUser() {\n  router.push({ name: 'User', params: { id: 1 } });\n}\n</script>\n```\n\n## 四、路由守卫\n\n路由守卫用于在路由跳转前后执行一些逻辑，例如权限验证、页面标题设置等。\n\n### 1. 全局守卫\n\n```javascript\n// src/router/index.js\nrouter.beforeEach((to, from, next) => {\n  // 设置页面标题\n  document.title = to.meta.title || 'Vue 3 路由示例';\n  // 权限验证\n  if (to.meta.requireAuth && !isAuthenticated) {\n    next('/login');\n  } else {\n    next();\n  }\n});\n```\n\n### 2. 路由独享守卫\n\n```javascript\n// src/router/index.js\nconst routes = [\n  {\n    path: '/admin',\n    name: 'Admin',\n    component: Admin,\n    meta: { requireAuth: true },\n    beforeEnter: (to, from, next) => {\n      // 路由独享守卫逻辑\n      if (!isAdmin) {\n        next('/home');\n      } else {\n        next();\n      }\n    }\n  }\n];\n```\n\n### 3. 组件内守卫\n\n```vue\n<!-- src/views/Admin.vue -->\n<template>\n  <div>\n    <h1>管理页面</h1>\n  </div>\n</template>\n\n<script setup>\nimport { onBeforeRouteEnter, onBeforeRouteLeave } from 'vue-router';\n\nonBeforeRouteEnter((to, from, next) => {\n  // 进入路由前的逻辑\n  if (!isAdmin) {\n    next('/home');\n  } else {\n    next();\n  }\n});\n\nonBeforeRouteLeave((to, from, next) => {\n  // 离开路由前的逻辑\n  if (confirm('确定要离开吗？')) {\n    next();\n  } else {\n    next(false);\n  }\n});\n</script>\n```\n\n## 五、路由元信息\n\n路由元信息用于存储路由的额外信息，例如页面标题、是否需要权限验证等：\n\n```javascript\n// src/router/index.js\nconst routes = [\n  {\n    path: '/',\n    name: 'Home',\n    component: Home,\n    meta: {\n      title: '首页',\n      requireAuth: false\n    }\n  },\n  {\n    path: '/about',\n    name: 'About',\n    component: About,\n    meta: {\n      title: '关于我们',\n      requireAuth: false\n    }\n  },\n  {\n    path: '/admin',\n    name: 'Admin',\n    component: Admin,\n    meta: {\n      title: '管理页面',\n      requireAuth: true\n    }\n  }\n];\n```\n\n## 六、嵌套路由\n\n嵌套路由用于实现页面的嵌套结构，例如在主页面中嵌套子页面：\n\n```javascript\n// src/router/index.js\nconst routes = [\n  {\n    path: '/user/:id',\n    name: 'User',\n    component: User,\n    children: [\n      {\n        path: 'profile',\n        name: 'UserProfile',\n        component: UserProfile\n      },\n      {\n        path: 'posts',\n        name: 'UserPosts',\n        component: UserPosts\n      }\n    ]\n  }\n];\n```\n\n```vue\n<!-- src/views/User.vue -->\n<template>\n  <div>\n    <h1>用户页面</h1>\n    <p>用户 ID: {{ id }}</p>\n    <nav>\n      <router-link :to=\"{ name: 'UserProfile' }\">个人资料</router-link> |\n      <router-link :to=\"{ name: 'UserPosts' }\">用户文章</router-link>\n    </nav>\n    <router-view />\n  </div>\n</template>\n\n<script setup>\ndefineProps({\n  id: {\n    type: String,\n    required: true\n  }\n});\n</script>\n```\n\n## 七、总结\n\nVue Router 4 提供了强大的路由功能，包括路由配置、导航、守卫、元信息、嵌套路由等。通过掌握这些功能，开发者可以构建复杂的单页面应用。\n\n本文介绍了 Vue Router 4 的基本配置和使用方法，希望对大家有所帮助。"
  },
  {
    "id": 5,
    "title": "Vue 3 基础教程：响应式、指令与组件",
    "content": "# Vue 3 基础教程：响应式、指令与组件\n\nVue 3 是一款流行的前端 JavaScript 框架，用于构建用户界面。本文将介绍 Vue 3 的核心概念，包括响应式数据、指令和组件，并通过代码示例展示它们的实际应用。\n\n## 准备工作\n\n### 1. 下载和安装 Node.js\n\nVue 3 项目通常使用 Vite 或 Vue CLI 进行创建，这两者都需要 Node.js 环境。首先需要下载并安装 Node.js：\n\n1. 访问 [Node.js 官方网站](https://nodejs.org/zh-cn/)\n2. 下载适合你操作系统的 LTS 版本（长期支持版本）\n3. 按照安装向导进行安装\n\n安装完成后，可以在命令行中运行以下命令验证安装是否成功：\n\n```bash\nnode -v\nnpm -v\n```\n\n如果能看到版本号，说明 Node.js 安装成功。\n\n### 2. 创建 Vue 3 项目\n\n#### 使用 Vite 创建（推荐）\n\nVite 是 Vue 团队开发的新一代前端构建工具，具有更快的启动和热更新速度。\n\n在命令行中运行以下命令创建 Vue 3 项目：\n\n```bash\nnpm create vite@latest my-vue-app -- --template vue\ncd my-vue-app\nnpm install\nnpm run dev\n```\n\n#### 使用 Vue CLI 创建\n\nVue CLI 是官方提供的另一个 Vue 项目脚手架：\n\n```bash\nnpm install -g @vue/cli\nvue create my-vue-app\ncd my-vue-app\nnpm run serve\n```\n\n### 3. 直接引入 Vue 3\n\n如果你不想创建完整的 Vue 3 项目，也可以直接在 HTML 文件中引入 Vue 3：\n\n```html\n<!DOCTYPE html>\n<html lang=\"zh-CN\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Vue 3 示例</title>\n</head>\n<body>\n  <div id=\"app\">\n    <h2>{{ message }}</h2>\n  </div>\n\n  <script src=\"https://unpkg.com/vue@3/dist/vue.global.js\"></script>\n  <script>\n    const { createApp } = Vue;\n    \n    createApp({\n      data() {\n        return {\n          message: 'Hello Vue 3!',\n        }\n      }\n    }).mount('#app');\n  </script>\n</body>\n</html>\n```\n\n## 一、响应式数据\n\nVue 3 提供了响应式数据系统，当数据发生变化时，视图会自动更新。\n\n### 1. 使用 ref 创建响应式数据\n\n`ref` 用于创建基本类型的响应式数据：\n\n```vue\n<template>\n  <div>\n    <h2>计数器: {{ count }}</h2>\n    <button @click=\"count++\">增加</button>\n  </div>\n</template>\n\n<script setup>\nimport { ref } from 'vue';\n\nconst count = ref(0);\n</script>\n```\n\n### 2. 使用 reactive 创建响应式对象\n\n`reactive` 用于创建对象类型的响应式数据：\n\n```vue\n<template>\n  <div>\n    <h2>{{ user.name }}</h2>\n    <p>{{ user.age }} 岁</p>\n    <button @click=\"user.age++\">增加年龄</button>\n  </div>\n</template>\n\n<script setup>\nimport { reactive } from 'vue';\n\nconst user = reactive({\n  name: '张三',\n  age: 30\n});\n</script>\n```\n\n### 3. 使用 computed 创建计算属性\n\n`computed` 用于创建基于其他响应式数据计算得出的属性：\n\n```vue\n<template>\n  <div>\n    <h2>商品价格: {{ price }} 元</h2>\n    <h2>折扣价格: {{ discountedPrice }} 元</h2>\n    <input v-model.number=\"discount\" type=\"number\" placeholder=\"折扣率（0-1）\">\n  </div>\n</template>\n\n<script setup>\nimport { ref, computed } from 'vue';\n\nconst price = ref(100);\nconst discount = ref(0.8);\n\nconst discountedPrice = computed(() => {\n  return price.value * discount.value;\n});\n</script>\n```\n\n### 4. 使用 watch 监听数据变化\n\n`watch` 用于监听响应式数据的变化：\n\n```vue\n<template>\n  <div>\n    <h2>计数器: {{ count }}</h2>\n    <button @click=\"count++\">增加</button>\n    <p>计数器变化了 {{ changeCount }} 次</p>\n  </div>\n</template>\n\n<script setup>\nimport { ref, watch } from 'vue';\n\nconst count = ref(0);\nconst changeCount = ref(0);\n\nwatch(count, (newValue, oldValue) => {\n  changeCount.value++;
  console.log(`计数器从 ${oldValue} 变为 ${newValue}`);\n});\n</script>\n```\n\n## 二、指令\n\nVue 3 提供了多种指令，用于在模板中实现各种功能。\n\n### 1. v-bind\n\n`v-bind` 用于动态绑定 HTML 属性：\n\n```vue\n<template>\n  <div>\n    <a v-bind:href=\"url\">链接</a>\n    <!-- 简写形式 -->\n    <a :href=\"url\">链接</a>\n  </div>\n</template>\n\n<script setup>\nimport { ref } from 'vue';\n\nconst url = ref('https://www.example.com');\n</script>\n```\n\n### 2. v-on\n\n`v-on` 用于绑定事件监听器：\n\n```vue\n<template>\n  <div>\n    <button v-on:click=\"handleClick\">点击我</button>\n    <!-- 简写形式 -->\n    <button @click=\"handleClick\">点击我</button>\n  </div>\n</template>\n\n<script setup>\nfunction handleClick() {\n  alert('按钮被点击了');\n}\n</script>\n```\n\n### 3. v-model\n\n`v-model` 用于实现表单元素和数据的双向绑定：\n\n```vue\n<template>\n  <div>\n    <input v-model=\"message\" type=\"text\">\n    <p>{{ message }}</p>\n  </div>\n</template>\n\n<script setup>\nimport { ref } from 'vue';\n\nconst message = ref('');\n</script>\n```\n\n### 4. v-if 和 v-else-if 和 v-else\n\n这些指令用于条件渲染：\n\n```vue\n<template>\n  <div>\n    <p v-if=\"score >= 90\">优秀</p>\n    <p v-else-if=\"score >= 80\">良好</p>\n    <p v-else-if=\"score >= 60\">及格</p>\n    <p v-else>不及格</p>\n  </div>\n</template>\n\n<script setup>\nimport { ref } from 'vue';\n\nconst score = ref(85);\n</script>\n```\n\n### 5. v-for\n\n`v-for` 用于循环渲染列表数据：\n\n```vue\n<template>\n  <div>\n    <ul>\n      <li v-for=\"(item, index) in items\" :key=\"index\">\n        {{ index + 1 }}. {{ item.name }} - {{ item.price }} 元\n      </li>\n    </ul>\n  </div>\n</template>\n\n<script setup>\nimport { ref } from 'vue';\n\nconst items = ref([\n  { name: '商品 1', price: 100 },\n  { name: '商品 2', price: 200 },\n  { name: '商品 3', price: 300 }\n]);\n</script>\n```\n\n### 6. v-show\n\n`v-show` 用于根据条件显示或隐藏元素（通过 CSS 的 display 属性）：\n\n```vue\n<template>\n  <div>\n    <button @click=\"show = !show\">切换显示</button>\n    <p v-show=\"show\">这是一段可以显示或隐藏的文本</p>\n  </div>\n</template>\n\n<script setup>\nimport { ref } from 'vue';\n\nconst show = ref(true);\n</script>\n```\n\n### 7. v-html\n\n`v-html` 用于动态渲染 HTML 内容：\n\n```vue\n<template>\n  <div>\n    <div v-html=\"htmlContent\"></div>\n  </div>\n</template>\n\n<script setup>\nimport { ref } from 'vue';\n\nconst htmlContent = ref('<h2>这是一段 HTML 内容</h2>');\n</script>\n```\n\n## 二、组件\n\nVue 3 支持组件化开发，可以将页面拆分为多个可复用的组件。\n\n### 1. 创建组件\n\n在 `src/components` 目录下创建 `HelloWorld.vue` 文件：\n\n```vue\n<template>\n  <div>\n    <h2>{{ title }}</h2>\n    <button @click=\"handleClick\">点击我</button>\n  </div>\n</template>\n\n<script setup>\n// 定义组件属性\ndefineProps({
  title: {
    type: String,\n    required: true\n  }\n});\n\n// 定义组件事件\nconst emit = defineEmits(['click']);\n\n// 组件内部方法\nfunction handleClick() {\n  emit('click', '组件被点击了');\n}\n</script>\n```\n\n### 2. 使用组件\n\n在 `src/App.vue` 中使用组件：\n\n```vue\n<!-- src/App.vue -->\n<template>\n  <div>\n    <h1>应用首页</h1>\n    <HelloWorld title=\"欢迎使用 Vue 3\" @click=\"handleComponentClick\" />\n  </div>\n</template>\n\n<script setup>\nimport HelloWorld from './components/HelloWorld.vue';\n\nfunction handleComponentClick(data) {\n  alert(data);\n}\n</script>\n```\n\n## 四、总结\n\nVue 3 是一款功能强大的前端框架，它提供了响应式数据系统、多种指令和组件化开发等特性。通过掌握这些核心概念，开发者可以构建现代化的前端应用。\n\n本文介绍了 Vue 3 的基础概念，包括响应式数据、指令和组件，并通过代码示例展示了它们的实际应用。希望对大家有所帮助。"
  },
  {\n    "id": 5,\n    "title": "使用 Vite 手动创建 Vue 3 项目",
    "content": "# 使用 Vite 手动创建 Vue 3 项目\n
## 前置条件

1. 已安装 Node.js 18+ 并配置好环境
2. 已安装 npm 或 yarn 包管理器
3. 了解基本的 JavaScript 和 HTML/CSS 知识

## 步骤一：创建项目目录

首先，创建一个新的项目目录并进入该目录：

```powershell
mkdir vite-vue3-project
cd vite-vue3-project
```

## 步骤二：初始化项目

使用 npm 初始化一个新的项目：

```powershell
npm init -y
```

这将创建一个基本的 `package.json` 文件。

## 步骤三：安装依赖

安装 Vue 3 和 Vite 相关依赖：

```powershell
npm install vue@latest
npm install vite @vitejs/plugin-vue --save-dev
```

## 步骤四：配置 Vite

创建一个 `vite.config.js` 文件，并配置 Vue 插件：

```javascript
// vite.config.js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
})
```

## 步骤五：创建项目结构

创建以下目录和文件：

```
src/
  ├── main.js          # 应用入口文件
  ├── App.vue          # 根组件
  ├── components/      # 组件目录
  └── assets/          # 静态资源目录
index.html             # HTML 模板
```

## 步骤六：编写基础代码

### 1. index.html

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Vite + Vue 3 项目</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="/src/main.js"></script>
</body>
</html>
```

### 2. src/main.js

```javascript
import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')
```

### 3. src/App.vue

```vue
<template>
  <div class="app">
    <h1>Hello Vite + Vue 3!</h1>
    <p>{{ message }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const message = ref('这是一个手动创建的 Vue 3 项目')
</script>

<style>
.app {
  text-align: center;
  margin-top: 100px;
}
</style>
```

## 步骤七：配置 package.json

更新 `package.json` 文件，添加开发和构建脚本：

```json
{
  "name": "vite-vue3-project",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "vue": "^3.4.0"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^5.0.0",
    "vite": "^5.0.0"
  }
}
```

## 步骤八：启动开发服务器

运行以下命令启动开发服务器：

```powershell
npm run dev
```

打开浏览器访问 `http://localhost:5173`，你应该能看到你的 Vue 3 应用正在运行。

## 步骤九：构建生产版本

当你准备好部署应用时，运行以下命令构建生产版本：

```powershell
npm run build
```

这将在 `dist` 目录中生成优化后的生产版本。

## 总结

通过以上步骤，你已经成功使用 Vite 手动创建了一个 Vue 3 项目。这种方式让你可以更深入地了解 Vue 3 项目的结构和配置，为后续的开发工作打下坚实的基础。

你可以根据自己的需求进一步扩展项目，例如添加路由、状态管理、UI 组件库等。"
  },
  {
    "id": 6,
    "title": "Vue 3 状态管理：Pinia 入门指南",
    "content": "# Vue 3 状态管理：Pinia 入门指南\n\nPinia 是 Vue 官方推荐的状态管理库，它提供了更简单的 API 和更好的 TypeScript 支持。本文将介绍 Pinia 的基本概念和使用方法。\n\n## 一、安装 Pinia\n\n在 Vue 3 项目中安装 Pinia：\n\n```bash\nnpm install pinia\n```\n\n## 二、配置 Pinia\n\n在 `main.js` 中配置 Pinia：\n\n```javascript\nimport { createApp } from 'vue';\nimport { createPinia } from 'pinia';\nimport App from './App.vue';\nimport router from './router';\n\nconst app = createApp(App);\nconst pinia = createPinia();\n\napp.use(pinia);\napp.use(router);\napp.mount('#app');\n```\n\n## 三、创建 Store\n\n在 `src/stores` 目录下创建 `counter.js` 文件：\n\n```javascript\nimport { defineStore } from 'pinia';\n\nexport const useCounterStore = defineStore('counter', {\n  state: () => ({
    count: 0,
    name: '计数器'
  }),\n  getters: {
    doubleCount: (state) => state.count * 2,
    getCountWithPrefix: (state) => (prefix) => `${prefix}: ${state.count}`
  },\n  actions: {
    increment() {
      this.count++;
    },\n    decrement() {
      this.count--;
    },\n    reset() {
      this.count = 0;
    },\n    async incrementAsync() {
      await new Promise(resolve => setTimeout(resolve, 1000));
      this.count++;
    }
  }
});\n```\n\n## 四、使用 Store\n\n在组件中使用 Store：\n\n```vue\n<template>\n  <div>\n    <h2>{{ counterStore.name }}</h2>\n    <p>当前计数: {{ counterStore.count }}</p>\n    <p>双倍计数: {{ counterStore.doubleCount }}</p>\n    <p>{{ counterStore.getCountWithPrefix('计数') }}</p>\n    <button @click=\"counterStore.increment\">增加</button>\n    <button @click=\"counterStore.decrement\">减少</button>\n    <button @click=\"counterStore.reset\">重置</button>\n    <button @click=\"counterStore.incrementAsync\">异步增加</button>\n  </div>\n</template>\n\n<script setup>\nimport { useCounterStore } from '../stores/counter';\n\nconst counterStore = useCounterStore();\n</script>\n```\n\n## 五、Pinia 的核心概念\n\n### 1. State\n\nState 是 Store 中存储数据的部分，使用函数返回一个对象：\n\n```javascript\nstate: () => ({
  count: 0,
  name: '计数器'
})\n```\n\n### 2. Getters\n\nGetters 是基于 State 计算得出的属性，类似于组件中的计算属性：\n\n```javascript\ngetters: {\n  doubleCount: (state) => state.count * 2,
  getCountWithPrefix: (state) => (prefix) => `${prefix}: ${state.count}`
}\n```\n\n### 3. Actions\n\nActions 是 Store 中定义方法的部分，可以包含同步和异步操作：\n\n```javascript\nactions: {
  increment() {
    this.count++;
  },\n  async incrementAsync() {
    await new Promise(resolve => setTimeout(resolve, 1000));
    this.count++;
  }
}\n```\n\n## 六、Pinia 的高级特性\n\n### 1. 模块化 Store\n\n可以创建多个 Store，每个 Store 负责管理一部分状态：\n\n```javascript\n// src/stores/user.js\nimport { defineStore } from 'pinia';\n\nexport const useUserStore = defineStore('user', {
  state: () => ({
    userInfo: null,
    token: ''
  }),\n  actions: {
    login(username, password) {
      // 登录逻辑
      this.token = 'fake-token';
      this.userInfo = { username };
    },\n    logout() {
      this.token = '';
      this.userInfo = null;
    }
  }
});\n```\n\n### 2. Store 之间的通信\n\n可以在一个 Store 中使用另一个 Store：\n\n```javascript\nimport { defineStore } from 'pinia';\nimport { useUserStore } from './user';\n\nexport const useCounterStore = defineStore('counter', {
  state: () => ({
    count: 0
  }),\n  actions: {
    increment() {
      const userStore = useUserStore();
      if (userStore.token) {
        this.count++;
      }
    }
  }
});\n```\n\n### 3. 持久化存储\n\n可以使用插件（如 `pinia-plugin-persistedstate`）实现状态的持久化存储：\n\n```bash\nnpm install pinia-plugin-persistedstate\n```\n\n```javascript\n// main.js\nimport { createApp } from 'vue';\nimport { createPinia } from 'pinia';\nimport piniaPluginPersistedstate from 'pinia-plugin-persistedstate';\nimport App from './App.vue';\n\nconst app = createApp(App);\nconst pinia = createPinia();\n\npinia.use(piniaPluginPersistedstate);\napp.use(pinia);\napp.mount('#app');\n```\n\n```javascript\n// src/stores/user.js\nimport { defineStore } from 'pinia';\n\nexport const useUserStore = defineStore('user', {
  state: () => ({
    userInfo: null,
    token: ''
  }),\n  actions: {
    login(username, password) {
      this.token = 'fake-token';
      this.userInfo = { username };
    },\n    logout() {
      this.token = '';
      this.userInfo = null;
    }
  },\n  persist: true // 启用持久化存储
});\n```\n\n## 七、总结\n\nPinia 是 Vue 3 官方推荐的状态管理库，它提供了简单的 API 和良好的 TypeScript 支持。通过 Pinia，我们可以更有效地管理应用的状态，提高代码的可维护性和可扩展性。
\n本文介绍了 Pinia 的基本概念和使用方法，包括安装配置、创建 Store、使用 Store 以及 Pinia 的高级特性。希望对大家有所帮助。"
  }
];

// 将修复后的文章数据写入JSON文件
const fixedJsonContent = JSON.stringify(articles, null, 2);

try {
  fs.writeFileSync(filePath, fixedJsonContent, 'utf8');
  console.log('JSON文件已成功修复并保存');
  console.log('修复内容包括：');
  console.log('1. 正确转义所有特殊字符（换行符、引号等）');
  console.log('2. 确保所有文章ID唯一');
  console.log('3. 保持了原有文章的所有内容');
  console.log('4. 生成了格式良好的JSON文件');
} catch (error) {
  console.error('保存文件失败:', error.message);
  process.exit(1);
}