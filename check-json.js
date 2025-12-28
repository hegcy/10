import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 读取JSON文件
const jsonPath = path.join(__dirname, 'src', 'data', 'WenZhangShuJu.json');

console.log('检查JSON文件格式...');

try {
  const data = fs.readFileSync(jsonPath, 'utf8');
  const articles = JSON.parse(data);
  
  console.log('✓ JSON格式正确');
  console.log(`✓ 共包含 ${articles.length} 篇文章`);
  
  // 检查ID是否有重复
  const ids = articles.map(article => article.id);
  const uniqueIds = new Set(ids);
  
  if (ids.length === uniqueIds.size) {
    console.log('✓ 所有ID都是唯一的');
  } else {
    console.log('✗ 存在重复ID');
    // 找出重复的ID
    const idCounts = {};
    ids.forEach(id => {
      idCounts[id] = (idCounts[id] || 0) + 1;
    });
    
    const duplicateIds = Object.keys(idCounts).filter(id => idCounts[id] > 1);
    console.log(`  重复的ID: ${duplicateIds.join(', ')}`);
  }
  
  // 检查Vue下载文章是否存在
  console.log('\n检查Vue下载文章...');
  const vueDownloadArticles = articles.filter(article => 
    article.title.includes('Vue') && article.content.includes('下载')
  );
  
  if (vueDownloadArticles.length > 0) {
    console.log('✓ 找到包含Vue下载内容的文章:');
    vueDownloadArticles.forEach(article => {
      console.log(`  - ${article.title} (ID: ${article.id})`);
      // 检查文章内容中是否包含下载相关的内容
      if (article.content.includes('node -v') || article.content.includes('npm create vite@latest')) {
        console.log('    ✅ 包含Node.js和Vue CLI下载步骤');
      }
    });
  } else {
    console.log('✗ 未找到包含Vue下载内容的文章');
    console.log('  所有文章标题:');
    articles.forEach(article => {
      console.log(`  - ${article.title} (ID: ${article.id})`);
    });
  }
  
  console.log('\nJSON检查完成！');
  
} catch (error) {
  console.log('✗ JSON格式错误:', error.message);
  process.exit(1);
}
