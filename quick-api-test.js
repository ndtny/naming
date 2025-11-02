// 快速Kimi API测试脚本
// 可以在浏览器控制台中运行

// API配置
const KIMI_CONFIG = {
    apiKey: 'sk-btmPam7rYFJvMKKMZdGnVqGij2UPbO9ZJgho85L3RK5jQz0j',
    baseUrl: 'https://api.moonshot.cn/v1',
    model: 'kimi-k2-turbo-preview'
};

// 快速测试函数
async function quickTest() {
    console.log('🚀 开始快速API测试...');
    console.log('📋 配置信息:', {
        baseUrl: KIMI_CONFIG.baseUrl,
        model: KIMI_CONFIG.model,
        apiKey: KIMI_CONFIG.apiKey.substring(0, 20) + '...'
    });

    try {
        console.log('📡 发送请求...');
        const startTime = Date.now();

        const response = await fetch(`${KIMI_CONFIG.baseUrl}/chat/completions`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${KIMI_CONFIG.apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: KIMI_CONFIG.model,
                messages: [
                    {
                        role: 'user',
                        content: '请简单回复：测试成功'
                    }
                ],
                temperature: 0.3,
                max_tokens: 20
            })
        });

        const endTime = Date.now();
        const responseTime = endTime - startTime;

        console.log(`⏱️ 响应时间: ${responseTime}ms`);
        console.log(`📊 状态码: ${response.status} ${response.statusText}`);

        if (!response.ok) {
            const errorText = await response.text();
            console.error('❌ 请求失败:', {
                status: response.status,
                statusText: response.statusText,
                body: errorText
            });
            return false;
        }

        const data = await response.json();
        console.log('✅ 请求成功!');
        console.log('📦 响应数据:', data);

        if (data.choices && data.choices[0] && data.choices[0].message) {
            const content = data.choices[0].message.content;
            console.log('🤖 AI回复:', content);
            console.log('📈 使用统计:', data.usage);
            console.log('🎉 API测试完全成功！');
            return true;
        } else {
            console.error('❌ 响应格式不正确');
            return false;
        }

    } catch (error) {
        console.error('💥 测试失败:', error);
        console.error('错误类型:', error.name);
        console.error('错误信息:', error.message);

        // 提供具体的诊断建议
        if (error.name === 'TypeError' && error.message.includes('fetch')) {
            console.log('💡 诊断建议: 可能是网络连接问题或CORS限制');
        } else if (error.message.includes('401')) {
            console.log('💡 诊断建议: API密钥无效或已过期');
        } else if (error.message.includes('403')) {
            console.log('💡 诊断建议: API访问权限不足');
        } else if (error.message.includes('429')) {
            console.log('💡 诊断建议: API调用频率超限');
        } else if (error.message.includes('500')) {
            console.log('💡 诊断建议: 服务器内部错误');
        }

        return false;
    }
}

// 测试网络连接
async function testNetwork() {
    console.log('🌐 测试网络连接...');

    try {
        // 测试基本网络连接
        const response = await fetch('https://httpbin.org/ip');
        if (response.ok) {
            console.log('✅ 基本网络连接正常');
        }
    } catch (error) {
        console.log('❌ 基本网络连接失败:', error.message);
    }

    try {
        // 测试域名解析
        const response = await fetch('https://api.moonshot.cn', { method: 'HEAD' });
        if (response.ok || response.status === 404) {
            console.log('✅ 域名解析正常');
        }
    } catch (error) {
        console.log('❌ 域名解析失败:', error.message);
    }
}

// 测试API密钥
async function testAPIKey() {
    console.log('🔑 测试API密钥...');

    try {
        const response = await fetch(`${KIMI_CONFIG.baseUrl}/models`, {
            headers: {
                'Authorization': `Bearer ${KIMI_CONFIG.apiKey}`
            }
        });

        if (response.ok) {
            console.log('✅ API密钥有效');
            const data = await response.json();
            console.log('📋 可用模型:', data.data?.map(m => m.id).join(', ') || '获取失败');
        } else {
            console.log(`❌ API密钥无效: ${response.status} ${response.statusText}`);
            const errorData = await response.json().catch(() => ({}));
            console.log('错误详情:', errorData);
        }
    } catch (error) {
        console.log('❌ API密钥测试失败:', error.message);
    }
}

// 完整诊断
async function fullDiagnosis() {
    console.log('🔍 开始完整诊断...');
    console.log('=' .repeat(50));

    await testNetwork();
    console.log('-'.repeat(30));

    await testAPIKey();
    console.log('-'.repeat(30));

    const success = await quickTest();
    console.log('=' .repeat(50));

    if (success) {
        console.log('🎉 所有测试通过！API服务工作正常。');
    } else {
        console.log('⚠️ 存在问题，请查看上述错误信息。');
    }

    return success;
}

// 导出函数供控制台使用
window.quickTest = quickTest;
window.testNetwork = testNetwork;
window.testAPIKey = testAPIKey;
window.fullDiagnosis = fullDiagnosis;

// 自动运行诊断（可选）
// fullDiagnosis();

console.log('🛠️ API测试工具已加载！');
console.log('💡 使用方法:');
console.log('  quickTest() - 快速测试');
console.log('  testNetwork() - 测试网络');
console.log('  testAPIKey() - 测试API密钥');
console.log('  fullDiagnosis() - 完整诊断');