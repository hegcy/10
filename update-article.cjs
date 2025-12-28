const fs = require('fs');

// 读取JSON文件
const jsonData = fs.readFileSync('./src/data/WenZhangShuJu.json', 'utf8');
const data = JSON.parse(jsonData);

// 找到id为5的文章
const articleIndex = data.findIndex(item => item.id === 5);
if (articleIndex === -1) {
  console.error('找不到id为5的文章');
  process.exit(1);
}

const article = data[articleIndex];

// 定义要添加的准备工作部分（使用JSON字符串转义）
const prepWork = "## 准备工作\n\n### 1. 下载和安装 Node.js\n\nVue 3 项目通常使用 Vite 或 Vue CLI 进行创建，这两者都需要 Node.js 环境。首先需要下载并安装 Node.js：\n\n1. 访问 [Node.js 官方网站](https://nodejs.org/zh-cn/)\n2. 下载适合你操作系统的 LTS 版本（长期支持版本）\n3. 按照安装向导进行安装\n\n安装完成后，可以在命令行中运行以下命令验证安装是否成功：\n\n```bash\nnode -v\nnpm -v\n```\n\n如果能看到版本号，说明 Node.js 安装成功。\n\n### 2. 创建 Vue 3 项目\n\n#### 使用 Vite 创建（推荐）\n\nVite 是 Vue 团队开发的新一代前端构建工具，具有更快的启动和热更新速度。\n\n在命令行中运行以下命令创建 Vue 3 项目：\n\n```bash\nnpm create vite@latest my-vue-app -- --template vue\ncd my-vue-app\nnpm install\nnpm run dev\n```\n\n#### 使用 Vue CLI 创建\n\nVue CLI 是官方提供的另一个 Vue 项目脚手架：\n\n```bash\nnpm install -g @vue/cli\nvue create my-vue-app\ncd my-vue-app\nnpm run serve\n```\n\n### 3. 直接引入 Vue 3\n\n如果你不想创建完整的 Vue 3 项目，也可以直接在 HTML 文件中引入 Vue 3：\n\n```html\n<!DOCTYPE html>\n<html lang=\"zh-CN\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Vue 3 示例</title>\n</head>\n<body>\n  <div id=\"app\">{{ message }}</div>\n\n  <!-- 引入 Vue 3 -->\n  <script src=\"https://unpkg.com/vue@3/dist/vue.global.js\"></script>\n  \n  <script>\n    const { createApp } = Vue;\n    \n    createApp({\n      data() {\n        return {\n          message: \'Hello Vue 3!\'\n        }\n      }\n    }).mount(\'#app\');\n  </script>\n</body>\n</html>\n```\n\n";

// 在文章中插入准备工作部分
const content = article.content;
const insertPosition = content.indexOf('## 一、响应式数据');
if (insertPosition === -1) {
  console.error('找不到插入位置');
  process.exit(1);
}

const newContent = content.slice(0, insertPosition) + prepWork + content.slice(insertPosition);
article.content = newContent;

// 写回文件
fs.writeFileSync('./src/data/WenZhangShuJu.json', JSON.stringify(data, null, 2));

console.log('✅ 已成功添加 Vue 3 下载和安装部分！');
