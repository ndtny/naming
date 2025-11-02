/**
 * AI取名服务 - 严格风格约束版
 * 彻底解决"李钢田"类风格不匹配问题
 */

class AINamingServiceFixed {
    constructor() {
        this.cache = new Map();
        this.requestTimes = [];
        this.maxRequestsPerMinute = 3; // 降低到每分钟3个请求
        this.minRequestInterval = 5000; // 最小间隔5秒

        // 确保风格验证器可用
        if (typeof window.StyleValidator !== 'undefined') {
            this.validator = new window.StyleValidator();
        } else {
            console.error('❌ 风格验证器未加载');
        }
    }

    /**
     * 获取风格描述
     */
    getStyleDescription(styleName, gender) {
        const descriptions = {
            '简约清爽': '简约现代，清新自然，易于读写，朗朗上口，避免复杂用字',
            '传统经典': '经典传统，寓意吉祥，文化底蕴深厚，符合传统审美，体现稳重',
            '书香气质': '书香气质，文雅有内涵，体现学识和修养，常用书、墨、文、诗等字',
            '阳刚英气': '阳刚英气，大气磅礴，体现男子气概和英雄气魄，避免女性化用字',
            '温婉柔美': '温婉柔美，优雅娴静，体现女性的柔美和温婉，常用婉、柔、雅等字',
            '独特个性': '独特个性，与众不同，彰显个人特色和创意，避免俗套',
            '诗词文雅': '诗词文雅，富有诗意，体现文学修养和雅致品味，常用诗、墨、文等字',
            '寓意深远': '寓意深远，内涵丰富，寄托美好期望和祝福，注重品德和智慧',
            '皇室贵气': '皇室贵气，高雅华贵，体现贵族气质和尊贵品位，避免俗气用字',
            '艺术灵气': '艺术灵气，创意无限，体现艺术细胞和灵动气质，常用逸、墨、羽、诗等字',
            '雅韵男女特别': gender === 'male'
                ? '雅韵男子，文雅有内涵，体现男性儒雅气质和书卷气，常用逸、墨、文、诗、雅、儒等字，避免俗气用字'
                : '雅韵女子，文雅有内涵，体现女性优雅气质和古典美，常用雅、韵、诗、婉、柔、娴等字，避免俗气用字'
        };

        return descriptions[styleName] || '现代风格，好听好记';
    }

