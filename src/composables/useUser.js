import { ref, computed, onMounted } from 'vue'

// 用户登录状态
const isLoggedIn = ref(false)
const username = ref('')

// 初始化登录状态
onMounted(() => {
  // 从localStorage获取登录状态
  const storedIsLoggedIn = localStorage.getItem('isLoggedIn')
  const storedUsername = localStorage.getItem('username')
  
  if (storedIsLoggedIn === 'true') {
    isLoggedIn.value = true
    username.value = storedUsername || ''
  }
})

// 登录函数
const login = (user) => {
  isLoggedIn.value = true
  username.value = user
  localStorage.setItem('isLoggedIn', 'true')
  localStorage.setItem('username', user)
}

// 登出函数
const logout = () => {
  isLoggedIn.value = false
  username.value = ''
  localStorage.removeItem('isLoggedIn')
  localStorage.removeItem('username')
}

// 检查是否为管理员
const isAdmin = computed(() => {
  return isLoggedIn.value && username.value === 'hegcy'
})

export function useUser() {
  return {
    isLoggedIn,
    username,
    isAdmin,
    login,
    logout
  }
}