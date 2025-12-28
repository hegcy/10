import fs from 'fs';

// 读取JSON文件
const filePath = 'src/data/WenZhangShuJu.json';
let rawData = fs.readFileSync(filePath, 'utf8');

// 修复未转义的换行符和其他控制字符
// 首先将文件内容按行分割，处理每一行后再重新组合
let lines = rawData.split('\n');
let fixedLines = [];

for (let i = 0; i < lines.length; i++) {
  let line = lines[i];
  
  // 跳过空行
  if (line.trim() === '') {
    fixedLines.push(line);
    continue;
  }
  
  // 检查是否在字符串内部（通过计算双引号的数量）
  let quoteCount = (line.match(/"/g) || []).length;
  let inString = quoteCount % 2 !== 0;
  
  // 处理字符串内部的换行符
  if (inString) {
    // 转义换行符和制表符
    line = line.replace(/\n/g, '\\n').replace(/\t/g, '\\t');
  }
  
  fixedLines.push(line);
}

// 重新组合文件内容
let fixedData = fixedLines.join('\n');

// 修复所有未转义的双引号（在字符串内部的）
// 使用正则表达式找到字符串内部未转义的双引号并转义它们
fixedData = fixedData.replace(/([^\\])"/g, '$1\\"');

// 修复可能的重复转义
fixedData = fixedData.replace(/\\\\"/g, '\\"');

// 尝试解析修复后的JSON
let jsonData;
try {
  jsonData = JSON.parse(fixedData);
  console.log('JSON修复成功！');
  console.log(`共有 ${jsonData.length} 篇文章`);
  
  // 检查是否有重复的id
  let ids = new Set();
  let hasDuplicate = false;
  jsonData.forEach((article, index) => {
    if (ids.has(article.id)) {
      console.log(`发现重复的id: ${article.id} 在第 ${index + 1} 篇文章`);
      hasDuplicate = true;
    } else {
      ids.add(article.id);
    }
  });
  
  if (!hasDuplicate) {
    console.log('所有文章id都是唯一的');
  }
  
  // 保存修复后的JSON文件
  fs.writeFileSync(filePath, JSON.stringify(jsonData, null, 2), 'utf8');
  console.log('修复后的JSON文件已保存');
} catch (error) {
  console.error('JSON修复失败:', error.message);
  console.error('错误位置:', error);
  
  // 将修复后的内容保存到临时文件以便检查
  fs.writeFileSync('temp-fixed.json', fixedData, 'utf8');
  console.log('修复后的内容已保存到 temp-fixed.json 供检查');
}