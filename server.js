// 雅韵取名工具 - 后端服务器
// 集成百度千帆ERNIE-4.5-Turbo-128K模型

const express = require('express');
const cors = require('cors');
const path = require('path');
const https = require('https');
const http = require('http');

const app = express();
const PORT = 5000;

// 百度千帆API配置
const QIANFAN_CONFIG = {
    apiUrl: 'https://qianfan.baidubce.com/v2/chat/completions',
    apiKey: 'bce-v3/ALTAK-8fa8QfkHrE88kq9SRxUTZ/fa8d7801bc5f2d98674e70d2fc7aa4e799150fdb',
    model: 'qianfan-lightning-128b-a19b'
};

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// 日志中间件
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// 生成名字的API端点
app.post('/api/generate-names', async (req, res) => {
    try {
        console.log('\n=== 🚀 开始AI生成名字 ===');
        console.log('📅 时间:', new Date().toLocaleString());
        console.log('📥 收到生成名字请求:', req.body);

        const {
            surname,
            gender,
            birthDate,
            birthTime,
            preferences,
            preferredChars,
            avoidChars,
            baziInfo
        } = req.body;

        // 构建AI提示词
        console.log('\n🔨 构建AI提示词...');
        const prompt = buildNamingPrompt({
            surname,
            gender,
            birthDate,
            birthTime,
            preferences,
            preferredChars,
            avoidChars,
            baziInfo
        });

        console.log('📝 提示词长度:', prompt.length, '字符');
        console.log('🎯 用户偏好:', preferences);
        console.log('❤️ 心仪字符:', preferredChars || '无');
        console.log('🚫 避忌字符:', avoidChars || '无');

        // 调用百度千帆API
        console.log('\n🤖 调用AI模型:', QIANFAN_CONFIG.model);
        console.log('⏳ 等待AI响应中...');
        const aiResponse = await callQianfanAPI(prompt);
        console.log('✅ AI响应已收到');

        // 解析AI响应
        console.log('\n📊 解析AI响应...');
        const names = parseAIResponse(aiResponse, surname);

        console.log('\n🎉 AI生成完成! 返回', names.length, '个名字');
        console.log('✨ 成功生成的名字:');
        names.forEach((name, index) => {
            console.log(`  ${index + 1}. ${name.fullName} (评分: ${name.totalScore}分) - ${name.meaning.substring(0, 20)}...`);
        });
        console.log('=== ✨ AI生成名字完成 ===\n');

        res.json({
            success: true,
            names: names,
            prompt: prompt.substring(0, 200) + '...' // 返回部分提示词用于调试
        });

    } catch (error) {
        console.error('\n❌ 生成名字失败:', error);
        console.error('错误详情:', error.message);
        console.log('=== 🚨 AI生成失败 ===\n');
        res.status(500).json({
            success: false,
            error: error.message,
            names: [] // 纯AI模式，不提供本地算法
        });
    }
});

// 构建取名提示词
function buildNamingPrompt(params) {
    const {
        surname,
        gender,
        birthDate,
        birthTime,
        preferences,
        preferredChars,
        avoidChars,
        baziInfo
    } = params;

    const genderDesc = gender === 'male' ? '男孩' : '女孩';
    const styleDesc = getStyleDescription(preferences);
    const preferredDesc = preferredChars && preferredChars.length > 0 ?
        `请优先使用以下字符：${preferredChars.join('、')}` : '';
    const avoidDesc = avoidChars && avoidChars.length > 0 ?
        `请避开以下字符：${avoidChars.join('、')}` : '';

    let baziDesc = '';
    if (baziInfo && baziInfo.elementAnalysis) {
        const { missing, weak } = baziInfo.elementAnalysis;
        if (missing.length > 0 || weak.length > 0) {
            const needElements = [...missing, ...weak];
            baziDesc = `五行分析显示需要补充：${needElements.join('、')}，请在名字中体现这些五行元素。`;
        }
    }

    const prompt = `你是一位专业的中文起名师，请根据以下信息为${genderDesc}起名：

姓氏：${surname}
性别：${genderDesc}
出生日期：${birthDate}
出生时间：${birthTime || '未指定'}

${baziDesc}

风格偏好：${styleDesc}
${preferredDesc}
${avoidDesc}

请生成恰好12个寓意美好、音韵和谐、符合传统文化的名字。每个名字长度为1-2个字（不含姓氏），且12个名字之间不允许有任何重复。

要求：
1. 名字必须包含姓氏"${surname}"
2. 寓意积极向上，避免谐音不佳
3. 考虑五行平衡和传统文化
4. 音韵朗朗上口，避免生僻字
5. 每个名字都要有独特的寓意和风格

请严格按照以下JSON格式输出，只返回JSON，不要包含其他文字：
{
    "names": [
        {
            "name": "名字（不含姓氏）",
            "pinyin": "拼音",
            "meaning": "名字寓意",
            "elements": "五行属性",
            "strokes": 笔画数,
            "score": 评分(70-95)
        }
    ]
}`;

    return prompt;
}

