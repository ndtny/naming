/**
 * 修复AI服务提供商配置的脚本
 * 用于清除错误的qianfan配置，恢复为kimi
 */

(function fixAIProvider() {
    console.log('🔧 开始修复AI服务提供商配置...');

    try {
        // 读取当前的aiSettings
        const aiSettings = JSON.parse(localStorage.getItem('aiSettings') || '{}');
        console.log('📋 当前AI设置:', aiSettings);

        // 如果provider是qianfan，修复为kimi
        if (aiSettings.provider === 'qianfan') {
            console.log('⚠️ 发现错误的provider配置: qianfan');
            aiSettings.provider = 'kimi';
            console.log('✅ 已修复provider为: kimi');
        }

        // 确保其他必要的配置也存在
        if (!aiSettings.provider) {
            aiSettings.provider = 'kimi';
            console.log('✅ 设置默认provider为: kimi');
        }

        if (!aiSettings.apiKey) {
            aiSettings.apiKey = 'sk-b6IF1eh6k2AVVPs7PVimpzlxwjIcjBVr8kCYEDJ2UGQJTvg4';
            console.log('✅ 设置默认API密钥');
        }

        if (!aiSettings.strategy) {
            aiSettings.strategy = 'balanced';
            console.log('✅ 设置默认策略为: balanced');
        }

        if (!aiSettings.maxNames) {
            aiSettings.maxNames = 10;
            console.log('✅ 设置默认生成数量为: 10');
        }

        // 保存修复后的设置
        localStorage.setItem('aiSettings', JSON.stringify(aiSettings));
        console.log('💾 AI设置已保存到localStorage');

        // 验证修复结果
        const updatedSettings = JSON.parse(localStorage.getItem('aiSettings') || '{}');
        console.log('🎯 修复后的AI设置:', updatedSettings);

        // 显示修复结果
        alert(`✅ AI服务提供商配置已修复！

提供商: ${updatedSettings.provider}
API密钥: ${updatedSettings.apiKey ? '已配置' : '未配置'}
策略: ${updatedSettings.strategy}
生成数量: ${updatedSettings.maxNames}

现在可以正常使用Kimi AI生成名字了。`);

    } catch (error) {
        console.error('❌ 修复AI设置时出错:', error);
        alert('修复AI设置失败，请手动清除浏览器缓存后重试。');
    }

    // 清除可能存在的缓存数据
    try {
        localStorage.removeItem('namingCache');
        localStorage.removeItem('apiCallHistory');
        console.log('🗑️ 已清除旧的缓存数据');
    } catch (error) {
        console.warn('清除缓存数据时出错:', error);
    }

    console.log('🎉 AI配置修复完成！');
})();