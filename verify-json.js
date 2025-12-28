import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, 'src', 'data', 'WenZhangShuJu.json');

try {
  // 读取并解析JSON文件
  const data = fs.readFileSync(filePath, 'utf8');
  const articles = JSON.parse(data);
  
  console.log(`JSON文件解析成功！`);
  console.log(`共包含 ${articles.length} 篇文章`);
  
  // 检查文章ID的唯一性
  const ids = new Set();
  let hasDuplicateId = false;
  
  articles.forEach((article, index) => {
    if (!article.id || ids.has(article.id)) {
      console.error(`文章 ${index + 1} (标题: ${article.title}) 存在重复ID或缺少ID: ${article.id}`);
      hasDuplicateId = true;
    } else {
      ids.add(article.id);
      console.log(`文章 ${article.id}: ${article.title}`);
    }
    
    // 检查是否包含必要字段
    if (!article.title || !article.content) {
      console.error(`文章 ${article.id} 缺少必要字段 (title或content)`);
    }
  });
  
  if (!hasDuplicateId) {
    console.log('✅ 所有文章ID都是唯一的');
  }
  
  console.log('\nJSON文件验证完成！');
  
} catch (error) {
  console.error('❌ JSON文件解析失败:', error.message);
  console.error('错误位置:', error.stack);
}
