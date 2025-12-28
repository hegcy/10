// 关于我的数据
export const aboutData = {
  name: "何广鑫",
  title: "广东科学技术职业学校的学生",
  bio: "热爱技术，喜欢分享，目前正在学习前端开发相关知识。",
  skills: [
    "HTML5", "CSS3", "JavaScript",
    "Vue.js", "Git", "Vite"
  ]
}

// 更新关于我的数据
export const updateAboutData = (newData) => {
  Object.assign(aboutData, newData)
  if (newData.skills) {
    aboutData.skills = newData.skills
  }
  return aboutData
}