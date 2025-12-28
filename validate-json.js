import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// 获取当前文件的目录
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 读取JSON文件
const jsonPath = path.join(__dirname, 'src', 'data', 'WenZhangShuJu.json');

console.log('开始验证 JSON 文件:', jsonPath);

try {
  // 读取文件内容
  const jsonContent = fs.readFileSync(jsonPath, 'utf8');
  console.log('文件读取成功');
  
  // 尝试解析JSON
  const articles = JSON.parse(jsonContent);
  console.log('JSON 解析成功');
  
  // 检查是否为数组
  if (!Array.isArray(articles)) {
    throw new Error('JSON 内容不是数组格式');
  }
  
  console.log(`共找到 ${articles.length} 篇文章`);
  
  // 检查所有ID是否唯一
  const ids = new Set();
  let duplicateIds = [];
  
  articles.forEach((article, index) => {
    // 检查每个对象是否有id和title属性
    if (!article.id) {
      console.warn(`第 ${index + 1} 篇文章缺少id属性`);
    }
    
    if (!article.title) {
      console.warn(`第 ${index + 1} 篇文章缺少title属性`);
    }
    
    if (!article.content) {
      console.warn(`第 ${index + 1} 篇文章缺少content属性`);
    }
    
    // 检查ID是否重复
    if (article.id) {
      if (ids.has(article.id)) {
        duplicateIds.push(article.id);
      } else {
        ids.add(article.id);
      }
    }
  });
  
  // 报告重复ID
  if (duplicateIds.length > 0) {
    console.error(`发现重复的文章ID: ${duplicateIds.join(', ')}`);
  } else {
    console.log('所有文章ID都是唯一的');
  }
  
  console.log('\nJSON 验证完成，文件格式正确！');
  
} catch (error) {
  console.error('JSON 验证失败:', error.message);
  console.error('错误详情:', error);
  process.exit(1);
}
