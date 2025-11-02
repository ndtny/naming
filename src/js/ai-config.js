/**
 * AI取名服务配置文件
 */

const AI_CONFIG = {
    // 默认使用的AI服务提供商
    defaultProvider: 'kimi',

    // API密钥配置（浏览器环境下的配置）
    apiKeys: {
        openai: 'your-openai-api-key-here',
        anthropic: 'your-anthropic-api-key-here',
        baidu: {
            clientId: 'your-baidu-client-id',
            clientSecret: 'your-baidu-client-secret'
        },
        kimi: 'sk-b6IF1eh6k2AVVPs7PVimpzlxwjIcjBVr8kCYEDJ2UGQJTvg4'
    },

    // 服务提供商配置
    providers: {
        openai: {
            name: 'OpenAI GPT',
            models: ['gpt-3.5-turbo', 'gpt-4'],
            defaultModel: 'gpt-3.5-turbo',
            maxTokens: 1000,
            temperature: 0.6,
            strengths: ['创意性强', '知识面广', '理解能力好'],
            weaknesses: ['成本较高', '中文理解偶有偏差'],
            cost: '中等'
        },
        anthropic: {
            name: 'Anthropic Claude',
            models: ['claude-3-haiku-20240307', 'claude-3-sonnet-20240229'],
            defaultModel: 'claude-3-haiku-20240307',
            maxTokens: 1000,
            temperature: 0.6,
            strengths: ['安全性高', '中文理解好', '逻辑性强'],
            weaknesses: ['模型选择较少', '响应稍慢'],
            cost: '中等'
        },
        baidu: {
            name: '百度文心一言',
            models: ['ernie-3.5-8k', 'ernie-4.0', 'deepseek-v3.1-250821'],
            defaultModel: 'deepseek-v3.1-250821',
            maxTokens: 1000,
            temperature: 0.6,
            strengths: ['中文文化理解深', '成本低', '国内访问快', '模型选择丰富'],
            weaknesses: ['创意性稍弱', '知识更新滞后'],
            cost: '低'
        },
        kimi: {
            name: 'Kimi (月之暗面)',
            models: ['kimi-k2-0905-preview'],
            defaultModel: 'kimi-k2-0905-preview',
            maxTokens: 1000,
            temperature: 0.8,
            strengths: ['中文理解优秀', '创意表达强', '响应速度快', '成本效益好'],
            weaknesses: ['模型选择较少'],
            cost: '低'
        }
    },

    // 生成策略配置 - 针对高质量取名优化
    generationStrategies: {
        conservative: {
            name: '保守策略',
            description: '基于优秀案例的经典组合，确保品质',
            temperature: 0.4, // 降低温度，更稳定
            preferences: ['traditional', 'meaningful']
        },
        balanced: {
            name: '平衡策略',
            description: '参考胡煜辰等案例，文雅与现代结合',
            temperature: 0.5, // 适中温度，控制质量
            preferences: ['traditional', 'meaningful']
        },
        creative: {
            name: '创意策略',
            description: '在优秀案例基础上适度创新',
            temperature: 0.6, // 稍微提高，但不过度
            preferences: ['literary', 'meaningful']
        }
    },

    // 质量控制配置
    qualityControl: {
        minScore: 70,           // 最低质量分数
        maxNames: 12,           // 最大生成数量
        diversityThreshold: 0.8, // 多样性阈值
        cacheTimeout: 30 * 60 * 1000, // 缓存时间（30分钟）
        rateLimit: {
            requestsPerMinute: 20,
            requestsPerHour: 200
        }
    },

    // 成本控制配置
    costControl: {
        dailyBudget: 10,        // 每日预算（美元）
        costPerRequest: {
            openai: 0.002,      // GPT-3.5 每次请求成本
            anthropic: 0.003,   // Claude 每次请求成本
            baidu: 0.001        // 文心一言 每次请求成本
        }
    }
};

// 用户偏好配置模板
const USER_PREFERENCE_TEMPLATES = {
    traditional: {
        name: '传统经典',
        description: '注重传统文化和经典寓意',
        keywords: ['德', '仁', '义', '礼', '智', '信', '忠', '孝'],
        avoidKeywords: ['潮', '酷', '炫'],
        style: 'conservative'
    },
    modern: {
        name: '现代时尚',
        description: '追求时尚感和现代气息',
        keywords: ['颖', '睿', '辰', '轩', '宇', '涵'],
        avoidKeywords: ['老', '陈', '旧'],
        style: 'creative'
    },
    literary: {
        name: '诗词文雅',
        description: '从古诗词中寻找灵感',
        keywords: ['诗', '词', '雅', '韵', '墨', '琴'],
        avoidKeywords: ['俗', '艳'],
        style: 'balanced'
    },
    meaningful: {
        name: '寓意深远',
        description: '重视名字的深刻寓意',
        keywords: ['志', '远', '博', '深', '远'],
        avoidKeywords: ['浅', '薄'],
        style: 'balanced'
    }
};

// 错误消息配置
const ERROR_MESSAGES = {
    API_KEY_MISSING: 'API密钥未配置，请在设置中添加API密钥',
    API_QUOTA_EXCEEDED: 'API调用次数超限，请稍后重试或更换服务提供商',
    NETWORK_ERROR: '网络连接失败，请检查网络设置',
    INVALID_RESPONSE: 'AI响应格式错误，请重试',
    RATE_LIMIT_EXCEEDED: '请求过于频繁，请稍等片刻',
    INSUFFICIENT_BALANCE: '账户余额不足，请充值后重试',
    SERVICE_UNAVAILABLE: 'AI服务暂时不可用，请稍后重试'
};

// 成功消息配置
const SUCCESS_MESSAGES = {
    NAMES_GENERATED: 'AI已为您生成 {count} 个精美名字！',
    API_CONFIGURED: 'AI服务配置成功！',
    CACHE_CLEARED: '缓存已清理',
    PREFERENCES_SAVED: '偏好设置已保存'
};

// 导出到全局作用域
window.AI_CONFIG = AI_CONFIG;
window.USER_PREFERENCE_TEMPLATES = USER_PREFERENCE_TEMPLATES;
window.ERROR_MESSAGES = ERROR_MESSAGES;
window.SUCCESS_MESSAGES = SUCCESS_MESSAGES;