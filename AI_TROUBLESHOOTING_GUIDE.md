# AI服务故障排除指南

## 🚨 问题：AI服务暂时不可用

如果您看到"AI服务暂时不可用，请检查网络连接或稍后重试"的错误信息，请按照以下步骤进行排查。

## 🔍 快速诊断步骤

### 1. 使用内置诊断工具
- 在页面右下角点击"🔧 诊断"按钮
- 这将打开专门的AI服务诊断页面
- 运行完整的连接测试

### 2. 浏览器控制台快速测试
1. 按 `F12` 打开开发者工具
2. 在Console标签页中粘贴以下代码：
```javascript
// 加载测试脚本
fetch('quick-api-test.js')
  .then(response => response.text())
  .then(script => eval(script))
  .then(() => {
    // 运行完整诊断
    fullDiagnosis();
  });
```

### 3. 手动检查清单
- ✅ 网络连接是否正常
- ✅ 是否能访问其他网站
- ✅ 防火墙是否阻止了请求
- ✅ 浏览器是否启用了JavaScript

## 🔧 常见问题及解决方案

### 问题1：网络连接问题
**症状**：
- `TypeError: Failed to fetch`
- `NetworkError when attempting to fetch resource`

**解决方案**：
1. 检查网络连接
2. 重启路由器
3. 尝试使用不同的网络（如手机热点）
4. 检查代理设置
5. 暂时禁用VPN

### 问题2：API密钥问题
**症状**：
- `401 Unauthorized`
- `403 Forbidden`

**解决方案**：
1. 验证API密钥是否正确
2. 检查密钥是否已过期
3. 确认密钥有足够的配额
4. 重新生成API密钥

### 问题3：服务端问题
**症状**：
- `500 Internal Server Error`
- `502 Bad Gateway`
- `503 Service Unavailable`

**解决方案**：
1. 稍等几分钟后重试
2. 检查Kimi服务状态页面
3. 尝试不同的时间访问

### 问题4：请求频率限制
**症状**：
- `429 Too Many Requests`

**解决方案**：
1. 等待一段时间后重试
2. 减少请求频率
3. 检查API配额使用情况

### 问题5：CORS问题
**症状**：
- `CORS policy error`
- `Access-Control-Allow-Origin` 错误

**解决方案**：
1. 确保通过 `http://` 或 `https://` 访问，不是 `file://`
2. 尝试使用不同的浏览器
3. 清除浏览器缓存和Cookie

## 🛠️ 高级诊断

### 检查请求详情
在浏览器开发者工具的Network标签页中：
1. 清除网络日志
2. 尝试生成名字
3. 查看失败的请求
4. 检查请求头、响应头和状态码

### 验证API端点
```bash
# 使用curl测试（需要安装curl）
curl -X POST "https://api.moonshot.cn/v1/chat/completions" \
  -H "Authorization: Bearer sk-btmPam7rYFJvMKKMZdGnVqGij2UPbO9ZJgho85L3RK5jQz0j" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "kimi-k2-turbo-preview",
    "messages": [{"role": "user", "content": "测试"}],
    "max_tokens": 10
  }'
```

## 📞 获取帮助

### 1. 收集错误信息
请记录以下信息以便获取帮助：
- 完整的错误消息
- 浏览器类型和版本
- 操作系统
- 网络环境
- 错误发生时间

### 2. 联系支持
- 检查Kimi官方文档
- 查看Kimi服务状态页面
- 联系技术支持

## 🔧 配置文件检查

### API配置验证
确保以下文件中的配置正确：
- `src/js/ai-config.js` - 主要配置文件
- `src/js/ai-naming-service.js` - 服务调用逻辑

### 验证配置项
```javascript
// 应该包含以下配置
{
    apiKey: 'sk-btmPam7rYFJvMKKMZdGnVqGij2UPbO9ZJgho85L3RK5jQz0j',
    baseUrl: 'https://api.moonshot.cn/v1',
    model: 'kimi-k2-turbo-preview'
}
```

## 🚀 恢复步骤

### 完全重置
如果问题持续存在：

1. **清除浏览器数据**
   - 清除缓存
   - 清除Cookie
   - 清除本地存储

2. **重置应用配置**
   ```javascript
   // 在控制台运行
   localStorage.clear();
   location.reload();
   ```

3. **重新启动服务**
   - 停止开发服务器
   - 重新运行 `npm run dev`

## ⚡ 预防措施

### 1. 定期检查API状态
- 使用监控工具检查API可用性
- 设置API调用频率限制

### 2. 备用配置
- 准备备用API密钥
- 了解备用服务提供商

### 3. 错误处理
- 确保有完善的错误处理机制
- 提供用户友好的错误提示

---

## 📝 快速命令参考

```javascript
// 快速测试API
fullDiagnosis();

// 测试网络连接
testNetwork();

// 测试API密钥
testAPIKey();

// 清除配置
localStorage.removeItem('aiSettings');

// 检查当前配置
console.log(JSON.parse(localStorage.getItem('aiSettings') || '{}'));
```

如果按照以上步骤仍然无法解决问题，请收集详细的错误信息并寻求技术支持。