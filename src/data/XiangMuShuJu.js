export const projects = [
  {
    id: 1,
    name: "个人博客网站",
    category: "前端开发",
    technology: "Vue 3, Vite, Vue Router",
    description: "使用Vue 3构建的响应式个人博客网站，支持文章分类、留言功能等。",
    link: "#",
    status: "已完成"
  },
  {
    id: 2,
    name: "游戏数据分析工具",
    category: "数据分析",
    technology: "Python, Pandas, Matplotlib",
    description: "一个用于分析游戏数据的工具，可以生成各种统计图表和报告。",
    link: "#",
    status: "开发中"
  },
  {
    id: 3,
    name: "待办事项应用",
    category: "全栈开发",
    technology: "Vue 3, Express, MongoDB",
    description: "一个功能完整的待办事项应用，支持任务管理、标签分类等功能。",
    link: "#",
    status: "已完成"
  },
  {
    id: 4,
    name: "网页涂鸦项目",
    category: "前端开发",
    technology: "Vue 3, Canvas API",
    description: "一个基于Canvas API的网页涂鸦应用，支持多种画笔颜色、大小调整和橡皮擦功能。",
    link: "/projects/tuya",
    status: "已完成"
  }
]

// 添加项目
const addProject = (project) => {
  const newProject = {
    id: Date.now(),
    ...project
  }
  projects.push(newProject)
  return newProject
}

// 更新项目
const updateProject = (id, updatedProject) => {
  const index = projects.findIndex(project => project.id === id)
  if (index !== -1) {
    projects[index] = {
      ...projects[index],
      ...updatedProject
    }
    return projects[index]
  }
  return null
}

export { addProject, updateProject }