<template>
  <div class="user-card">
    <h4>{{ user.name }}</h4>
    <p>年龄：{{ user.age }}</p>
    <p v-if="user.email">邮箱：{{ user.email }}</p>
    <div class="user-actions">
      <button @click="editUser">编辑</button>
      <button @click="deleteUser">删除</button>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

// 定义组件的属性
const props = defineProps({
  user: {
    type: Object,
    required: true,
    default: () => ({
      name: '未知用户',
      age: 0
    })
  }
});

// 定义组件的事件
const emit = defineEmits(['edit', 'delete']);

const editUser = () => {
  emit('edit', props.user.id);
};

const deleteUser = () => {
  emit('delete', props.user.id);
};
</script>

<style scoped>
.user-card {
  border: 1px solid #e0e0e0;
  padding: 15px;
  margin: 10px 0;
  border-radius: 8px;
  background-color: #ffffff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.user-actions {
  margin-top: 15px;
}

button {
  padding: 6px 10px;
  border: none;
  border-radius: 3px;
  cursor: pointer;
  margin-right: 8px;
  font-size: 14px;
}

button:nth-child(1) {
  background-color: #2196F3;
  color: white;
}

button:nth-child(1):hover {
  background-color: #1976D2;
}

button:nth-child(2) {
  background-color: #f44336;
  color: white;
}

button:nth-child(2):hover {
  background-color: #d32f2f;
}
</style>