import { readFileSync, writeFileSync } from 'fs';

// 读取JSON文件
const filePath = 'src/data/WenZhangShuJu.json';
let content = readFileSync(filePath, 'utf8');

// 1. 移除所有BOM字符
content = content.replace(/^\uFEFF/, '');

// 2. 修复未转义的换行符、制表符
// 只修复在字符串内部的控制字符
content = content.replace(/"(.*?)(?<!\\)"/gs, (match) => {
  // 保留引号，只处理引号内的内容
  const innerContent = match.slice(1, -1);
  const fixedInnerContent = innerContent
    .replace(/\n/g, '\\n')      // 转义换行符
    .replace(/\t/g, '\\t')      // 转义制表符
    .replace(/\r/g, '\\r')      // 转义回车符
    .replace(/\f/g, '\\f')      // 转义换页符
    .replace(/\b/g, '\\b');     // 转义退格符
  return `"${fixedInnerContent}"`;
});

// 3. 修复未转义的双引号
// 确保只转义字符串内部的双引号，不影响JSON结构
content = content.replace(/"(.*?)(?<!\\)"/gs, (match) => {
  return match.replace(/(?<!\\)"/g, '\\"');
});

// 4. 验证JSON语法
let fixedContent;
try {
  fixedContent = JSON.parse(content);
  console.log('JSON修复成功！');
} catch (error) {
  console.error('JSON修复失败:', error.message);
  console.log('修复后的内容:', content);
  process.exit(1);
}

// 5. 格式化并保存修复后的JSON
writeFileSync(filePath, JSON.stringify(fixedContent, null, 2), 'utf8');
console.log('修复后的JSON已保存到', filePath);