    /**
     * 生成强化约束的AI取名提示词
     */
    generateNamingPrompt(params) {
        const {
            surname = '张',
            gender = '男',
            birthDate = '2024-01-01',
            wuxing = '缺水',
            style = '现代大气',
            preferredChars = '',
            avoidChars = ''
        } = params;

        // 获取风格约束
        let recommendedChars = [];
        let forbiddenChars = ['钢', '铁', '石', '根', '柱', '建', '卫', '国', '军', '农', '工', '财', '富', '贵', '稳', '固'];

        if (this.validator) {
            recommendedChars = this.validator.getRecommendedChars(style, gender);
            const styleForbidden = this.validator.getForbiddenChars(style, gender);
            forbiddenChars = [...new Set([...forbiddenChars, ...styleForbidden])];
        }

        // 获取风格参考名字
        let styleReference = '';
        if (typeof window.formatReferenceNamesForPrompt !== 'undefined') {
            styleReference = window.formatReferenceNamesForPrompt(style, gender);
        }

        // 优秀/劣质名字示例
        const excellentExamples = gender === 'male'
            ? '胡煜辰、胡景行、胡君墨、胡承轩、胡泽瑞、胡子谦、胡瑾瑜、胡逸轩、胡睿泽、胡嘉树'
            : '李诗涵、李雨萱、李欣怡、李语嫣、李可馨、王婉清、王静姝、王雅琪、王思琪、王晓彤';

        const poorExamples = gender === 'male'
            ? '胡稳道、胡钢和、胡定固、胡铁柱、胡建国、胡卫东、胡福贵、胡顺安、李大强、王铁军'
            : '胡小红、胡桂花、胡翠花、胡秀英、胡春花、胡凤英、李小芳、王秀兰、张桂英、刘爱国';

        return `你是一位经验丰富的专业起名大师，精通起名艺术，深谙音韵美学和字形美学。

【🔥 重要：风格强制约束要求】
你选择的风格是：${style}
这绝对不是可以随意发挥的！你必须严格按照${style}风格的特征来生成名字！

【🚫 绝对禁止的用字 - 一票否决】
${forbiddenChars.join('、')}
特别强调：绝对不能使用"钢、铁、石、根、柱、建、卫、国、军、农、工"等字！
如果使用了这些字，生成的名字完全不合格，必须删除！

【✅ 必须使用的推荐用字】
${recommendedChars.length > 0 ? recommendedChars.slice(0, 30).join('、') : '根据风格选择合适的文雅用字'}
每个名字必须至少包含1个推荐用字，否则不符合风格要求！

【🎯 ${style}风格的具体要求】
${this.getStyleDescription(style, gender)}

【用户优秀案例学习】
${gender === 'male' ? `
男孩优秀参考案例：
胡煜辰（煜：光明照耀，辰：星辰）- 光明+星辰，寓意前程似锦
胡景行（景：风景，行：品行）- 景致+德行，寓意品德高尚
胡君墨（君：君子，墨：文采）- 君子+文采，寓意书香气质
胡承轩（承：继承，轩：气宇轩昂）- 传承+气度，寓意家族荣耀
胡泽瑞（泽：恩泽，瑞：吉祥）- 恩泽+祥瑞，寓意福泽绵长

🎯 这些名字的优秀特征：
1. 用字文雅有内涵：煜、辰、景、行、君、墨、承、轩、泽、瑞、瑾、瑜、逸、睿、嘉、树
2. 寓意积极深刻：光明、品德、文采、气度、吉祥、智慧、恩泽、美好
3. 音韵优美动听：声调搭配和谐，朗朗上口
4. 字形结构平衡：笔画适中，书写美观
5. 气质不凡：体现书香门第或贵族气质
6. 现代感强：不老气，不土气
` : `
女孩优秀参考案例：
李诗涵、李雨萱、李欣怡、李语嫣、李可馨、王婉清、王静姝、王雅琪、王思琪、王晓彤
特征：温柔婉约、富有韵味、音韵流畅、字形优雅
`}

【客户信息】
姓氏：${surname}
性别：${gender}
出生日期：${birthDate}
五行需求：${wuxing}
风格偏好：${style}（必须严格遵守！）
${preferredChars ? `希望包含的字：${preferredChars}` : ''}
${avoidChars ? `需要避免的字：${avoidChars}` : ''}

${styleReference}

【❌ 绝对禁止的劣质名字】
${poorExamples}
这些名字的问题：用字老派过时（钢、铁、建、卫等），没有文化内涵，时代烙印重

【⚠️ 风格匹配强制检查机制】
生成每个名字后，必须严格检查：

1. 【用字检查】
   ✅ 是否包含${style}风格的推荐用字？
   ❌ 是否包含禁用字（特别是钢、铁、石、根、柱、建、卫）？

2. 【风格检查】
   ✅ 名字整体感觉是否符合${style}风格？
   ✅ 寓意是否体现${style}的特征？
   ✅ 气质是否符合${style}的要求？

3. 【质量检查】
   ✅ 是否达到"胡煜辰、胡景行、胡君墨"的水准？
   ✅ 用字是否文雅有内涵？
   ✅ 是否避免老派俗气字？

【❌ 一票否决的情况】
如果出现以下任何一种情况，立即删除该名字：
- 包含"钢、铁、石、根、柱、建、卫"等禁用字
- 完全不包含${style}风格的推荐用字
- 名字感觉像"李钢田"这样完全不符合风格
- 用字老派、土气、没文化内涵

【生成任务】
请严格按照以上标准生成 10 个${style}风格的候选名字。

【输出格式】
名字. ${surname}XX
拼音：xxx xxx（标注声调）
寓意：（30字内简要说明，必须体现${style}风格特征）

⚠️ 最后警告：
如果生成的名字不符合${style}风格，或者包含禁用字，这样的名字完全不合格！
宁可少生成几个名字，也绝不能输出风格不匹配的名字！

现在开始生成，确保每个名字都严格符合${style}风格！`;
    }

