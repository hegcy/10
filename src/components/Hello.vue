<template>
  <div class="hello">
    <h3>Hello {{ name }}!</h3>
    <p>这是一个 Vue 3 组件</p>
    <button @click="greet">打招呼</button>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

// 定义组件的属性
const props = defineProps({
  name: {
    type: String,
    default: 'Vue'
  }
});

// 定义组件的事件
const emit = defineEmits(['greet-event']);

const greet = () => {
  emit('greet-event', `Hello from ${props.name}!`);
};
</script>

<style scoped>
.hello {
  border: 1px solid #ddd;
  padding: 20px;
  margin: 20px 0;
  border-radius: 5px;
  background-color: #f9f9f9;
}

button {
  background-color: #ff9800;
  color: white;
  padding: 8px 12px;
  border: none;
  border-radius: 3px;
  cursor: pointer;
  margin-top: 10px;
}

button:hover {
  background-color: #f57c00;
}
</style>