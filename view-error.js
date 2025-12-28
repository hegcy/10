// 查看JSON错误位置的脚本
import fs from 'fs';

const data = fs.readFileSync('src/data/WenZhangShuJu.json', 'utf8');
const errorPos = 6866;
const contextSize = 100;

console.log('错误位置附近的内容:');
console.log('=' .repeat(50));
console.log(data.substring(Math.max(0, errorPos - contextSize), errorPos + contextSize));
console.log('=' .repeat(50));

// 查看完整的第三篇文章（ID:3）
const articlesStr = data.substring(0, errorPos + 1000);
const article3Start = articlesStr.indexOf('{\n    "id": 3');
const article3End = articlesStr.indexOf('},\n  {', article3Start) + 2;
if (article3Start !== -1 && article3End !== -1) {
  console.log('\n第三篇文章（ID:3）内容:');
  console.log('=' .repeat(50));
  console.log(articlesStr.substring(article3Start, article3End));
  console.log('=' .repeat(50));
}