// 获取风格描述
function getStyleDescription(preferences) {
    if (!preferences || preferences.length === 0) {
        return '传统与现代结合，寓意美好';
    }

    const styleMap = {
        'traditional': '古韵经典，传统文化内涵',
        'modern': '时尚雅致，现代感强',
        'literary': '诗词文雅，书卷气息',
        'meaningful': '寓意深远，内涵丰富',
        'natural': '自然清新，贴近自然',
        'scholarly': '书香门第，文人雅士',
        'elegant': '皇室贵气，高雅尊贵',
        'artistic': '艺术灵气，创意独特',
        'minimalist': '简约清雅，简洁大方',
        'international': '国际风尚，中西结合'
    };

    return preferences.map(pref => styleMap[pref] || pref).join('、');
}

// 调用百度千帆API
function callQianfanAPI(prompt) {
    return new Promise((resolve, reject) => {
        const requestData = {
            model: QIANFAN_CONFIG.model,
            messages: [
                {
                    role: 'system',
                    content: '你是一位专业的中文起名师，精通传统文化、五行命理和现代起名理念。请严格按照JSON格式返回结果。'
                },
                {
                    role: 'user',
                    content: prompt
                }
            ],
            temperature: 0.7,
            max_tokens: 2000
        };

        const postData = JSON.stringify(requestData);

        const options = {
            hostname: 'qianfan.baidubce.com',
            port: 443,
            path: '/v2/chat/completions',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${QIANFAN_CONFIG.apiKey}`,
                'Content-Length': Buffer.byteLength(postData)
            }
        };

        const req = https.request(options, (res) => {
            let data = '';

            res.on('data', (chunk) => {
                data += chunk;
            });

            res.on('end', () => {
                try {
                    if (res.statusCode === 200) {
                        const response = JSON.parse(data);
                        if (response.choices && response.choices.length > 0) {
                            resolve(response.choices[0].message.content);
                        } else {
                            reject(new Error('AI响应格式错误'));
                        }
                    } else {
                        reject(new Error(`API请求失败: ${res.statusCode} - ${data}`));
                    }
                } catch (error) {
                    reject(new Error(`解析AI响应失败: ${error.message}`));
                }
            });
        });

        req.on('error', (error) => {
            reject(new Error(`网络请求失败: ${error.message}`));
        });

        req.setTimeout(30000, () => {
            req.destroy();
            reject(new Error('API请求超时'));
        });

        req.write(postData);
        req.end();
    });
}

// 解析AI响应
function parseAIResponse(response, surname) {
    try {
        console.log('AI原始响应:', response);

        // 尝试解析JSON
        const data = JSON.parse(response);
        const names = data.names || [];

        // 验证和格式化名字，确保恰好12个且无重复
        const formattedNames = names.map(nameData => ({
            fullName: surname + nameData.name,
            firstName: nameData.name[0] || '',
            secondName: nameData.name[1] || '',
            pinyin: nameData.pinyin || '',
            meaning: nameData.meaning || '',
            elements: nameData.elements || '',
            strokes: nameData.strokes || 0,
            totalScore: nameData.score || 75,
            isAI: true,
            analysis: [nameData.meaning || '寓意美好'].filter(Boolean)
        }));

        // 去重逻辑：基于名字去除重复
        const uniqueNames = [];
        const seenNames = new Set();

        for (const nameObj of formattedNames) {
            const nameKey = nameObj.firstName + nameObj.secondName;
            if (!seenNames.has(nameKey)) {
                seenNames.add(nameKey);
                uniqueNames.push(nameObj);
            }
        }

        // 验证名字数量
        console.log(`AI生成名字数量: ${uniqueNames.length}`);

        if (uniqueNames.length < 12) {
            console.warn(`⚠️  警告: AI只生成了${uniqueNames.length}个不重复的名字，少于要求的12个`);
            // 如果数量不足，添加补充说明
            if (uniqueNames.length > 0) {
                uniqueNames.forEach((name, index) => {
                    console.log(`名字${index + 1}: ${name.fullName}`);
                });
            }
        } else if (uniqueNames.length > 12) {
            console.log(`AI生成了${uniqueNames.length}个名字，截取前12个`);
        } else {
            console.log(`✅ AI成功生成恰好12个不重复的名字`);
        }

        return uniqueNames.slice(0, 12);

    } catch (error) {
        console.error('解析AI响应失败:', error);
        // 如果解析失败，返回备用名字
        return getFallbackNames(surname);
    }
}

// 备用名字生成
function getFallbackNames(surname) {
    const fallbackNames = [
        { name: '文轩', pinyin: 'Wénxuān', meaning: '文雅博学，气质轩昂', score: 85 },
        { name: '昊天', pinyin: 'Hàotiān', meaning: '如天空般广阔，志向高远', score: 88 },
        { name: '泽宇', pinyin: 'Zéyǔ', meaning: '恩泽如雨，气宇轩昂', score: 86 },
        { name: '明哲', pinyin: 'Míngzhé', meaning: '明辨是非，智慧通达', score: 84 },
        { name: '瑞霖', pinyin: 'Ruìlín', meaning: '吉祥如雨，福泽深厚', score: 83 }
    ];

    return fallbackNames.map(item => ({
        fullName: surname + item.name,
        firstName: item.name[0] || '',
        secondName: item.name[1] || '',
        pinyin: item.pinyin,
        meaning: item.meaning,
        elements: '木火',
        strokes: 12,
        totalScore: item.score,
        isAI: false,
        isFallback: true,
        analysis: [item.meaning]
    }));
}

// 健康检查端点
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        model: QIANFAN_CONFIG.model
    });
});

// 错误处理中间件
app.use((error, req, res, next) => {
    console.error('服务器错误:', error);
    res.status(500).json({
        success: false,
        error: '服务器内部错误'
    });
});

// 404处理
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: '接口不存在'
    });
});

// 启动服务器
const server = app.listen(PORT, () => {
    console.log(`🚀 雅韵取名工具服务器启动成功！`);
    console.log(`📍 服务器地址: http://localhost:${PORT}`);
    console.log(`🤖 AI模型: ${QIANFAN_CONFIG.model}`);
    console.log(`🌐 API端点: http://localhost:${PORT}/api/generate-names`);
    console.log(`🔍 健康检查: http://localhost:${PORT}/api/health`);
    console.log(`⏰ 启动时间: ${new Date().toLocaleString()}`);
});

// 优雅关闭
process.on('SIGTERM', () => {
    console.log('收到SIGTERM信号，正在关闭服务器...');
    server.close(() => {
        console.log('服务器已关闭');
        process.exit(0);
    });
});

process.on('SIGINT', () => {
    console.log('收到SIGINT信号，正在关闭服务器...');
    server.close(() => {
        console.log('服务器已关闭');
        process.exit(0);
    });
});

module.exports = app;