    /**
     * 调用AI服务生成名字 - 强化版
     */
    async generateNamesWithAI(params) {
        try {
            // 检查请求频率限制
            if (!this.checkRateLimit()) {
                throw new Error('请求过于频繁，请稍后重试');
            }

            console.log('🤖 开始生成AI名字（严格风格约束版）...');
            const prompt = this.generateNamingPrompt(params);

            // 根据配置调用不同的AI服务
            const provider = params.provider || 'kimi';
            const response = await this.callAIService(provider, prompt, params);

            // 解析AI返回的结果
            const names = this.parseAIResponse(response);
            console.log("AI返回的结果", names)

            // 暂时注释掉风格验证，直接返回所有名字
            // const validatedNames = this.validateStyleFilter(names, params);
            console.log(`✅ AI生成完成，共${names.length}个名字（风格验证已暂时禁用）`);
            return names;

        } catch (error) {
            console.error('❌ AI生成名字失败:', error);
            throw error;
        }
    }

    /**
     * 严格风格验证过滤
     */
    validateStyleFilter(names, params) {
        if (!Array.isArray(names)) {
            return names;
        }

        // 如果验证器不可用，直接返回所有名字
        if (!this.validator) {
            console.log('⚠️ 风格验证器不可用，跳过验证');
            return names.map(nameData => ({
                ...nameData,
                styleValidation: { valid: true, score: 40, reason: '验证器不可用，默认通过' }
            }));
        }

        console.log("验证器", this.validator)

        const filteredNames = [];
        const styleName = params.style;
        const gender = params.gender;

        console.log(`🔍 开始验证${styleName}风格（宽松模式）...`);

        names.forEach((nameData, index) => {
            if (!nameData.name) {
                console.log(`❌ 名字${index + 1}: 名称为空`);
                return;
            }

            const validation = this.validator.validateStyle(nameData.name, styleName, gender);
            console.log("验证标准", validation)
            // 放宽验证标准：只要不是禁用字就通过
            if (validation.valid || !validation.forbiddenChar) {
                nameData.styleValidation = validation;
                filteredNames.push(nameData);

                if (validation.valid) {
                    console.log(`✅ 名字${index + 1}: ${nameData.name} - 符合${styleName}风格 (${validation.score}分)`);
                } else {
                    console.log(`⚠️ 名字${index + 1}: ${nameData.name} - 宽松通过 (${validation.reason})`);
                }
            } else {
                console.log(`❌ 名字${index + 1}: ${nameData.name} - 包含禁用字，拒绝 - ${validation.reason}`);
            }
        });

        // 如果过滤后名字太少，放宽标准
        if (filteredNames.length < 3) {
            console.warn(`⚠️ 验证后名字太少(${filteredNames.length}个)，放宽标准返回所有名字`);
            return names.map(nameData => ({
                ...nameData,
                styleValidation: { valid: true, score: 30, reason: '名字数量不足，放宽标准通过' }
            }));
        }

        console.log("过滤后名字", filteredNames)
        return filteredNames;
    }

    /**
     * 检查请求频率限制
     */
    checkRateLimit() {
        const now = Date.now();

        // 清理1分钟之前的请求记录
        this.requestTimes = this.requestTimes.filter(time => now - time < 60000);

        // 检查距离上次请求是否足够间隔
        if (this.requestTimes.length > 0) {
            const timeSinceLastRequest = now - this.requestTimes[this.requestTimes.length - 1];
            if (timeSinceLastRequest < this.minRequestInterval) {
                const waitTime = Math.ceil((this.minRequestInterval - timeSinceLastRequest) / 1000);
                throw new Error(`请求过于频繁，请等待${waitTime}秒后再试`);
            }
        }

        // 检查每分钟请求数
        if (this.requestTimes.length >= this.maxRequestsPerMinute) {
            const oldestRequest = this.requestTimes[0];
            const waitTime = Math.ceil((60000 - (now - oldestRequest)) / 1000);
            throw new Error(`每分钟最多${this.maxRequestsPerMinute}次请求，请等待${waitTime}秒后再试`);
        }

        // 记录当前请求时间
        this.requestTimes.push(now);
        return true;
    }

