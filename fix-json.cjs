const fs = require('fs');

// 读取JSON文件
fs.readFile('src/data/WenZhangShuJu.json', 'utf8', (err, data) => {
  if (err) {
    console.error('读取文件失败:', err);
    return;
  }

  try {
    // 尝试直接解析JSON
    const parsedData = JSON.parse(data);
    console.log('JSON格式正确，文件包含', parsedData.length, '篇文章');
  } catch (e) {
    console.log('JSON解析错误:', e.message);
    console.log('尝试修复JSON格式...');

    // 修复双引号转义问题
    let fixedData = data;
    
    // 修复未转义的双引号
    fixedData = fixedData.replace(/(?<!\\)"(?=[^{}\[\],:\s"\\]*[^{}\[\],:\s"\\])/g, '\\"');
    
    try {
      // 尝试解析修复后的JSON
      const parsedFixedData = JSON.parse(fixedData);
      console.log('JSON修复成功，文件包含', parsedFixedData.length, '篇文章');
      
      // 保存修复后的JSON文件
      fs.writeFile('src/data/WenZhangShuJu.json.fixed', fixedData, 'utf8', (writeErr) => {
        if (writeErr) {
          console.error('保存修复后的文件失败:', writeErr);
        } else {
          console.log('修复后的JSON文件已保存为 WenZhangShuJu.json.fixed');
        }
      });
    } catch (fixedErr) {
      console.error('修复后仍有错误:', fixedErr.message);
      console.log('修复失败，请手动检查文件');
    }
  }
});
