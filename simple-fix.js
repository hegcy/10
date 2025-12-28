import fs from 'fs';

// 直接读取现有JSON文件，然后用正则表达式修复常见问题
fs.readFile('./src/data/WenZhangShuJu.json', 'utf8', (err, data) => {
  if (err) {
    console.error('读取文件错误:', err);
    return;
  }
  
  try {
    // 修复常见的JSON格式问题
    let fixedData = data
      // 替换所有中文空格为英文空格
      .replace(/　/g, ' ') 
      // 替换所有中文引号为英文引号
      .replace(/“/g, '\"').replace(/”/g, '\"')
      // 转义所有未转义的换行符
      .replace(/(?<!\\)\n/g, '\\n')
      // 转义所有未转义的制表符
      .replace(/(?<!\\)\t/g, '\\t')
      // 修复数组和对象末尾的逗号
      .replace(/,\s*(]|})/g, '$1');
    
    // 尝试解析修复后的JSON
    const parsed = JSON.parse(fixedData);
    
    // 将正确解析后的JSON重新写回文件
    fs.writeFile('./src/data/WenZhangShuJu.json', JSON.stringify(parsed, null, 2), (writeErr) => {
      if (writeErr) {
        console.error('写入文件错误:', writeErr);
        return;
      }
      console.log('JSON文件修复成功！');
    });
    
  } catch (e) {
    console.error('修复后仍有错误:', e.message);
    console.log('错误位置:', e.stack);
  }
});
