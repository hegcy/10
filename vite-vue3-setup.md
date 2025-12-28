# 使用 Vite 手动创建 Vue 3 项目

Vite 是一个新一代的前端构建工具，它提供了极速的开发体验。本文将详细介绍如何使用 Vite 手动创建 Vue 3 项目，并包含可直接复制的代码示例。

## 前置条件

在开始之前，请确保你的系统已安装以下软件：

- Node.js 14.18+ 或 16+
- npm 或 yarn 包管理器

你可以通过以下命令检查 Node.js 版本：

```bash
node --version
```

## 步骤一：初始化 Vite 项目

打开终端，运行以下命令初始化一个新的 Vite 项目：

```bash
npm create vite@latest my-vue3-project -- --template vue
```

或者使用 yarn：

```bash
yarn create vite my-vue3-project --template vue
```

参数说明：
- `my-vue3-project`：项目名称，你可以根据需要修改
- `--template vue`：指定使用 Vue 模板

## 步骤二：进入项目目录并安装依赖

创建项目后，进入项目目录：

```bash
cd my-vue3-project
```

然后安装项目依赖：

```bash
npm install
```

或者使用 yarn：

```bash
yarn install
```

## 步骤三：运行开发服务器

依赖安装完成后，运行以下命令启动开发服务器：

```bash
npm run dev
```

或者使用 yarn：

```bash
yarn dev
```

启动成功后，你会看到类似以下输出：

```
  VITE v7.3.0  ready in 333 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

现在，你可以在浏览器中访问 http://localhost:5173/ 查看项目。

## 步骤四：了解项目结构

创建的 Vue 3 项目结构如下：

```
my-vue3-project/
├── node_modules/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   └── vue.svg
│   ├── components/
│   │   └── HelloWorld.vue
│   ├── App.vue
│   ├── main.js
│   └── style.css
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

主要文件说明：
- `src/main.js`：项目入口文件
- `src/App.vue`：根组件
- `src/components/`：存放 Vue 组件
- `src/assets/`：存放静态资源
- `vite.config.js`：Vite 配置文件
- `package.json`：项目依赖和脚本配置

## 步骤五：创建一个简单的组件

让我们创建一个简单的组件来演示 Vue 3 的基本用法。

1. 在 `src/components/` 目录下创建一个新文件 `Greeting.vue`：

```vue
<template>
  <div class="greeting">
    <h2>{{ message }}</h2>
    <button @click="changeMessage">改变问候语</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const message = ref('你好，Vue 3！')

const changeMessage = () => {
  message.value = 'Hello, Vue 3!'  
}
</script>

<style scoped>
.greeting {
  text-align: center;
  margin: 2rem 0;
}

button {
  padding: 0.5rem 1rem;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #339966;
}
</style>
```

2. 在 `src/App.vue` 中使用这个组件：

```vue
<script setup>
import HelloWorld from './components/HelloWorld.vue'
import Greeting from './components/Greeting.vue'
</script>

<template>
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="/vite.svg" class="logo" alt="Vite logo" />
    </a>
    <a href="https://vuejs.org/" target="_blank">
      <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
    </a>
  </div>
  <Greeting />
  <HelloWorld msg="Vite + Vue" />
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
```

## 步骤六：构建生产版本

当你准备好部署项目时，可以运行以下命令构建生产版本：

```bash
npm run build
```

或者使用 yarn：

```bash
yarn build
```

构建完成后，生成的文件将放在 `dist/` 目录中，可以部署到任何静态文件服务器。

## 步骤七：预览生产版本

你可以使用以下命令预览构建后的生产版本：

```bash
npm run preview
```

或者使用 yarn：

```bash
yarn preview
```

## 总结

通过以上步骤，你已经成功使用 Vite 创建了一个 Vue 3 项目，并了解了项目的基本结构和使用方法。Vite 提供了极速的开发体验，结合 Vue 3 的 Composition API，可以让你更加高效地构建现代前端应用。

如果你想进一步学习 Vue 3，可以参考以下资源：
- [Vue 3 官方文档](https://vuejs.org/)
- [Vite 官方文档](https://vite.dev/) 

祝你使用 Vite 和 Vue 3 开发愉快！