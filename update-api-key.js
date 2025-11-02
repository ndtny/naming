/**
 * 更新API密钥脚本
 * 用于将localStorage中的旧API密钥更新为新密钥
 */

(function updateAPIKey() {
    console.log('🔄 检查API密钥配置...');

    try {
        // 读取当前的aiSettings
        const aiSettings = JSON.parse(localStorage.getItem('aiSettings') || '{}');
        console.log('📋 当前AI设置:', aiSettings);

        // 设置新的API密钥
        const newKey = 'sk-b6IF1eh6k2AVVPs7PVimpzlxwjIcjBVr8kCYEDJ2UGQJTvg4';

        // 如果API密钥不存在或不是新密钥，设置为新密钥
        if (!aiSettings.apiKey || aiSettings.apiKey !== newKey) {
            console.log('🔄 设置新API密钥...');
            aiSettings.apiKey = newKey;
            console.log('✅ API密钥已设置');
        } else {
            console.log('✅ API密钥已是最新，无需更新');
        }

        // 确保其他配置正确
        if (!aiSettings.provider || aiSettings.provider === 'qianfan') {
            aiSettings.provider = 'kimi';
            console.log('✅ provider已设置为kimi');
        }

        if (!aiSettings.strategy) {
            aiSettings.strategy = 'balanced';
            console.log('✅ strategy已设置为balanced');
        }

        if (!aiSettings.maxNames) {
            aiSettings.maxNames = 10;
            console.log('✅ maxNames已设置为10');
        }

        // 保存更新后的设置
        localStorage.setItem('aiSettings', JSON.stringify(aiSettings));
        console.log('💾 更新后的设置已保存');

        // 清除可能存在的缓存
        localStorage.removeItem('namingCache');
        localStorage.removeItem('apiCallHistory');
        console.log('🗑️ 已清除缓存数据');

        console.log('✅ API密钥配置完成，准备就绪！');

    } catch (error) {
        console.error('❌ 更新API密钥时出错:', error);
        alert('更新API密钥失败，请手动清除浏览器缓存后重试。');
    }

    console.log('🎉 API密钥更新完成！');
})();