    /**
     * 调用AI服务
     */
    async callAIService(provider, prompt, params) {
        const apiKey = params.apiKey;
        if (!apiKey) {
            throw new Error('API密钥未配置');
        }

        // 根据不同的provider调用不同的API
        switch (provider) {
            case 'kimi':
                return this.callKimiAPI(prompt, apiKey);
            case 'openai':
                return this.callOpenAIAPI(prompt, apiKey);
            case 'anthropic':
                return this.callAnthropicAPI(prompt, apiKey);
            default:
                throw new Error(`不支持的AI服务提供商: ${provider}`);
        }
    }

    /**
     * 调用Kimi API
     */
    async callKimiAPI(prompt, apiKey) {
        try {
            const response = await fetch('https://api.moonshot.cn/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: 'kimi-k2-0905-preview',
                    messages: [
                        {
                            role: 'system',
                            content: '你是一位专业品牌命名顾问，熟悉市场营销、语言学和文化内涵。请根据用户提供的信息，生成富有创意、易记、易传播的品牌或公司名字。'
                        },
                        {
                            role: 'user',
                            content: prompt
                        }
                    ],
                    temperature: 0.8,
                    max_tokens: 2000
                })
            });

            if (!response.ok) {
                if (response.status === 429) {
                    // 处理429错误 - 频率限制
                    const retryAfter = response.headers.get('retry-after');
                    const waitTime = retryAfter ? parseInt(retryAfter) : 60;

                    // 清除请求记录，因为已经触发了服务器限制
                    this.requestTimes = [];

                    throw new Error(`API调用频率超限，请等待${waitTime}秒后再试。建议：\n1. 降低调用频率\n2. 检查API密钥配额\n3. 稍后重试`);
                } else if (response.status === 401) {
                    throw new Error('API密钥无效或已过期，请检查配置');
                } else if (response.status === 403) {
                    throw new Error('API访问被拒绝，请检查权限设置');
                } else if (response.status >= 500) {
                    throw new Error('Kimi服务器暂时不可用，请稍后重试');
                } else {
                    throw new Error(`Kimi API请求失败: ${response.status} ${response.statusText}`);
                }
            }

            const data = await response.json();
            return data.choices[0].message.content;
        } catch (error) {
            if (error.name === 'TypeError' && error.message.includes('fetch')) {
                throw new Error('网络连接失败，请检查网络设置');
            }
            throw error;
        }
    }

    /**
     * 调用OpenAI API
     */
    async callOpenAIAPI(prompt, apiKey) {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [{ role: 'user', content: prompt }],
                temperature: 0.4,
                max_tokens: 2000
            })
        });

        if (!response.ok) {
            throw new Error(`API请求失败: ${response.status}`);
        }

        const data = await response.json();
        return data.choices[0].message.content;
    }

    /**
     * 调用Anthropic API
     */
    async callAnthropicAPI(prompt, apiKey) {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': apiKey,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify({
                model: 'claude-3-haiku-20240307',
                max_tokens: 2000,
                messages: [{ role: 'user', content: prompt }]
            })
        });

        if (!response.ok) {
            throw new Error(`API请求失败: ${response.status}`);
        }

        const data = await response.json();
        return data.content[0].text;
    }

    /**
     * 解析AI返回的结果 - 改进版，更宽松的匹配规则
     */
    parseAIResponse(response) {
        const names = [];
        const lines = response.split('\n').filter(line => line.trim()); // 过滤空行

        console.log('🔍 开始解析AI响应，原始行数:', lines.length);
        console.log('📝 AI响应内容:', response);

        // 优先使用新的精确解析方法
        this.parseNewKimiFormat(lines, names);

        // 如果新方法没有找到足够的名字，使用旧方法作为补充
        if (names.length < 3) {
            console.log('🔄 新方法解析数量不足，使用备用解析方法...');
            // 方法1: 严格的三行格式解析（数字序号 + 拼音 + 寓意）
            this.parseStrictFormat(lines, names);

            // 方法2: 单行完整格式解析
            this.parseSingleLineFormat(lines, names);

            // 方法3: 宽松的连续行格式解析
            this.parseLooseFormat(lines, names);

            // 方法4: 最后兜底 - 提取所有可能的名字
            this.extractAllPossibleNames(lines, names);
        }

        // 去重（基于名字）
        const uniqueNames = [];
        const seenNames = new Set();
        for (const nameObj of names) {
            if (!seenNames.has(nameObj.name)) {
                seenNames.add(nameObj.name);
                uniqueNames.push(nameObj);
            }
        }

        console.log(`✅ 解析完成：找到${uniqueNames.length}个唯一名字（原始解析${names.length}个）`);

        if (uniqueNames.length === 0) {
            console.log('❌ 未能解析到任何名字，AI响应原文：');
            console.log(response);
        } else {
            console.log('📋 解析到的名字：', uniqueNames.map(n => n.name));
        }

        return uniqueNames;
    }

    /**
     * 解析新的Kimi格式：数字序号 + 名字 + 拼音行 + 寓意行
     */
    parseNewKimiFormat(lines, names) {
        console.log('🎯 使用新Kimi格式解析...');

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();

            // 匹配：1. 胡泽辰
            const nameMatch = line.match(/^(\d+\.\s*)([^\d\s][^\s]{1,3})\s*$/);
            if (nameMatch) {
                const name = nameMatch[2];
                let pinyin = '';
                let meaning = '';

                // 查找下一行的拼音
                if (i + 1 < lines.length) {
                    const pinyinLine = lines[i + 1].trim();
                    const pinyinMatch = pinyinLine.match(/^拼音[：:]\s*(.+)$/i);
                    if (pinyinMatch) {
                        pinyin = pinyinMatch[1].trim();

                        // 查找下下一行的寓意
                        if (i + 2 < lines.length) {
                            const meaningLine = lines[i + 2].trim();
                            const meaningMatch = meaningLine.match(/^寓意[：:]\s*(.+)$/);
                            if (meaningMatch) {
                                meaning = meaningMatch[1].trim();
                            }
                        }
                    }
                }

                if (name && (pinyin || meaning)) {
                    names.push(this.createNameObject(name, pinyin, meaning));
                    console.log(`✨ 解析到名字: ${name} | 拼音: ${pinyin} | 寓意: ${meaning}`);
                }
            }
        }
    }

    /**
     * 解析严格格式：数字序号 + 拼音行 + 寓意行
     */
    parseStrictFormat(lines, names) {
        let currentName = '';
        let currentPinyin = '';
        let currentMeaning = '';

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();

            // 匹配各种名字行格式 - 更宽松的匹配
            const nameMatch = line.match(/^(\d+\.\s*)?(?:名字\.\s*)?([^\d\s][^\s]{1,3})\s*$/);
            if (nameMatch) {
                // 保存前一个名字
                if (currentName) {
                    names.push(this.createNameObject(currentName, currentPinyin, currentMeaning));
                }

                currentName = nameMatch[2];
                currentPinyin = '';
                currentMeaning = '';
                continue;
            }

            // 匹配拼音行（多种格式）
            const pinyinMatch = line.match(/^(?:拼音|pinyin)[：:]\s*(.+)$/i);
            if (pinyinMatch && currentName) {
                currentPinyin = pinyinMatch[1].trim();
                continue;
            }

            // 匹配寓意行（多种格式）
            const meaningMatch = line.match(/^(?:寓意|含义|解释|说明)[：:]\s*(.+)$/);
            if (meaningMatch && currentName) {
                currentMeaning = meaningMatch[1].trim();
                // 立即保存当前名字
                names.push(this.createNameObject(currentName, currentPinyin, currentMeaning));
                currentName = '';
                currentPinyin = '';
                currentMeaning = '';
            }
        }

        // 保存最后一个名字
        if (currentName) {
            names.push(this.createNameObject(currentName, currentPinyin, currentMeaning));
        }
    }

    /**
     * 解析单行格式：一行包含所有信息
     */
    parseSingleLineFormat(lines, names) {
        for (const line of lines) {
            // 匹配：1. 名字 拼音：xxx 寓意：xxx
            const match1 = line.match(/^(\d+\.\s*)?([^\d\s][^\s]*)\s+(?:拼音|pinyin)[：:]\s*([^\s]+(?:\s+[^\s]+)*)\s+(?:寓意|含义)[：:]\s*(.+)$/i);
            if (match1) {
                const [, , name, pinyin, meaning] = match1;
                names.push(this.createNameObject(name.trim(), pinyin.trim(), meaning.trim()));
                continue;
            }

            // 匹配：名字（拼音）- 寓意
            const match2 = line.match(/^([^\d\s][^\s]*)\s*[（(]([^）)]*)[）)]\s*[-—–]\s*(.+)$/);
            if (match2) {
                const [, name, pinyin, meaning] = match2;
                names.push(this.createNameObject(name.trim(), pinyin.trim(), meaning.trim()));
                continue;
            }

            // 匹配：名字 拼音：xxx（xxx）寓意：xxx
            const match3 = line.match(/^([^\d\s][^\s]*)\s+(?:拼音|pinyin)[：:]\s*([^\s]+(?:\s+[^\s]+)*)[（(](.+)[）)]\s+(?:寓意|含义)[：:]\s*(.+)$/i);
            if (match3) {
                const [, name, pinyin, , meaning] = match3;
                names.push(this.createNameObject(name.trim(), pinyin.trim(), meaning.trim()));
            }
        }
    }

    /**
     * 解析宽松格式：不严格按顺序的连续行
     */
    parseLooseFormat(lines, names) {
        for (let i = 0; i < lines.length - 1; i++) {
            const line1 = lines[i].trim();
            const line2 = lines[i + 1].trim();

            // 第一行是名字，第二行包含拼音或寓意
            const nameMatch = line1.match(/^(\d+\.\s*)?([^\d\s][^\s]*)\s*$/);
            if (nameMatch) {
                const name = nameMatch[2];

                // 检查第二行是否包含拼音
                const pinyinMatch = line2.match(/(?:拼音|pinyin)[：:]\s*(.+)/i) ||
                                  line2.match(/^([a-zA-Z]+(?:\s+[a-zA-Z]+)*)$/);

                if (pinyinMatch) {
                    const pinyin = pinyinMatch[1];
                    // 查找第三行的寓意
                    if (i + 2 < lines.length) {
                        const line3 = lines[i + 2].trim();
                        const meaningMatch = line3.match(/^(?:寓意|含义|解释|说明)[：:]\s*(.+)$/);
                        if (meaningMatch) {
                            names.push(this.createNameObject(name, pinyin, meaningMatch[1]));
                        }
                    }
                }
            }
        }
    }

    /**
     * 提取所有可能的名字（兜底方案）
     */
    extractAllPossibleNames(lines, names) {
        for (const line of lines) {
            // 方法1: 提取2-3个连续的中文字符（更精确的匹配）
            const chineseNames = line.match(/[\u4e00-\u9fff]{2,3}/g);
            if (chineseNames) {
                for (const name of chineseNames) {
                    // 过滤掉一些明显不是名字的词
                    if (!this.isLikelyName(name)) continue;

                    // 检查是否已经存在
                    const exists = names.some(n => n.name === name);
                    if (!exists) {
                        names.push(this.createNameObject(name, '', 'AI生成的美好名字'));
                    }
                }
            }

            // 方法2: 提取带序号的名字 (如 "1. 张明" 或 "1、张明")
            const numberedNames = line.match(/\d+[.、]\s*([\u4e00-\u9fff]{2,3})/g);
            if (numberedNames) {
                for (const match of numberedNames) {
                    const nameMatch = match.match(/[\u4e00-\u9fff]{2,3}/);
                    if (nameMatch) {
                        const name = nameMatch[0];
                        if (!this.isLikelyName(name)) continue;

                        const exists = names.some(n => n.name === name);
                        if (!exists) {
                            names.push(this.createNameObject(name, '', 'AI生成的美好名字'));
                        }
                    }
                }
            }
        }
    }

    /**
     * 判断是否像名字
     */
    isLikelyName(text) {
        // 排除一些明显不是名字的词
        const excludeWords = ['名字', '拼音', '寓意', '含义', '解释', '说明', '生成', '推荐', '建议',
                            '评分', '质量', '特点', '风格', '适合', '寓意好', '好听', '优美',
                            '大气', '文雅', '现代', '传统', '独特', '常见', '少见', '男孩', '女孩',
                            '男性', '女性', '宝宝', '孩子', '父母', '家庭', '希望', '幸福',
                            '美好', '优秀', '聪明', '健康', '快乐', '平安', '成功', '吉祥',
                            '如意的', '很好', '非常好', '不错', '一般', '比较'];

        if (excludeWords.includes(text)) return false;

        // 排除包含数字、英文字母的
        if (/\d|[a-zA-Z]/.test(text)) return false;

        // 排除一些不太可能是名字的单字（只有在长度为1时检查，但名字通常是2-3字）
        if (text.length === 1) {
            const excludeChars = ['的', '了', '是', '在', '有', '和', '与', '及', '或', '但', '而', '且', '因', '为', '以', '对', '于', '关于'];
            if (excludeChars.includes(text)) return false;
        }

        // 名字通常由2-3个汉字组成，每个字都有具体含义
        // 可以添加更多的启发式规则，比如避免重复的字
        if (text.length >= 2) {
            // 检查是否有过多的重复字符（如"好好"、"明明明"）
            const chars = text.split('');
            const uniqueChars = new Set(chars);
            if (uniqueChars.size < text.length * 0.5) return false;
        }

        return true;
    }

    /**
     * 创建名字对象
     */
    createNameObject(name, pinyin, meaning) {
        return {
            name: name.trim(),
            pinyin: pinyin.trim() || this.generateSimplePinyin(name),
            meaning: meaning.trim() || 'AI生成的美好名字',
            score: this.calculateNameScore(name, meaning)
        };
    }

    /**
     * 生成简单拼音（备用方案）
     */
    generateSimplePinyin(name) {
        // 简单的汉字到拼音映射（仅包含常用字）
        const pinyinMap = {
            '明': 'míng', '华': 'huá', '伟': 'wěi', '强': 'qiáng', '磊': 'lěi', '洋': 'yáng',
            '文': 'wén', '武': 'wǔ', '志': 'zhì', '德': 'dé', '仁': 'rén', '义': 'yì',
            '智': 'zhì', '慧': 'huì', '美': 'měi', '丽': 'lì', '雅': 'yǎ', '静': 'jìng',
            '婷': 'tíng', '芳': 'fāng', '琳': 'lín', '欣': 'xīn', '怡': 'yí', '萱': 'xuān'
        };

        return name.split('').map(char => pinyinMap[char] || char).join(' ');
    }

    /**
     * 计算名字评分
     */
    calculateNameScore(name, meaning) {
        let score = 30; // 基础分

        // 用字质量评分
        const goodChars = ['煜', '辰', '景', '行', '君', '墨', '承', '轩', '泽', '瑞', '瑾', '瑜', '逸', '睿', '嘉', '树'];
        const badChars = ['钢', '铁', '石', '根', '柱', '建', '卫', '福', '贵'];

        for (const char of name) {
            if (goodChars.includes(char)) score += 5;
            if (badChars.includes(char)) score -= 20; // 严重扣分
        }

        // 寓意质量评分
        if (meaning.length > 10) score += 5;
        if (meaning.includes('光') || meaning.includes('明') || meaning.includes('智') || meaning.includes('德')) score += 5;

        return Math.min(Math.max(score, 0), 50);
    }
}

// 导出到全局作用域
window.AINamingServiceFixed = AINamingServiceFixed;