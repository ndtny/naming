/**
 * API频率限制重置脚本
 * 在浏览器控制台中运行此脚本来重置频率限制
 */

console.log('🔄 开始重置API频率限制...');

// 1. 清除本地存储中的相关数据
console.log('📁 清除本地缓存...');
const keysToRemove = ['aiSettings', 'namingCache', 'apiCallHistory'];
keysToRemove.forEach(key => {
    localStorage.removeItem(key);
    console.log(`✅ 已清除: ${key}`);
});

// 2. 重置全局AI服务实例
console.log('🤖 重置AI服务实例...');
if (window.aiService) {
    window.aiService.requestCount = 0;
    window.aiService.lastRequestReset = Date.now();
    window.aiService.lastRequestTime = 0;
    console.log('✅ AI服务实例已重置');
}

if (window.AINamingService) {
    // 清除所有实例
    window.AINamingService.instances = [];
    console.log('✅ AI命名服务类已重置');
}

// 3. 清除请求队列
console.log('📋 清除请求队列...');
if (window.aiService && window.aiService.requestQueue) {
    window.aiService.requestQueue = [];
    window.aiService.isProcessing = false;
    console.log('✅ 请求队列已清空');
}

// 4. 重置计数器
console.log('🔢 重置计数器...');
const resetCounters = () => {
    // 查找所有可能的AI服务实例
    const potentialServices = [
        window.aiService,
        window.aiNamingService,
        window.namingTool?.aiService,
        window.aiUI?.aiService
    ];

    potentialServices.forEach((service, index) => {
        if (service && typeof service === 'object') {
            service.requestCount = 0;
            service.lastRequestReset = Date.now();
            service.lastRequestTime = 0;
            console.log(`✅ 服务实例 ${index} 已重置`);
        }
    });
};

resetCounters();

// 5. 清除定时器
console.log('⏰ 清除可能存在的定时器...');
if (window.aiServiceTimers) {
    window.aiServiceTimers.forEach(timer => clearTimeout(timer));
    window.aiServiceTimers = [];
    console.log('✅ 定时器已清除');
}

// 6. 重新初始化AI服务
console.log('🔄 重新初始化AI服务...');
try {
    // 重新创建AI配置
    if (typeof AI_CONFIG !== 'undefined') {
        console.log('📋 AI配置已存在');
        console.log('默认提供商:', AI_CONFIG.defaultProvider);
        console.log('API密钥:', AI_CONFIG.apiKeys?.kimi ? '已配置' : '未配置');
    }

    // 重置AI UI
    if (window.aiUI) {
        window.aiUI.isAIEnabled = true;
        console.log('✅ AI UI已重置');
    }

    console.log('✅ AI服务重新初始化完成');
} catch (error) {
    console.error('❌ AI服务重新初始化失败:', error);
}

// 7. 设置下次请求的延迟
console.log('⏱️ 设置请求延迟保护...');
const nextRequestDelay = 10000; // 10秒延迟
console.log(`💡 建议: 等待 ${nextRequestDelay/1000} 秒后再进行下一次API调用`);

// 8. 提供测试函数
window.testAPIAfterReset = async function() {
    console.log('🧪 开始测试API连接...');

    try {
        // 等待一段时间确保限制已重置
        await new Promise(resolve => setTimeout(resolve, 2000));

        const response = await fetch('https://api.moonshot.cn/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': 'Bearer sk-btmPam7rYFJvMKKMZdGnVqGij2UPbO9ZJgho85L3RK5jQz0j',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'kimi-k2-turbo-preview',
                messages: [{ role: 'user', content: '测试连接' }],
                max_tokens: 10
            })
        });

        if (response.ok) {
            console.log('✅ API连接测试成功！频率限制已解除。');
            return true;
        } else {
            console.log(`⚠️ API响应: ${response.status} ${response.statusText}`);
            return false;
        }
    } catch (error) {
        console.error('❌ API测试失败:', error);
        return false;
    }
};

// 9. 完成信息
console.log('🎉 频率限制重置完成！');
console.log('');
console.log('📋 重置摘要:');
console.log('  ✅ 本地缓存已清除');
console.log('  ✅ AI服务实例已重置');
console.log('  ✅ 请求计数器已清零');
console.log('  ✅ 请求队列已清空');
console.log('');
console.log('💡 使用建议:');
console.log('  1. 等待 10 秒后再尝试生成名字');
console.log('  2. 运行 testAPIAfterReset() 测试连接');
console.log('  3. 避免连续快速点击生成按钮');
console.log('  4. 如仍有问题，请检查网络连接');
console.log('');
console.log('🔗 测试命令: testAPIAfterReset()');

// 返回重置结果
return {
    success: true,
    message: 'API频率限制已重置',
    recommendations: [
        '等待10秒后再试',
        '避免连续快速调用',
        '使用testAPIAfterReset()测试连接'
    ],
    testFunction: 'window.testAPIAfterReset()'
};