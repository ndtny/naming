# 故障排除指南

## 🚨 点击"开始甄选雅名"没有反应？

### 快速诊断步骤

1. **打开浏览器开发者工具** (按F12)
2. **查看Console标签**，看是否有错误信息
3. **刷新页面**，查看初始化日志

### 常见问题和解决方案

#### 1. JavaScript错误
**症状**: Console中显示红色错误信息
**解决方案**:
- 检查是否有文件加载失败
- 确保所有JS文件都正确加载
- 刷新页面重试

#### 2. 表单验证失败
**症状**: 点击按钮没有反应，Console显示"表单数据无效"或"An invalid form control with name='gender' is not focusable"
**解决方案**:
- 确保必填字段都已填写：
  - 姓氏（必填）
  - 性别（必填）⚠️ **必须选择男或女**
  - 出生日期（必填）
- 检查输入内容是否符合要求
- **特别注意**：性别选择是必填项，必须选择其中一个选项

#### 3. AI功能配置问题
**症状**: 启用AI后无法生成名字
**解决方案**:
1. 检查AI功能是否已启用
2. 确认API密钥已正确配置
3. 点击"测试连接"验证配置

#### 4. 网络连接问题
**症状**: 加载缓慢或失败
**解决方案**:
- 检查网络连接
- 尝试刷新页面
- 检查防火墙设置

## 🔧 详细调试步骤

### 步骤1: 检查页面初始化
在浏览器Console中执行：
```javascript
console.log('命名工具状态:', window.namingTool);
console.log('AI UI状态:', window.aiUI);
```

如果显示`undefined`，说明初始化失败，需要刷新页面。

### 步骤2: 测试表单数据获取
```javascript
if (window.namingTool) {
    const formData = window.namingTool.getFormData();
    console.log('表单数据:', formData);
}
```

### 步骤3: 测试传统算法
```javascript
if (window.namingTool) {
    window.namingTool.generateTraditional({
        surname: '测试',
        gender: 'male',
        birthDate: '2025-01-01',
        birthTime: 'zi',
        avoidChars: [],
        preferences: ['traditional']
    });
}
```

### 步骤4: 测试AI配置
```javascript
// 检查AI设置
const settings = JSON.parse(localStorage.getItem('aiSettings') || '{}');
console.log('AI设置:', settings);

// 检查AI服务状态
console.log('AI服务:', window.aiUI?.isAIEnabled);
console.log('API密钥配置:', !!settings.apiKey);
```

### 步骤5: 测试千帆API
```javascript
fetch('https://qianfan.baidubce.com/v2/chat/completions', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer bce-v3/ALTAK-8fa8QfkHrE88kq9SRxUTZ/fa8d7801bc5f2d98674e70d2fc7aa4e799150fdb'
    },
    body: JSON.stringify({
        model: 'deepseek-v3.1-250821',
        messages: [
            { role: 'system', content: '你是起名师' },
            { role: 'user', content: '生成一个名字' }
        ],
        temperature: 0.7,
        max_tokens: 100
    })
})
.then(response => response.json())
.then(data => console.log('API测试成功:', data))
.catch(error => console.error('API测试失败:', error));
```

## 🧪 使用调试页面

访问 `http://127.0.0.1:3000/debug-test.html` 使用专门的调试工具：

1. **测试传统算法** - 验证基础功能
2. **测试千帆API** - 验证网络连接
3. **测试AI配置** - 检查组件加载
4. **完整流程测试** - 端到端验证

## 📋 常见错误信息对照表

| 错误信息 | 原因 | 解决方案 |
|---------|------|----------|
| `Cannot read property of undefined` | 对象未初始化 | 刷新页面 |
| `Failed to fetch` | 网络请求失败 | 检查网络和API配置 |
| `Form data is invalid` | 表单验证失败 | 填写必填字段 |
| `API key not configured` | API密钥未配置 | 配置千帆API密钥 |
| `AI service not loaded` | AI服务未加载 | 检查脚本加载顺序 |

## 🔄 重置步骤

如果问题持续存在，尝试重置：

1. **清除浏览器缓存**
   - Ctrl+Shift+Delete (Windows)
   - Cmd+Shift+Delete (Mac)

2. **清除本地存储**
   ```javascript
   localStorage.clear();
   location.reload();
   ```

3. **重置AI设置**
   ```javascript
   localStorage.removeItem('aiSettings');
   location.reload();
   ```

## 📞 获取帮助

如果以上步骤都无法解决问题：

1. **截图错误信息** - 包括Console中的完整错误
2. **记录操作步骤** - 详细描述你做了什么
3. **提供浏览器信息** - 浏览器类型和版本
4. **检查网络环境** - 是否在公司/学校网络中

## 💡 预防措施

1. **定期保存设置** - AI配置会自动保存，但建议定期备份
2. **网络稳定** - 使用稳定的网络连接，特别是使用AI功能时
3. **浏览器更新** - 保持浏览器为最新版本
4. **避免多标签** - 关闭不必要的标签页，释放内存

---

**🎯 大部分问题都可以通过刷新页面和检查表单填写来解决！**