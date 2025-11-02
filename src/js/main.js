// 中文取名神器 - 核心JavaScript文件

class ChineseNamingTool {
    constructor() {
        this.initializeData();
        this.bindEvents();
        this.currentNames = [];
        this.currentBaziInfo = null;
    }

    // 初始化数据
    initializeData() {
        // 天干地支
        this.heavenlyStems = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
        this.earthlyBranches = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
        
        // 五行对应
        this.stemElements = ['木', '木', '火', '火', '土', '土', '金', '金', '水', '水'];
        this.branchElements = ['水', '土', '木', '木', '土', '火', '火', '土', '金', '金', '土', '水'];
        
        // 时辰对应
        this.hourToBranch = {
            'zi': 0, 'chou': 1, 'yin': 2, 'mao': 3, 'chen': 4, 'si': 5,
            'wu': 6, 'wei': 7, 'shen': 8, 'you': 9, 'xu': 10, 'hai': 11
        };

        // 常用字库（按五行分类） - 扩充版本
        this.charactersByElement = {
            '金': {
                male: ['锐', '钢', '铭', '锦', '鑫', '瑞', '银', '铎', '钧', '锋', '钰', '镇', '鉴', '金', '钊', '铂', '铸', '锌', '钛', 
                       '钟', '铭', '钢', '锋', '锐', '钦', '铃', '镇', '银', '铁', '锌', '钛', '钰', '铎', '锦', '钧'],
                female: ['金', '银', '钰', '铃', '钗', '镯', '锦', '瑞', '铭', '钧', '镜', '钰', '铃', '锦', '银', '瑞', '钰', '铃', '钗', '镯',
                        '钰', '银', '锦', '瑞', '铃', '钗', '镯', '锌', '铭', '钧', '镜', '鑫', '镶', '钟', '铭', '锐']
            },
            '木': {
                male: ['杰', '林', '森', '栋', '枫', '桐', '柏', '松', '竹', '梓', '楠', '榕', '桦', '柯', '杨', '柳', '桑', '梧', '槐', '椿',
                       '柱', '栎', '柄', '梁', '檀', '桓', '桢', '桦', '柯', '椒', '榆', '榜', '樟', '权', '榛', '榜', '槿', '桔', '梅', '棋'],
                female: ['林', '梅', '兰', '菊', '莲', '荷', '桃', '李', '杏', '梨', '柳', '桂', '莉', '茉', '萍', '蓉', '薇', '蕾', '芳', '花',
                        '芝', '芬', '芸', '芯', '若', '苗', '英', '苑', '苓', '苔', '苒', '苗', '茜', '茗', '荟', '荷', '莎', '莹', '菁', '菲']
            },
            '水': {
                male: ['海', '江', '河', '波', '涛', '泉', '洋', '流', '润', '泽', '淼', '澄', '清', '深', '浩', '潮', '汇', '溪', '湖', '池',
                       '沛', '沐', '沙', '沈', '沉', '沧', '河', '泓', '法', '泉', '泰', '洪', '洲', '浩', '浦', '海', '涵', '淮', '深', '淳'],
                female: ['雨', '雪', '霞', '露', '霜', '云', '雾', '溪', '泉', '海', '江', '湖', '清', '洁', '润', '沁', '涵', '淑', '慧', '妍',
                        '汐', '汝', '汪', '沫', '河', '泓', '泽', '洁', '洋', '洛', '洪', '浣', '涟', '淼', '渝', '湘', '滢', '潇', '澄', '瀚']
            },
            '火': {
                male: ['辉', '炎', '焱', '烁', '炳', '炯', '明', '亮', '灿', '焕', '烨', '熠', '煜', '晓', '晨', '昊', '旭', '阳', '光', '耀',
                       '炜', '炫', '炬', '炳', '炯', '烈', '烽', '焰', '煊', '熔', '熙', '燃', '燎', '燊', '爝', '灯', '灿', '炽', '赫', '曜'],
                female: ['晓', '晨', '阳', '明', '亮', '灿', '烁', '焕', '辉', '曦', '暖', '炎', '烨', '熠', '煜', '昭', '晴', '朝', '彤', '丹',
                        '晗', '晧', '晨', '曦', '昕', '昀', '昊', '明', '昕', '映', '春', '昭', '晰', '晶', '智', '暄', '曈', '曙', '曜', '曦']
            },
            '土': {
                male: ['山', '岳', '峰', '岩', '石', '磊', '坤', '垣', '城', '堂', '墨', '土', '地', '田', '坚', '固', '基', '础', '培', '育',
                       '坤', '坦', '垠', '城', '埔', '域', '培', '基', '堂', '塘', '墉', '壁', '壤', '壮', '声', '壶', '壹', '增', '墨', '塞'],
                female: ['玉', '珍', '宝', '玛', '瑙', '琳', '琪', '琦', '瑜', '瑕', '璧', '瑶', '琼', '珠', '翡', '翠', '璞', '琴', '瑟', '筝',
                        '珂', '珊', '珍', '珏', '珐', '珑', '珙', '珞', '珠', '珥', '珧', '珩', '珪', '珮', '珲', '现', '琅', '理', '琚', '琛']
            }
        };

        // 寓意美好的字（通用） - 扩充版本
        this.meaningfulChars = {
            wisdom: ['智', '慧', '聪', '明', '睿', '哲', '颖', '思', '敏', '悟', '博', '学', '识', '知', '晓', '察', '研', '析', '理', '解'],
            virtue: ['德', '仁', '义', '礼', '信', '忠', '孝', '廉', '正', '善', '诚', '厚', '宽', '容', '和', '谦', '恭', '敬', '慈', '爱'],
            beauty: ['美', '丽', '艳', '娟', '秀', '雅', '静', '淑', '娴', '婉', '妍', '姿', '容', '貌', '颜', '色', '韵', '致', '优', '雅'],
            strength: ['强', '勇', '刚', '毅', '坚', '韧', '力', '威', '雄', '健', '壮', '猛', '烈', '勇', '豪', '霸', '魄', '气', '势', '威'],
            prosperity: ['富', '贵', '荣', '华', '昌', '盛', '兴', '旺', '发', '达', '财', '宝', '金', '银', '珠', '玉', '钻', '宝', '贵', '荣'],
            peace: ['安', '宁', '静', '和', '平', '祥', '康', '泰', '福', '吉', '顺', '畅', '舒', '适', '宜', '悦', '乐', '欢', '喜', '庆'],
            success: ['成', '功', '业', '就', '达', '进', '升', '登', '高', '峰', '胜', '利', '赢', '得', '获', '取', '拿', '捕', '夺', '争'],
            literary: ['文', '雅', '诗', '词', '书', '墨', '学', '士', '才', '华', '笔', '墨', '纸', '砚', '典', '籍', '章', '句', '韵', '律'],
            nature: ['山', '川', '河', '海', '风', '云', '雨', '雪', '花', '草', '树', '木', '石', '玉', '日', '月', '星', '辰', '天', '地'],
            seasons: ['春', '夏', '秋', '冬', '青', '绿', '红', '黄', '白', '紫', '暖', '凉', '热', '寒', '温', '霜', '露', '雾', '霞', '虹']
        };

        // 笔画数对应的吉凶
        this.strokeLuck = {
            1: '大吉', 3: '大吉', 5: '大吉', 6: '大吉', 7: '吉', 8: '大吉', 
            11: '大吉', 13: '大吉', 15: '大吉', 16: '大吉', 17: '吉', 18: '吉',
            21: '大吉', 23: '大吉', 24: '大吉', 25: '吉', 29: '吉', 31: '大吉',
            32: '大吉', 33: '大吉', 35: '大吉', 37: '大吉', 39: '吉', 41: '大吉',
            45: '大吉', 47: '大吉', 48: '吉', 52: '吉', 57: '吉', 61: '吉',
            63: '大吉', 65: '大吉', 67: '大吉', 68: '大吉', 81: '大吉'
        };

        // 常见姓氏笔画数
        this.surnameStrokes = {
            '王': 4, '李': 7, '张': 11, '刘': 15, '陈': 16, '杨': 13, '赵': 14, '黄': 12,
            '周': 8, '吴': 7, '徐': 10, '孙': 10, '胡': 9, '朱': 6, '高': 10, '林': 8,
            '何': 7, '郭': 15, '马': 10, '罗': 19, '梁': 11, '宋': 7, '郑': 19, '谢': 17,
            '韩': 17, '唐': 10, '冯': 12, '于': 3, '董': 15, '萧': 18, '程': 12, '曹': 11,
            '袁': 10, '邓': 19, '许': 11, '傅': 12, '沈': 7, '曾': 12, '彭': 12, '吕': 7,
            '苏': 22, '卢': 16, '蒋': 17, '蔡': 17, '贾': 13, '丁': 2, '魏': 18, '薛': 19,
            '叶': 15, '阎': 16, '余': 7, '潘': 16, '杜': 7, '戴': 18, '夏': 10, '钟': 17,
            '汪': 8, '田': 5, '任': 6, '姜': 9, '范': 15, '方': 4, '石': 5, '姚': 9,
            '谭': 19, '廖': 14, '邹': 17, '熊': 14, '金': 8, '陆': 16, '郝': 14, '孔': 4,
            '白': 5, '崔': 11, '康': 11, '毛': 4, '邱': 12, '秦': 10, '江': 7, '史': 5,
            '顾': 21, '侯': 9, '邵': 12, '孟': 8, '龙': 16, '万': 15, '段': 9, '章': 11,
            '钱': 16, '汤': 13, '尹': 4, '黎': 15, '易': 8, '常': 11, '武': 8, '乔': 12,
            '贺': 12, '赖': 16, '龚': 22, '文': 4
        };
    }

    // 绑定事件
    bindEvents() {
        const form = document.getElementById('namingForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.generateNames();
            });
        }

        // 设置默认日期为今天
        const birthDateInput = document.getElementById('birthDate');
        if (birthDateInput) {
            const today = new Date().toISOString().split('T')[0];
            birthDateInput.value = today;
        }

        // 添加输入时清除错误状态的事件监听
        this.addInputValidationListeners();
    }

    // 添加输入验证监听器
    addInputValidationListeners() {
        // 姓氏输入框
        const surnameInput = document.getElementById('surname');
        if (surnameInput) {
            surnameInput.addEventListener('input', () => {
                this.clearFieldError('surname');
            });
        }

        // 性别单选按钮
        const genderInputs = document.querySelectorAll('input[name="gender"]');
        genderInputs.forEach(input => {
            input.addEventListener('change', () => {
                this.clearFieldError('gender');
            });
        });

        // 出生日期
        const birthDateInput = document.getElementById('birthDate');
        if (birthDateInput) {
            birthDateInput.addEventListener('change', () => {
                this.clearFieldError('birthDate');
            });
        }
    }

    // 清除单个字段错误
    clearFieldError(fieldName) {
        if (fieldName === 'gender') {
            const radioGroup = document.querySelector('.radio-group');
            if (radioGroup) {
                radioGroup.parentElement.classList.remove('error');
                const errorElement = radioGroup.parentElement.querySelector('.form-error');
                if (errorElement) {
                    errorElement.classList.remove('show');
                }
            }
        } else {
            const field = document.getElementById(fieldName);
            if (field) {
                field.parentElement.classList.remove('error');
                const errorElement = field.parentElement.querySelector('.form-error');
                if (errorElement) {
                    errorElement.classList.remove('show');
                }
            }
        }
    }

    // 计算生辰八字
    calculateBaZi(birthDate, birthTime = null) {
        const date = new Date(birthDate);
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        const day = date.getDate();

        // 计算年柱
        const yearOffset = (year - 1864) % 60; // 1864年是甲子年
        const yearStem = this.heavenlyStems[yearOffset % 10];
        const yearBranch = this.earthlyBranches[yearOffset % 12];

        // 计算月柱 (简化算法)
        const monthOffset = (year - 1864) * 12 + month - 1;
        const monthStem = this.heavenlyStems[(monthOffset % 60) % 10];
        const monthBranch = this.earthlyBranches[(month + 1) % 12];

        // 计算日柱 (简化算法)
        const dayOffset = Math.floor((date - new Date(1864, 0, 1)) / (1000 * 60 * 60 * 24));
        const dayStem = this.heavenlyStems[dayOffset % 10];
        const dayBranch = this.earthlyBranches[dayOffset % 12];

        // 计算时柱
        let hourStem = '甲', hourBranch = '子';
        if (birthTime && this.hourToBranch[birthTime] !== undefined) {
            const hourIndex = this.hourToBranch[birthTime];
            hourBranch = this.earthlyBranches[hourIndex];
            // 时干根据日干推算
            const dayIndex = this.heavenlyStems.indexOf(dayStem);
            hourStem = this.heavenlyStems[(dayIndex * 2 + hourIndex) % 10];
        }

        return {
            year: yearStem + yearBranch,
            month: monthStem + monthBranch,
            day: dayStem + dayBranch,
            hour: hourStem + hourBranch,
            elements: {
                year: this.getElementFromStemBranch(yearStem, yearBranch),
                month: this.getElementFromStemBranch(monthStem, monthBranch),
                day: this.getElementFromStemBranch(dayStem, dayBranch),
                hour: this.getElementFromStemBranch(hourStem, hourBranch)
            }
        };
    }

    // 获取天干地支对应的五行
    getElementFromStemBranch(stem, branch) {
        const stemIndex = this.heavenlyStems.indexOf(stem);
        const branchIndex = this.earthlyBranches.indexOf(branch);
        return {
            stem: this.stemElements[stemIndex],
            branch: this.branchElements[branchIndex]
        };
    }

    // 分析五行缺失
    analyzeFiveElements(baziInfo) {
        const elements = ['金', '木', '水', '火', '土'];
        const elementCount = { '金': 0, '木': 0, '水': 0, '火': 0, '土': 0 };

        // 统计五行
        Object.values(baziInfo.elements).forEach(elem => {
            elementCount[elem.stem]++;
            elementCount[elem.branch]++;
        });

        // 找出缺失和较弱的五行
        const missing = elements.filter(elem => elementCount[elem] === 0);
        const weak = elements.filter(elem => elementCount[elem] === 1);

        return {
            count: elementCount,
            missing: missing,
            weak: weak,
            dominant: elements.filter(elem => elementCount[elem] >= 3)
        };
    }

    // 计算汉字笔画数
    getCharacterStrokes(char) {
        // 简化版本，实际应该查询完整的字典
        const commonStrokes = {
            // 一画
            '一': 1, '乙': 1, '丁': 2, '七': 2, '九': 2, '了': 2, '二': 2, '人': 2,
            // 三画
            '三': 3, '上': 3, '下': 3, '个': 3, '久': 3, '么': 3, '也': 3, '于': 3,
            // 四画
            '不': 4, '与': 4, '丑': 4, '专': 4, '且': 4, '丙': 4, '世': 4, '丘': 4,
            // 五画
            '世': 5, '且': 5, '丙': 5, '业': 5, '丛': 5, '东': 5, '丝': 5, '丢': 5,
            // 更多常用字...
            '文': 4, '武': 8, '明': 8, '亮': 9, '华': 14, '国': 11, '建': 9, '伟': 11,
            '德': 15, '志': 7, '忠': 8, '孝': 7, '仁': 4, '义': 13, '礼': 18, '智': 12,
            '信': 9, '和': 8, '平': 5, '安': 6, '康': 11, '健': 11, '强': 12, '勇': 9,
            '美': 9, '丽': 19, '雅': 12, '静': 16, '秀': 7, '慧': 15, '聪': 17, '颖': 16
        };

        if (commonStrokes[char]) {
            return commonStrokes[char];
        }

        // 如果找不到，返回估算值（基于Unicode区间）
        const code = char.charCodeAt(0);
        if (code >= 0x4e00 && code <= 0x9fff) {
            // 简单估算：根据字符复杂度
            if (code <= 0x5000) return Math.floor(Math.random() * 5) + 3;
            if (code <= 0x6000) return Math.floor(Math.random() * 8) + 5;
            if (code <= 0x7000) return Math.floor(Math.random() * 10) + 8;
            return Math.floor(Math.random() * 15) + 10;
        }
        return 10; // 默认值
    }

    // 生成名字
    async generateNames() {
        // 防止重复调用
        if (this.isGenerating) {
            console.log('⚠️ 正在生成中，忽略重复调用');
            return;
        }

        this.isGenerating = true;
        console.log('开始生成名字...');
        this.showLoading(true);

        try {
            const formData = this.getFormData();
            if (!formData) {
                console.log('表单数据无效');
                this.showLoading(false);
                return;
            }

            console.log('表单数据:', formData);

            // 保存当前表单数据
            this.saveCurrentFormData(formData);

            // 强制使用AI生成名字
            console.log('使用AI生成名字...');
            await this.generateWithAI(formData);

        } catch (error) {
            console.error('生成名字时出错:', error);
            alert('生成名字时出现错误，请重试');
            this.showLoading(false);
        }
    }

    // 使用AI生成名字
    async generateWithAI(formData) {
        try {
            // 显示AI加载提示，包含等待提示
            this.showLoading(true, '🤖 Kimi AI正在为您生成独特的名字...\n⏱️ 请耐心等待，避免频繁点击');

            console.log('🚀 调用AI服务，传入表单数据:', formData);

            // 调用AI服务生成名字 - 使用修复版严格风格约束
            let aiNames = null;

            // 获取AI设置
            const aiSettings = JSON.parse(localStorage.getItem('aiSettings') || '{}');

            // 构建AI参数（提前定义以确保作用域正确）
            const aiParams = {
                surname: formData.surname,
                gender: formData.gender,
                birthDate: formData.birthDate,
                birthTime: formData.birthTime,
                preferences: formData.preferences || [],
                avoidChars: formData.avoidChars || [],
                preferredChars: formData.preferredChars || [],
                provider: aiSettings.provider || 'kimi',
                apiKey: aiSettings.apiKey || 'sk-b6IF1eh6k2AVVPs7PVimpzlxwjIcjBVr8kCYEDJ2UGQJTvg4',
                strategy: aiSettings.strategy || 'balanced',
                temperature: 0.4, // 降低温度，更严格
                maxNames: aiSettings.maxNames || 10,
                style: formData.preferences && formData.preferences.length > 0
                    ? this.getPreferenceStyleText(formData.preferences)
                    : '寓意深远'
            };

            // 优先使用修复版AI服务
            if (window.AINamingServiceFixed) {
                console.log('🔧 使用修复版AI服务（严格风格约束）');
                const aiServiceFixed = new window.AINamingServiceFixed();
                aiNames = await aiServiceFixed.generateNamesWithAI(aiParams);

            } else if (window.aiUI) {
                console.log('使用原始AI服务');
                aiNames = await window.aiUI.generateNamesWithAI();
            }

            if (aiNames && aiNames.length > 0) {
                console.log('✅ AI生成成功，获得', aiNames.length, '个名字');
                // 计算生辰八字（用于显示）
                this.currentBaziInfo = this.calculateBaZi(formData.birthDate, formData.birthTime);
                const elementAnalysis = this.analyzeFiveElements(this.currentBaziInfo);

                // 处理AI生成的名字
                this.currentNames = aiNames.map((aiName, index) => {
                    const nameOnly = aiName.name || '';
                    const fullName = formData.surname + nameOnly;

                    return {
                        fullName: fullName,
                        firstName: nameOnly.substring(0, 1) || '',
                        secondName: nameOnly.length > 1 ? nameOnly.substring(1) : '',
                        totalScore: aiName.score || aiName.qualityScore || 85,
                        strokeScore: 80,
                        elementScore: 85,
                        pronunciationScore: 90,
                        meaningScore: aiName.meaning ? 95 : 85,
                        aiGenerated: true,
                        pinyin: aiName.pinyin || this.generatePinyin(fullName),
                        meaning: aiName.meaning || 'AI生成的美好名字',
                        poetry: aiName.poetry || '',
                        analysis: aiName.analysis || [aiName.meaning || 'AI生成的美好名字'],
                        styleValidation: aiName.styleValidation || null,
                        style: aiParams.style,
                        // 添加缺失的笔画信息
                        strokes: this.calculateStrokes(fullName),
                        totalStrokes: this.calculateTotalStrokes(fullName)
                    };
                });

                console.log('AI生成名字:', this.currentNames.length, '个');
                console.log('📋 第一个名字详情:', this.currentNames[0]);
            } else {
                // AI失败，询问用户是否使用传统算法
                console.log('AI生成失败，提供备用方案');
                this.showLoading(false);

                const useFallback = confirm('AI服务暂时不可用，是否使用传统算法生成名字？\n\n传统算法同样可以生成寓意优美的名字。');

                if (useFallback) {
                    console.log('用户选择使用传统算法');
                    await this.generateTraditional(formData);
                    return;
                } else {
                    alert('AI服务未能生成名字，请稍后重试');
                    return;
                }
            }

            // 显示结果
            this.displayResults(formData);
        } catch (error) {
            console.error('AI生成失败:', error);
            console.error('错误详情:', {
                message: error.message,
                stack: error.stack,
                name: error.name
            });

            // 提供更详细的错误信息
            let errorMessage = 'AI服务暂时不可用。\n\n';

            if (error.message.includes('fetch')) {
                errorMessage += '网络连接问题：\n';
                errorMessage += '- 请检查网络连接\n';
                errorMessage += '- 检查防火墙设置\n';
                errorMessage += '- 尝试刷新页面\n';
            } else if (error.message.includes('401') || error.message.includes('API密钥无效')) {
                errorMessage += 'API密钥问题：\n';
                errorMessage += '- 请检查API密钥是否正确\n';
                errorMessage += '- 检查密钥是否已过期\n';
            } else if (error.message.includes('429')) {
                errorMessage += 'API调用频率限制：\n';
                errorMessage += '- 请等待30秒后再试\n';
                errorMessage += '- 系统已启用请求间隔保护\n';
                errorMessage += '- 建议避免连续快速点击\n';
                errorMessage += '- 可使用诊断工具检查配额\n';
            } else if (error.message.includes('500') || error.message.includes('502') || error.message.includes('503')) {
                errorMessage += '服务端问题：\n';
                errorMessage += '- Kimi服务暂时不可用\n';
                errorMessage += '- 请稍后重试\n';
            } else {
                errorMessage += `详细错误：${error.message}\n`;
                errorMessage += '请检查控制台获取更多信息\n';
            }

            errorMessage += '\n您也可以使用诊断工具进行详细检查。';

            // 提供备用方案选项
            const useFallback = confirm(errorMessage + '\n\n是否使用传统算法生成名字？\n\n传统算法同样可以生成寓意优美的名字。');

            if (useFallback) {
                console.log('用户选择使用传统算法作为备用方案');
                await this.generateTraditional(formData);
                return;
            } else {
                alert(errorMessage);
            }
        } finally {
            this.isGenerating = false;
            this.showLoading(false);
        }
    }

    // 使用传统算法生成名字
    async generateTraditional(formData) {
        this.showLoading(true, '正在为您精心挑选名字...');

        // 模拟生成时间
        await new Promise(resolve => setTimeout(resolve, 1500));

        // 计算生辰八字
        this.currentBaziInfo = this.calculateBaZi(formData.birthDate, formData.birthTime);
        console.log('八字信息:', this.currentBaziInfo);

        const elementAnalysis = this.analyzeFiveElements(this.currentBaziInfo);
        console.log('五行分析:', elementAnalysis);

        // 生成候选字符
        const candidates = this.generateCandidateCharacters(formData, elementAnalysis);
        console.log('候选字符:', candidates.length, '个');

        // 生成名字组合
        this.currentNames = this.generateNameCombinations(formData, candidates, elementAnalysis);
        console.log('生成名字:', this.currentNames.length, '个');

        // 显示结果
        this.displayResults(formData);
        this.showLoading(false);
    }

    // 获取表单数据
    getFormData() {
        // 清除之前的错误状态
        this.clearFormErrors();

        const surname = document.getElementById('surname').value.trim();
        const genderInputs = document.querySelectorAll('input[name="gender"]');
        const birthDate = document.getElementById('birthDate').value;
        const birthTime = document.getElementById('birthTime').value;
        const avoidChars = document.getElementById('avoidChars').value.trim();
        const preferredChars = document.getElementById('preferredChars').value.trim();
        const preferences = Array.from(document.querySelectorAll('input[name="preferences"]:checked')).map(cb => cb.value);

        let gender = null;
        genderInputs.forEach(input => {
            if (input.checked) gender = input.value;
        });

        let hasError = false;

        // 验证姓氏
        if (!surname) {
            this.showFieldError('surname', '请输入姓氏');
            hasError = true;
        }

        // 验证性别
        if (!gender) {
            this.showFieldError('gender', '请选择性别');
            hasError = true;
        }

        // 验证出生日期
        if (!birthDate) {
            this.showFieldError('birthDate', '请选择出生日期');
            hasError = true;
        }

        if (hasError) {
            // 滚动到第一个错误字段
            const firstError = document.querySelector('.form-group.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return null;
        }

        return {
            surname,
            gender,
            birthDate,
            birthTime,
            avoidChars: avoidChars.split(''),
            preferredChars: preferredChars ? preferredChars.split(/[\s,，、]+/).filter(char => char.trim()) : [],
            preferences
        };
    }

    // 显示字段错误
    showFieldError(fieldName, message) {
        const fieldMap = {
            'surname': 'surname',
            'gender': 'gender',
            'birthDate': 'birthDate'
        };

        let field;
        if (fieldName === 'gender') {
            field = document.querySelector('.radio-group');
            if (field) {
                field.parentElement.classList.add('error');
                const errorElement = field.parentElement.querySelector('.form-error');
                if (errorElement) {
                    errorElement.textContent = message;
                    errorElement.classList.add('show');
                }
            }
        } else {
            field = document.getElementById(fieldMap[fieldName]);
            if (field) {
                field.parentElement.classList.add('error');
                const errorElement = field.parentElement.querySelector('.form-error');
                if (errorElement) {
                    errorElement.textContent = message;
                    errorElement.classList.add('show');
                }
            }
        }
    }

    // 清除表单错误
    clearFormErrors() {
        document.querySelectorAll('.form-group.error').forEach(group => {
            group.classList.remove('error');
        });
        document.querySelectorAll('.radio-group.error').forEach(group => {
            group.classList.remove('error');
            group.parentElement.classList.remove('error');
        });
        document.querySelectorAll('.form-error').forEach(error => {
            error.classList.remove('show');
        });
    }

    // 生成候选字符
    generateCandidateCharacters(formData, elementAnalysis) {
        let candidates = [];

        console.log('开始生成候选字符...');
        console.log('五行分析:', elementAnalysis);

        // 根据五行缺失选择字符
        const needElements = [...elementAnalysis.missing, ...elementAnalysis.weak];
        console.log('需要补充的五行:', needElements);
        
        if (needElements.length > 0) {
            needElements.forEach(element => {
                if (this.charactersByElement[element] && this.charactersByElement[element][formData.gender]) {
                    const elementChars = this.charactersByElement[element][formData.gender];
                    candidates.push(...elementChars);
                    console.log(`添加${element}行字符:`, elementChars.length, '个');
                }
            });
        }

        // 根据偏好添加字符
        console.log('用户偏好:', formData.preferences);
        if (formData.preferences.includes('traditional')) {
            candidates.push(...this.meaningfulChars.virtue);
            candidates.push(...this.meaningfulChars.wisdom);
            console.log('添加传统经典字符');
        }

        if (formData.preferences.includes('modern')) {
            candidates.push(...this.meaningfulChars.success);
            candidates.push(...this.meaningfulChars.strength);
            console.log('添加现代时尚字符');
        }

        if (formData.preferences.includes('literary')) {
            candidates.push(...this.meaningfulChars.literary);
            candidates.push(...this.meaningfulChars.beauty);
            candidates.push(...this.meaningfulChars.nature);
            console.log('添加诗词文雅字符');
        }

        if (formData.preferences.includes('meaningful')) {
            candidates.push(...this.meaningfulChars.prosperity);
            candidates.push(...this.meaningfulChars.peace);
            candidates.push(...this.meaningfulChars.seasons);
            console.log('添加寓意深远字符');
        }

        // 如果没有偏好，添加通用好字
        if (formData.preferences.length === 0) {
            console.log('无特定偏好，添加通用好字');
            Object.values(this.meaningfulChars).forEach(chars => {
                candidates.push(...chars.slice(0, 2)); // 每类取前2个，增加多样性
            });
        }

        // 移除避开的字符
        if (formData.avoidChars.length > 0) {
            const originalLength = candidates.length;
            candidates = candidates.filter(char => !formData.avoidChars.includes(char));
            console.log(`移除避忌字符 ${originalLength - candidates.length} 个`);
        }

        // 去重并随机打乱
        candidates = [...new Set(candidates)];
        console.log('去重后候选字符数量:', candidates.length);
        
        return this.shuffleArray(candidates);
    }

    // 生成名字组合（优化版本 - 增加多样性）
    generateNameCombinations(formData, candidates, elementAnalysis) {
        const names = [];
        const maxNames = 12;
        const surnameStrokes = this.surnameStrokes[formData.surname] || this.getCharacterStrokes(formData.surname);

        console.log('开始生成名字组合，候选字符数量:', candidates.length);

        // 确保有足够的候选字符
        if (candidates.length < 15) {
            const additionalChars = formData.gender === 'male' ? 
                ['明', '华', '伟', '强', '勇', '智', '文', '武', '建', '国', '志', '德', '仁', '义', '礼', '信', '博', '轩', '宇', '泽'] :
                ['美', '丽', '雅', '静', '慧', '聪', '颖', '秀', '娟', '婷', '芳', '花', '莲', '梅', '兰', '菊', '萱', '雨', '欣', '怡'];
            
            candidates.push(...additionalChars.filter(char => !candidates.includes(char)));
            console.log('添加通用字符后候选数量:', candidates.length);
        }

        // 将候选字符分为不同类别，确保多样性
        const firstCharPool = this.shuffleArray([...candidates]);  // 第一个字的候选池
        const secondCharPool = this.shuffleArray([...candidates]); // 第二个字的候选池
        
        // 用于跟踪已使用的字符，避免过度重复
        const usedFirstChars = new Set();
        const usedSecondChars = new Set();
        const usedCombinations = new Set();

        // 策略1: 生成多样化的双字名
        const maxDoubleNames = Math.ceil(maxNames * 0.75); // 大约9个双字名
        let attempts = 0;
        const maxAttempts = 200;

        while (names.length < maxDoubleNames && attempts < maxAttempts) {
            attempts++;
            
            // 随机选择第一个字和第二个字
            const firstIndex = Math.floor(Math.random() * firstCharPool.length);
            const secondIndex = Math.floor(Math.random() * secondCharPool.length);
            
            const firstName = firstCharPool[firstIndex];
            const secondName = secondCharPool[secondIndex];
            
            // 避免相同字符
            if (firstName === secondName) continue;
            
            const combination = firstName + secondName;
            
            // 避免重复组合
            if (usedCombinations.has(combination)) continue;
            
            const fullName = formData.surname + firstName + secondName;

            const nameInfo = this.analyzeNameQuality(
                fullName, 
                surnameStrokes, 
                elementAnalysis,
                formData
            );

            if (nameInfo.totalScore >= 70) {
                // 检查多样性约束
                const firstCharUsageCount = Array.from(usedFirstChars).filter(char => char === firstName).length;
                const secondCharUsageCount = Array.from(usedSecondChars).filter(char => char === secondName).length;
                
                // 限制同一个字在第一位或第二位的使用次数
                const shouldAdd = firstCharUsageCount < 2 && secondCharUsageCount < 2;
                
                if (shouldAdd) {
                    names.push({
                        fullName,
                        firstName,
                        secondName,
                        ...nameInfo
                    });
                    
                    usedFirstChars.add(firstName);
                    usedSecondChars.add(secondName);
                    usedCombinations.add(combination);
                    
                    console.log(`添加双字名: ${fullName} (评分: ${nameInfo.totalScore})`);
                }
            }
        }

        // 策略2: 添加精选的单字名
        const maxSingleNames = maxNames - names.length;
        const singleCharCandidates = this.shuffleArray([...candidates]);
        
        for (let i = 0; i < singleCharCandidates.length && names.length < maxNames; i++) {
            const firstName = singleCharCandidates[i];
            const fullName = formData.surname + firstName;

            // 避免与双字名的第一个字重复
            if (usedFirstChars.has(firstName)) continue;

            const nameInfo = this.analyzeNameQuality(
                fullName, 
                surnameStrokes, 
                elementAnalysis,
                formData
            );

            if (nameInfo.totalScore >= 65) {
                names.push({
                    fullName,
                    firstName,
                    secondName: '',
                    ...nameInfo
                });
                
                console.log(`添加单字名: ${fullName} (评分: ${nameInfo.totalScore})`);
            }
        }

        console.log('生成的名字数量:', names.length);

        // 策略3: 如果名字仍然不足，使用保底策略
        if (names.length < 8) {
            console.log('名字数量不足，使用保底策略');
            const fallbackPairs = formData.gender === 'male' ? 
                [['子', '轩'], ['梓', '豪'], ['俊', '杰'], ['志', '强'], ['文', '博'], ['宇', '轩']] :
                [['雨', '萱'], ['梓', '涵'], ['诗', '雅'], ['婉', '清'], ['思', '琪'], ['语', '嫣']];
            
            for (const [first, second] of fallbackPairs) {
                if (names.length >= maxNames) break;
                
                const fullName = formData.surname + first + second;
                const nameInfo = this.analyzeNameQuality(fullName, surnameStrokes, elementAnalysis, formData);
                
                // 检查是否已存在
                const exists = names.some(name => name.fullName === fullName);
                if (!exists) {
                    names.push({
                        fullName,
                        firstName: first,
                        secondName: second,
                        ...nameInfo
                    });
                }
            }
        }

        // 按评分排序，但保持一定的多样性
        const sortedNames = names
            .sort((a, b) => {
                // 优先考虑评分，但给多样性加权
                const scoreDiff = b.totalScore - a.totalScore;
                if (Math.abs(scoreDiff) <= 5) {
                    // 分数相近时，优先选择字符更独特的名字
                    return Math.random() - 0.5;
                }
                return scoreDiff;
            })
            .slice(0, maxNames);
            
        console.log('最终返回名字数量:', sortedNames.length);
        
        // 输出多样性统计
        const firstChars = sortedNames.map(n => n.firstName);
        const secondChars = sortedNames.map(n => n.secondName).filter(s => s);
        console.log('第一个字使用情况:', [...new Set(firstChars)].length, '个不同字符');
        console.log('第二个字使用情况:', [...new Set(secondChars)].length, '个不同字符');
        
        return sortedNames;
    }

    // 分析名字质量
    analyzeNameQuality(fullName, surnameStrokes, elementAnalysis, formData) {
        const chars = fullName.split('');
        const surname = chars[0];
        const firstNameChars = chars.slice(1);

        // 计算笔画
        const strokes = chars.map(char => this.getCharacterStrokes(char));
        const totalStrokes = strokes.reduce((sum, s) => sum + s, 0);

        // 计算三才五格
        const nameGrids = this.calculateNameGrids(strokes);

        // 计算各项评分
        const strokeScore = this.calculateStrokeScore(nameGrids);
        const elementScore = this.calculateElementScore(firstNameChars, elementAnalysis);
        const pronunciationScore = this.calculatePronunciationScore(fullName);
        const meaningScore = this.calculateMeaningScore(firstNameChars, formData.preferences);

        const totalScore = Math.round(
            strokeScore * 0.3 + 
            elementScore * 0.3 + 
            pronunciationScore * 0.2 + 
            meaningScore * 0.2
        );

        return {
            totalScore,
            strokeScore,
            elementScore,
            pronunciationScore,
            meaningScore,
            strokes,
            totalStrokes,
            nameGrids,
            analysis: this.generateNameAnalysis(fullName, firstNameChars, elementAnalysis)
        };
    }

    // 计算三才五格
    calculateNameGrids(strokes) {
        const tianGe = strokes.length > 1 ? strokes[0] + strokes[1] : strokes[0] + 1;
        const renGe = strokes.length > 2 ? strokes[1] + strokes[2] : strokes[1];
        const diGe = strokes.length > 2 ? strokes[2] + (strokes[3] || 1) : strokes[1] + 1;
        const waiGe = strokes.length > 2 ? strokes[0] + strokes[3] || 1 : strokes[0] + 1;
        const zongGe = strokes.reduce((sum, s) => sum + s, 0);

        return { tianGe, renGe, diGe, waiGe, zongGe };
    }

    // 计算笔画评分
    calculateStrokeScore(grids) {
        let score = 0;
        const gridNames = ['tianGe', 'renGe', 'diGe', 'waiGe', 'zongGe'];
        
        gridNames.forEach(gridName => {
            const value = grids[gridName];
            if (this.strokeLuck[value]) {
                const luck = this.strokeLuck[value];
                if (luck === '大吉') score += 20;
                else if (luck === '吉') score += 15;
                else score += 10;
            } else {
                score += 10; // 中性
            }
        });

        return Math.min(100, score);
    }

    // 计算五行评分
    calculateElementScore(nameChars, elementAnalysis) {
        // 简化的五行评分算法
        const needElements = [...elementAnalysis.missing, ...elementAnalysis.weak];
        if (needElements.length === 0) return 90; // 五行平衡

        let score = 60; // 基础分
        nameChars.forEach(char => {
            // 检查字符是否补充所需五行（简化判断）
            const charElement = this.guessCharacterElement(char);
            if (needElements.includes(charElement)) {
                score += 20;
            }
        });

        return Math.min(100, score);
    }

    // 猜测字符五行（简化版）
    guessCharacterElement(char) {
        // 根据偏旁部首简单判断
        if ('金钅铁钢银铜'.includes(char) || char.includes('金') || char.includes('钅')) return '金';
        if ('木林森树枝叶'.includes(char) || char.includes('木') || char.includes('艹')) return '木';
        if ('水江河湖海洋'.includes(char) || char.includes('水') || char.includes('氵')) return '水';
        if ('火炎焱阳光明'.includes(char) || char.includes('火') || char.includes('日')) return '火';
        if ('土山石岩地田'.includes(char) || char.includes('土') || char.includes('山')) return '土';
        
        // 默认返回土（最平和的五行）
        return '土';
    }

    // 计算读音评分
    calculatePronunciationScore(fullName) {
        // 简化的读音评分：检查基本的音韵规律
        let score = 80; // 基础分

        // 检查是否有重复字
        const chars = fullName.split('');
        const uniqueChars = new Set(chars);
        if (uniqueChars.size < chars.length) {
            score -= 20; // 有重复字扣分
        }

        // 简单的音韵检查（实际应该使用拼音库）
        // 这里只是示例逻辑
        return score;
    }

    // 计算寓意评分
    calculateMeaningScore(nameChars, preferences) {
        let score = 70; // 基础分

        nameChars.forEach(char => {
            // 检查是否是有积极寓意的字
            let found = false;
            Object.values(this.meaningfulChars).forEach(charArray => {
                if (charArray.includes(char)) {
                    score += 15;
                    found = true;
                }
            });

            if (!found) {
                score += 5; // 中性字符也有基础分
            }
        });

        return Math.min(100, score);
    }

    // 生成名字分析
    generateNameAnalysis(fullName, nameChars, elementAnalysis) {
        const analysis = [];

        // 五行分析
        if (elementAnalysis.missing.length > 0) {
            analysis.push(`补充五行：${elementAnalysis.missing.join('、')}`);
        }

        // 寓意分析
        nameChars.forEach(char => {
            Object.entries(this.meaningfulChars).forEach(([category, chars]) => {
                if (chars.includes(char)) {
                    const meanings = {
                        wisdom: '智慧聪颖',
                        virtue: '品德高尚',
                        beauty: '美丽优雅',
                        strength: '刚强勇敢',
                        prosperity: '富贵荣华',
                        peace: '平安吉祥',
                        success: '成功上进',
                        literary: '文雅有才'
                    };
                    analysis.push(`${char}字寓意${meanings[category]}`);
                }
            });
        });

        return analysis;
    }

    // 显示结果
    displayResults(formData) {
        const resultsSection = document.getElementById('resultsSection');
        const baziGrid = document.getElementById('baziGrid');
        const namesGrid = document.getElementById('namesGrid');

        // 显示八字信息
        baziGrid.innerHTML = `
            <div class="bazi-item">
                <div class="bazi-label">年柱</div>
                <div class="bazi-value">${this.currentBaziInfo.year}</div>
            </div>
            <div class="bazi-item">
                <div class="bazi-label">月柱</div>
                <div class="bazi-value">${this.currentBaziInfo.month}</div>
            </div>
            <div class="bazi-item">
                <div class="bazi-label">日柱</div>
                <div class="bazi-value">${this.currentBaziInfo.day}</div>
            </div>
            <div class="bazi-item">
                <div class="bazi-label">时柱</div>
                <div class="bazi-value">${this.currentBaziInfo.hour}</div>
            </div>
        `;

        // 显示推荐名字
        console.log('🎯 准备显示名字，currentNames:', this.currentNames);
        namesGrid.innerHTML = this.currentNames.map(name => this.createNameCard(name)).join('');

        resultsSection.style.display = 'block';
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    }

    // 创建名字卡片
    createNameCard(nameInfo) {
        console.log('🔍 创建名字卡片 - nameInfo:', nameInfo);

        // 确保必要的字段存在
        const fullName = nameInfo.fullName || nameInfo.name || '未知名字';
        const pinyin = nameInfo.pinyin || this.generatePinyin(fullName);
        const score = nameInfo.totalScore || 85;
        const analysis = nameInfo.analysis || ['寓意美好'];

        console.log('📝 卡片数据:', { fullName, pinyin, score, analysis });

        return `
            <div class="name-card" onclick="showNameDetails('${fullName}')">
                <div class="name-main">
                    <div class="name-text">${fullName}</div>
                    <div class="name-pinyin">${pinyin}</div>
                </div>
                <div class="name-score">
                    <div class="score-circle">${score}</div>
                    <div class="score-label">综合评分</div>
                </div>
                <div class="name-meanings">
                    ${analysis.slice(0, 3).map(item =>
                        `<div class="meaning-item">
                            <i class="fas fa-star"></i>
                            ${item}
                        </div>`
                    ).join('')}
                </div>
            </div>
        `;
    }

    // 简化的拼音生成（实际应该使用专业的拼音库）
    generatePinyin(name) {
        // 扩展的拼音字典
        const pinyinMap = {
            // 常见姓氏
            '王': 'wáng', '李': 'lǐ', '张': 'zhāng', '刘': 'liú', '陈': 'chén', '杨': 'yáng',
            '赵': 'zhào', '黄': 'huáng', '周': 'zhōu', '吴': 'wú', '徐': 'xú', '孙': 'sūn',
            '胡': 'hú', '朱': 'zhū', '高': 'gāo', '林': 'lín', '何': 'hé', '郭': 'guō',
            '马': 'mǎ', '罗': 'luó', '梁': 'liáng', '宋': 'sòng', '郑': 'zhèng', '谢': 'xiè',
            '韩': 'hán', '唐': 'táng', '冯': 'féng', '于': 'yú', '董': 'dǒng', '萧': 'xiāo',
            '程': 'chéng', '曹': 'cáo', '袁': 'yuán', '邓': 'dèng', '许': 'xǔ', '傅': 'fù',
            '沈': 'shěn', '曾': 'zēng', '彭': 'péng', '吕': 'lǚ', '苏': 'sū', '卢': 'lú',
            '蒋': 'jiǎng', '蔡': 'cài', '贾': 'jiǎ', '丁': 'dīng', '魏': 'wèi', '薛': 'xuē',
            '叶': 'yè', '阎': 'yán', '余': 'yú', '潘': 'pān', '杜': 'dù', '戴': 'dài',
            '夏': 'xià', '钟': 'zhōng', '汪': 'wāng', '田': 'tián', '任': 'rèn', '姜': 'jiāng',
            '范': 'fàn', '方': 'fāng', '石': 'shí', '姚': 'yáo', '谭': 'tán', '廖': 'liào',
            '邹': 'zōu', '熊': 'xióng', '金': 'jīn', '陆': 'lù', '郝': 'hǎo', '孔': 'kǒng',
            '白': 'bái', '崔': 'cuī', '康': 'kāng', '毛': 'máo', '邱': 'qiū', '秦': 'qín',
            '江': 'jiāng', '史': 'shǐ', '顾': 'gù', '侯': 'hóu', '邵': 'shào', '孟': 'mèng',
            '龙': 'lóng', '万': 'wàn', '段': 'duàn', '章': 'zhāng', '钱': 'qián', '汤': 'tāng',
            '尹': 'yǐn', '黎': 'lí', '易': 'yì', '常': 'cháng', '武': 'wǔ', '乔': 'qiáo',
            '贺': 'hè', '赖': 'lài', '龚': 'gōng', '文': 'wén',

            // 男性常用字
            '明': 'míng', '华': 'huá', '德': 'dé', '志': 'zhì', '伟': 'wěi', '强': 'qiáng',
            '建': 'jiàn', '国': 'guó', '军': 'jūn', '杰': 'jié', '涛': 'tāo', '磊': 'lěi',
            '鹏': 'péng', '飞': 'fēi', '超': 'chāo', '勇': 'yǒng', '峰': 'fēng', '宇': 'yǔ',
            '浩': 'hào', '博': 'bó', '斌': 'bīn', '昊': 'hào', '然': 'rán', '晨': 'chén',
            '健': 'jiàn', '俊': 'jùn', '凯': 'kǎi', '安': 'ān', '平': 'píng', '东': 'dōng',
            '霖': 'lín', '帆': 'fān', '毅': 'yì', '旭': 'xù', '鸣': 'míng', '泽': 'zé',
            '荣': 'róng', '辉': 'huī', '松': 'sōng', '柏': 'bǎi', '山': 'shān', '海': 'hǎi',
            '云': 'yún', '天': 'tiān', '风': 'fēng', '龙': 'lóng', '虎': 'hǔ', '豹': 'bào',
            '麒': 'qí', '麟': 'lín', '翰': 'hàn', '宇': 'yǔ', '轩': 'xuān', '睿': 'ruì',
            '哲': 'zhé', '彦': 'yàn', '宸': 'chén', '嘉': 'jiā', '誉': 'yù', '承': 'chéng',
            '允': 'yǔn', '启': 'qǐ', '弘': 'hóng', '晟': 'shèng', '晧': 'hào', '昊': 'hào',
            '曦': 'xī', '曜': 'yào', '煜': 'yù', '烨': 'yè', '辉': 'huī', '明': 'míng',
            '朗': 'lǎng', '逸': 'yì', '凡': 'fán', '泽': 'zé', '润': 'rùn', '泽': 'zé',
            '涵': 'hán', '沛': 'pèi', '淇': 'qí', '淞': 'sōng', '泽': 'zé', '浩': 'hào',
            '波': 'bō', '涛': 'tāo', '渊': 'yuān', '海': 'hǎi', '川': 'chuān', '江': 'jiāng',
            '河': 'hé', '湖': 'hú', '泉': 'quán', '溪': 'xī', '泉': 'quán', '泉': 'quán',

            // 女性常用字
            '美': 'měi', '丽': 'lì', '雅': 'yǎ', '静': 'jìng', '慧': 'huì', '敏': 'mǐn',
            '婷': 'tíng', '芳': 'fāng', '秀': 'xiù', '娟': 'juān', '慧': 'huì', '巧': 'qiǎo',
            '玉': 'yù', '珍': 'zhēn', '琳': 'lín', '琼': 'qióng', '瑶': 'yáo', '瑛': 'yīng',
            '璐': 'lù', '薇': 'wēi', '蕾': 'lěi', '菲': 'fēi', '萍': 'píng', '兰': 'lán',
            '菊': 'jú', '梅': 'méi', '荷': 'hé', '莲': 'lián', '桂': 'guì', '莉': 'lì',
            '茉': 'mò', '莉': 'lì', '芷': 'zhǐ', '芮': 'ruì', '苒': 'rǎn', '苒': 'rǎn',
            '苁': 'cōng', '苓': 'líng', '苔': 'tái', '茜': 'qiàn', '茗': 'míng', '荟': 'huì',
            '荷': 'hé', '莎': 'shā', '莹': 'yíng', '菁': 'jīng', '菲': 'fēi', '芸': 'yún',
            '芯': 'xīn', '若': 'ruò', '苗': 'miáo', '英': 'yīng', '苑': 'yuàn', '芳': 'fāng',
            '芬': 'fēn', '莉': 'lì', '莉': 'lì', '莉': 'lì', '莉': 'lì', '莉': 'lì',
            '诗': 'shī', '琴': 'qín', '瑟': 'sè', '筝': 'zhēng', '韵': 'yùn', '律': 'lǜ',
            '音': 'yīn', '乐': 'yuè', '歌': 'gē', '舞': 'wǔ', '姿': 'zī', '容': 'róng',
            '颜': 'yán', '色': 'sè', '貌': 'mào', '美': 'měi', '丽': 'lì', '艳': 'yàn',
            '婉': 'wǎn', '娴': 'xián', '淑': 'shū', '贤': 'xián', '惠': 'huì', '柔': 'róu',
            '顺': 'shùn', '和': 'hé', '安': 'ān', '宁': 'níng', '静': 'jìng', '静': 'jìng',
            '雅': 'yǎ', '素': 'sù', '朴': 'pǔ', '清': 'qīng', '纯': 'chún', '洁': 'jié',
            '思': 'sī', '念': 'niàn', '忆': 'yì', '怀': 'huái', '惜': 'xī', '珍': 'zhēn',
            '爱': 'ài', '情': 'qíng', '心': 'xīn', '怡': 'yí', '悦': 'yuè', '欣': 'xīn',
            '乐': 'lè', '欢': 'huān', '喜': 'xǐ', '庆': 'qìng', '福': 'fú', '康': 'kāng',
            '健': 'jiàn', '泰': 'tài', '安': 'ān', '平': 'píng', '顺': 'shùn', '祥': 'xiáng',
            '瑞': 'ruì', '吉': 'jí', '祥': 'xiáng', '如': 'rú', '意': 'yì', '佳': 'jiā',

            // 文雅字
            '文': 'wén', '雅': 'yǎ', '诗': 'shī', '书': 'shū', '墨': 'mò', '笔': 'bǐ',
            '纸': 'zhǐ', '砚': 'yàn', '典': 'diǎn', '籍': 'jí', '章': 'zhāng', '句': 'jù',
            '韵': 'yùn', '律': 'lǜ', '经': 'jīng', '史': 'shǐ', '子': 'zǐ', '集': 'jí',
            '辞': 'cí', '赋': 'fù', '骚': 'sāo', '风': 'fēng', '雅': 'yǎ', '颂': 'sòng',

            // 寓意字
            '德': 'dé', '仁': 'rén', '义': 'yì', '礼': 'lǐ', '信': 'xìn', '忠': 'zhōng',
            '孝': 'xiào', '廉': 'lián', '正': 'zhèng', '善': 'shàn', '诚': 'chéng', '厚': 'hòu',
            '宽': 'kuān', '容': 'róng', '和': 'hé', '谦': 'qiān', '恭': 'gōng', '敬': 'jìng',
            '慈': 'cí', '爱': 'ài', '智': 'zhì', '勇': 'yǒng', '刚': 'gāng', '毅': 'yì',
            '坚': 'jiān', '韧': 'rèn', '力': 'lì', '威': 'wēi', '雄': 'xióng', '豪': 'háo',
            '霸': 'bà', '魄': 'pò', '气': 'qì', '势': 'shì', '威': 'wēi', '武': 'wǔ',

            // 成功字
            '成': 'chéng', '功': 'gōng', '业': 'yè', '就': 'jiù', '达': 'dá', '进': 'jìn',
            '升': 'shēng', '登': 'dēng', '高': 'gāo', '峰': 'fēng', '胜': 'shèng', '利': 'lì',
            '赢': 'yíng', '得': 'dé', '获': 'huò', '取': 'qǔ', '拿': 'ná', '捕': 'bǔ',
            '夺': 'duó', '争': 'zhēng', '战': 'zhàn', '胜': 'shèng', '凯': 'kǎi', '捷': 'jié',

            // 自然字
            '山': 'shān', '川': 'chuān', '河': 'hé', '海': 'hǎi', '风': 'fēng', '云': 'yún',
            '雨': 'yǔ', '雪': 'xuě', '花': 'huā', '草': 'cǎo', '树': 'shù', '木': 'mù',
            '石': 'shí', '玉': 'yù', '日': 'rì', '月': 'yuè', '星': 'xīng', '辰': 'chén',
            '天': 'tiān', '地': 'dì', '春': 'chūn', '夏': 'xià', '秋': 'qiū', '冬': 'dōng',
            '青': 'qīng', '绿': 'lǜ', '红': 'hóng', '黄': 'huáng', '白': 'bái', '紫': 'zǐ',
            '暖': 'nuǎn', '凉': 'liáng', '热': 'rè', '寒': 'hán', '温': 'wēn', '霜': 'shuāng',
            '露': 'lù', '雾': 'wù', '霞': 'xiá', '虹': 'hóng', '霞': 'xiá', '霞': 'xiá',

            // 常见字补充
            '一': 'yī', '二': 'èr', '三': 'sān', '四': 'sì', '五': 'wǔ', '六': 'liù',
            '七': 'qī', '八': 'bā', '九': 'jiǔ', '十': 'shí', '百': 'bǎi', '千': 'qiān',
            '万': 'wàn', '亿': 'yì', '零': 'líng', '元': 'yuán', '角': 'jiǎo', '分': 'fēn',
            '厘': 'lí', '毫': 'háo', '丝': 'sī', '忽': 'hū', '微': 'wēi', '纳': 'nà',
            '个': 'gè', '位': 'wèi', '名': 'míng', '字': 'zì', '号': 'hào', '年': 'nián',
            '月': 'yuè', '日': 'rì', '时': 'shí', '分': 'fēn', '秒': 'miǎo', '点': 'diǎn'
        };

        // 如果AI生成了拼音信息，优先使用
        if (this.currentNames && this.currentNames.length > 0) {
            const currentName = this.currentNames.find(n => n.fullName === name);
            if (currentName && currentName.pinyin) {
                return currentName.pinyin;
            }
        }

        // 否则使用拼音字典
        return name.split('').map(char => pinyinMap[char] || char).join(' ');
    }

    // 显示加载状态
    showLoading(show, customMessage = null) {
        const loadingOverlay = document.getElementById('loadingOverlay');
        const loadingText = loadingOverlay?.querySelector('p');

        if (show) {
            loadingOverlay.classList.add('show');

            if (loadingText) {
                if (customMessage) {
                    loadingText.innerHTML = customMessage;
                } else {
                    loadingText.innerHTML = '正在为君精心甄选雅名...<br><span class="loading-poetry">「 好名如诗，字字珠玑 」</span>';
                }
            }
        } else {
            loadingOverlay.classList.remove('show');
        }
    }

    // 工具函数：打乱数组
    shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }

    // 计算名字中每个字的笔画数
    calculateStrokes(name) {
        const chars = name.split('');
        return chars.map(char => this.getCharacterStrokes(char));
    }

    // 计算名字的总笔画数
    calculateTotalStrokes(name) {
        const strokes = this.calculateStrokes(name);
        return strokes.reduce((sum, s) => sum + s, 0);
    }
}

// 全局函数
function showNameDetails(fullName) {
    const nameInfo = window.namingTool.currentNames.find(n => n.fullName === fullName);
    if (!nameInfo) return;

    const modal = document.getElementById('nameModal');
    const modalName = document.getElementById('modalName');
    const modalBody = document.getElementById('modalBody');

    modalName.textContent = fullName;
    
    modalBody.innerHTML = `
        <div class="name-details">
            <h4>评分详情</h4>
            <div class="score-breakdown">
                <div class="score-item">
                    <span>笔画数理：</span>
                    <span>${nameInfo.strokeScore}分</span>
                </div>
                <div class="score-item">
                    <span>五行匹配：</span>
                    <span>${nameInfo.elementScore}分</span>
                </div>
                <div class="score-item">
                    <span>读音韵律：</span>
                    <span>${nameInfo.pronunciationScore}分</span>
                </div>
                <div class="score-item">
                    <span>寓意内涵：</span>
                    <span>${nameInfo.meaningScore}分</span>
                </div>
                <div class="score-item total">
                    <span>综合评分：</span>
                    <span>${nameInfo.totalScore}分</span>
                </div>
            </div>

            <h4>笔画分析</h4>
            <div class="stroke-analysis">
                <p>总笔画：${nameInfo.totalStrokes}画</p>
                <p>各字笔画：${nameInfo.strokes.join(' + ')} = ${nameInfo.totalStrokes}</p>
            </div>

            <h4>寓意解析</h4>
            <div class="meaning-analysis">
                ${Array.isArray(nameInfo.analysis)
                    ? nameInfo.analysis.map(item => `<p>• ${item}</p>`).join('')
                    : `<p>• ${nameInfo.meaning || '美好的寓意'}</p>`
                }
            </div>
        </div>
    `;

    modal.classList.add('show');
}

function closeModal() {
    const modal = document.getElementById('nameModal');
    modal.classList.remove('show');
}

function copyName() {
    const modalName = document.getElementById('modalName');
    const name = modalName.textContent;
    
    if (navigator.clipboard) {
        navigator.clipboard.writeText(name).then(() => {
            alert(`已复制"${name}"到剪贴板`);
        });
    } else {
        // 降级方案
        const textArea = document.createElement('textarea');
        textArea.value = name;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        alert(`已复制"${name}"到剪贴板`);
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    window.namingTool = new ChineseNamingTool();

    // 初始化性别选择事件
    initGenderStyleSelector();

    // 添加诗意交互效果
    initPoetryEffects();

    // 添加滚动显示动画
    initScrollReveal();

    // 添加古典装饰样式
    addClassicStyles();
});

// 初始化性别选择与风格联动
function initGenderStyleSelector() {
    const genderRadios = document.querySelectorAll('input[name="gender"]');
    const heroicOption = document.getElementById('heroicOption');
    const gentleOption = document.getElementById('gentleOption');

    function updateStyleOptions() {
        const selectedGender = document.querySelector('input[name="gender"]:checked');

        if (!selectedGender) return;

        const gender = selectedGender.value;

        // 隐藏所有性别专属选项
        heroicOption.style.display = 'none';
        gentleOption.style.display = 'none';

        // 根据性别显示对应的专属风格
        if (gender === 'male') {
            heroicOption.style.display = 'block';
            // 如果选择了女性专属风格，自动清除
            const gentleCheckbox = gentleOption.querySelector('input');
            if (gentleCheckbox.checked) {
                gentleCheckbox.checked = false;
            }
        } else if (gender === 'female') {
            gentleOption.style.display = 'block';
            // 如果选择了男性专属风格，自动清除
            const heroicCheckbox = heroicOption.querySelector('input');
            if (heroicCheckbox.checked) {
                heroicCheckbox.checked = false;
            }
        }
    }

    // 监听性别选择变化
    genderRadios.forEach(radio => {
        radio.addEventListener('change', updateStyleOptions);
    });

    // 初始化时也调用一次（如果有默认选择）
    updateStyleOptions();
}

// 初始化诗意效果
function initPoetryEffects() {
    // 为所有输入框添加诗意焦点效果
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('poetic-hover');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('poetic-hover');
        });
    });
    
    // 为按钮添加古典边框效果
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.classList.add('classic-border');
    });
    
    // 为标题添加毛笔字效果
    const titles = document.querySelectorAll('h1, h2, h3');
    titles.forEach(title => {
        title.classList.add('brush-text');
    });
}

// 初始化滚动显示动画
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);
    
    // 观察所有需要动画的元素
    const animatedElements = document.querySelectorAll('.input-section, .results-section, .features-section');
    animatedElements.forEach(el => {
        el.classList.add('scroll-reveal');
        observer.observe(el);
    });
}

// 添加古典装饰样式
function addClassicStyles() {
    // 为卡片添加水墨画背景
    const cards = document.querySelectorAll('.name-card, .feature-card');
    cards.forEach(card => {
        card.classList.add('ink-wash');
    });
    
    // 为重要文本添加古典装饰
    const importantTexts = document.querySelectorAll('.tagline, .poetry-text');
    importantTexts.forEach(text => {
        text.classList.add('ancient-decoration');
    });
    
    // 添加更多诗意的加载文案
    const loadingContent = document.querySelector('.loading-content p');
    if (loadingContent) {
        const poeticTexts = [
            '正在为君精心甄选雅名...',
            '翻阅典籍，寻觅佳字...',
            '参悟五行，推演八字...',
            '斟酌字句，雕琢美名...'
        ];
        
        let textIndex = 0;
        setInterval(() => {
            if (document.querySelector('.loading-overlay.show')) {
                loadingContent.textContent = poeticTexts[textIndex];
                textIndex = (textIndex + 1) % poeticTexts.length;
            }
        }, 2000);
    }
}

// 增强的名字卡片创建函数
ChineseNamingTool.prototype.createNameCard = function(nameInfo) {
    // 判断是否为AI生成的名字
    const isAIGenerated = nameInfo.aiGenerated || nameInfo.name && !nameInfo.fullName;

    let name, pinyin, score, meaning;

    if (isAIGenerated) {
        // AI生成的名字格式：{name, pinyin, meaning, score}
        name = nameInfo.name;
        pinyin = nameInfo.pinyin || this.generatePinyin(name);
        score = nameInfo.score || 85; // AI名字的默认评分
        meaning = nameInfo.meaning || 'AI生成的美好名字';
    } else {
        // 传统算法生成的名字格式：{fullName, analysis, totalScore, ...}
        name = nameInfo.fullName;
        pinyin = this.generatePinyin(nameInfo.fullName);
        score = nameInfo.totalScore;
        meaning = nameInfo.analysis && nameInfo.analysis.length > 0
            ? nameInfo.analysis[0]
            : '寓意优美的名字';
    }

    // 风格验证信息
    let styleInfo = '';
    if (nameInfo.styleValidation) {
        const validation = nameInfo.styleValidation;
        const statusColor = validation.valid ? '#28a745' : '#dc3545';
        const statusText = validation.valid ? '✅ 风格匹配' : '❌ 风格不匹配';
        styleInfo = `
            <div class="style-validation" style="border-left: 3px solid ${statusColor}; padding: 5px 10px; margin: 5px 0; background: ${validation.valid ? '#f8fff8' : '#fff8f8'};">
                <div style="font-size: 12px; color: ${statusColor}; font-weight: bold;">${statusText}</div>
                <div style="font-size: 11px; color: #666;">${nameInfo.style || ''}风格</div>
                ${validation.score ? `<div style="font-size: 11px; color: #888;">风格匹配度: ${validation.score}/50</div>` : ''}
            </div>
        `;
    } else if (isAIGenerated) {
        styleInfo = `
            <div class="style-validation" style="border-left: 3px solid #17a2b8; padding: 5px 10px; margin: 5px 0; background: #f0ffff;">
                <div style="font-size: 12px; color: #17a2b8; font-weight: bold;">🤖 AI生成</div>
                ${nameInfo.style ? `<div style="font-size: 11px; color: #666;">${nameInfo.style}风格</div>` : ''}
            </div>
        `;
    }

    return `
        <div class="name-card scroll-reveal ${isAIGenerated ? 'ai-generated' : ''}" onclick="showNameDetails('${name}')">
            <div class="name-header">
                <div class="name-text">${name}</div>
                <div class="name-pinyin">${pinyin}</div>
            </div>

            <div class="name-content">
                <div class="name-meaning">
                    <div class="meaning-title">寓意</div>
                    <div class="meaning-text">${meaning}</div>
                </div>

                <div class="name-score">
                    <div class="score-circle">${score}</div>
                    <div class="score-label">综合评分</div>
                </div>
            </div>

            ${styleInfo}
        </div>
    `;
};

    // 生成含义项目（兼容AI和传统算法，支持新的音韵美学分析）
    ChineseNamingTool.prototype.generateMeaningItems = function(nameInfo) {
        let meaningItems = [];

        if (nameInfo.analysis) {
            if (Array.isArray(nameInfo.analysis)) {
                // 传统算法：analysis是数组
                meaningItems = nameInfo.analysis.slice(0, 3);
            } else if (typeof nameInfo.analysis === 'object') {
                // AI生成：analysis是对象
                const analysis = nameInfo.analysis;

                // 优先显示详细的评分信息（新音韵美学格式）
                if (analysis.sound && analysis.shape && analysis.common) {
                    meaningItems.push(`🎵 ${analysis.sound}`);
                    meaningItems.push(`🖋️ ${analysis.shape}`);
                    meaningItems.push(`📚 ${analysis.common}`);

                    // 如果有现代感评分，也显示
                    if (analysis.modern && analysis.modern !== '现代感评分：0/10') {
                        meaningItems.push(`✨ ${analysis.modern}`);
                    }

                    // 如果有性别特征评分，也显示
                    if (analysis.gender && analysis.gender !== '性别特征评分：0/10') {
                        meaningItems.push(`⚧️ ${analysis.gender}`);
                    }

                    // 如果有音韵分析，也显示
                    if (analysis.phonetic && analysis.phonetic.includes('音韵：')) {
                        meaningItems.push(analysis.phonetic);
                    }

                    // 如果有字形分析，也显示
                    if (analysis.structure && analysis.structure.includes('字形：')) {
                        meaningItems.push(analysis.structure);
                    }
                } else {
                    // 从analysis对象中提取关键信息（旧格式兼容）
                    if (analysis.culture) {
                        meaningItems.push(analysis.culture);
                    }
                    if (analysis.bazi) {
                        meaningItems.push(analysis.bazi);
                    }
                    if (analysis.stroke) {
                        meaningItems.push(analysis.stroke);
                    }
                    if (analysis.pronunciation) {
                        meaningItems.push(analysis.pronunciation);
                    }
                }

                // 如果没有这些字段，尝试从meaning字段获取
                if (meaningItems.length === 0 && nameInfo.meaning) {
                    meaningItems.push(nameInfo.meaning);
                }
            }
        } else if (nameInfo.meaning) {
            // 如果没有analysis但有meaning
            meaningItems.push(nameInfo.meaning);
        }

        // 如果还是没有内容，添加默认信息
        if (meaningItems.length === 0) {
            meaningItems.push('寓意美好，文化内涵丰富');
        }

        // 限制最多6个项目（支持音韵和字形分析）
        meaningItems = meaningItems.slice(0, 6);

        // 生成HTML
        return meaningItems.map(item =>
            `<div class="meaning-item">
                <i class="fas fa-star"></i>
                ${item}
            </div>`
        ).join('');
    };

// 增强的显示加载状态函数
ChineseNamingTool.prototype.showLoading = function(show) {
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (show) {
        loadingOverlay.classList.add('show');
        // 添加诗意加载文案
        const loadingText = loadingOverlay.querySelector('p');
        if (loadingText) {
            loadingText.innerHTML = '正在为君精心甄选雅名...<br><span class="loading-poetry">「 好名如诗，字字珠玑 」</span>';
        }
    } else {
        loadingOverlay.classList.remove('show');
    }
};

// 增强的显示结果函数
ChineseNamingTool.prototype.displayResults = function(formData) {
    const resultsSection = document.getElementById('resultsSection');

    if (!resultsSection) {
        console.error('找不到resultsSection元素');
        return;
    }

    // 创建结果HTML结构 - 中式古典风格
    let resultsHTML = `
        <div class="results-container">
            <!-- 页面顶部操作栏 -->
            <div class="results-header">
                <div class="results-title">
                    <h2 class="chinese-title">
                        <span class="title-seal">雅</span>
                        名雅韵
                        <span class="title-seal">轩</span>
                    </h2>
                    <p class="subtitle">为您精心甄选的雅名之选</p>
                </div>
                <div class="results-actions">
                    <button class="refresh-btn" onclick="window.namingTool.refreshResults()">
                        <i class="fas fa-sync-alt"></i>
                        重新生成
                    </button>
                    <button class="share-btn" onclick="window.namingTool.shareResults()">
                        <i class="fas fa-share-alt"></i>
                        分享结果
                    </button>
                </div>
            </div>

            <!-- 基本信息展示 -->
            <div class="basic-info-section">
                <h3 class="section-title">
                    <span class="title-icon">📜</span>
                    资料详录
                </h3>
                <div class="info-grid">
                    <div class="info-item">
                        <span class="info-label">贵姓：</span>
                        <span class="info-value">${formData.surname}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">性别：</span>
                        <span class="info-value">${formData.gender === 'male' ? '男丁' : '女丁'}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">生辰：</span>
                        <span class="info-value">${formData.birthDate}</span>
                    </div>
                    ${formData.birthTime ? `
                    <div class="info-item">
                        <span class="info-label">时辰：</span>
                        <span class="info-value">${this.getTimeName(formData.birthTime)}</span>
                    </div>
                    ` : ''}
                    <div class="info-item">
                        <span class="info-label">雅韵：</span>
                        <span class="info-value">${this.getPreferencesText(formData.preferences)}</span>
                    </div>
                </div>
            </div>

            <!-- 生辰八字析解 -->
            <div class="bazi-section">
                <h3 class="section-title">
                    <span class="title-icon">🔮</span>
                    八字命理
                </h3>
                <div class="bazi-grid" id="baziGrid">
                    <div class="bazi-item scroll-reveal">
                        <div class="bazi-label">年柱</div>
                        <div class="bazi-value brush-text">${this.currentBaziInfo.year}</div>
                    </div>
                    <div class="bazi-item scroll-reveal">
                        <div class="bazi-label">月柱</div>
                        <div class="bazi-value brush-text">${this.currentBaziInfo.month}</div>
                    </div>
                    <div class="bazi-item scroll-reveal">
                        <div class="bazi-label">日柱</div>
                        <div class="bazi-value brush-text">${this.currentBaziInfo.day}</div>
                    </div>
                    <div class="bazi-item scroll-reveal">
                        <div class="bazi-label">时柱</div>
                        <div class="bazi-value brush-text">${this.currentBaziInfo.hour}</div>
                    </div>
                </div>

                ${this.currentElementAnalysis ? `
                <div class="element-analysis">
                    <h4>五行分析</h4>
                    <div class="element-info">
                        <p><strong>五行特点：</strong>${this.currentElementAnalysis.description}</p>
                        <div class="element-tags">
                            ${this.currentElementAnalysis.elements.map(element =>
                                `<span class="element-tag ${element}">${element}</span>`
                            ).join('')}
                        </div>
                        <p><strong>取名建议：</strong>${this.currentElementAnalysis.suggestions}</p>
                    </div>
                </div>
                ` : ''}
            </div>

            <!-- 雅名佳选 -->
            <div class="names-section">
                <h3 class="section-title">
                    <span class="title-icon">✨</span>
                    雅名佳选
                </h3>
                <div class="names-grid" id="namesGrid">
                    ${this.currentNames.map(name => {
                        console.log('🔨 HTML模板中创建卡片 - name:', name);
                        return this.createNameCard(name);
                    }).join('')}
                </div>
            </div>
        </div>
    `;

    // 设置结果内容
    resultsSection.innerHTML = resultsHTML;
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });

    // 重新初始化动画效果和样式
    setTimeout(() => {
        // 重新应用样式类
        const newCards = document.querySelectorAll('.name-card');
        newCards.forEach(card => {
            if (!card.classList.contains('ink-wash')) {
                card.classList.add('ink-wash');
            }
            if (!card.classList.contains('classic-border')) {
                card.classList.add('classic-border');
            }
        });

        const newBaziItems = document.querySelectorAll('.bazi-item');
        newBaziItems.forEach(item => {
            item.classList.add('revealed');
        });

        // 触发动画
        newCards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('revealed');
            }, index * 100);
        });

        initScrollReveal();
    }, 100);
};

// 获取时辰名称
ChineseNamingTool.prototype.getTimeName = function(timeCode) {
    const timeNames = {
        'zi': '子时 · 夜半 (23:00-01:00)',
        'chou': '丑时 · 鸡鸣 (01:00-03:00)',
        'yin': '寅时 · 平旦 (03:00-05:00)',
        'mao': '卯时 · 日出 (05:00-07:00)',
        'chen': '辰时 · 食时 (07:00-09:00)',
        'si': '巳时 · 隅中 (09:00-11:00)',
        'wu': '午时 · 日中 (11:00-13:00)',
        'wei': '未时 · 日昳 (13:00-15:00)',
        'shen': '申时 · 晡时 (15:00-17:00)',
        'you': '酉时 · 日入 (17:00-19:00)',
        'xu': '戌时 · 黄昏 (19:00-21:00)',
        'hai': '亥时 · 人定 (21:00-23:00)'
    };
    return timeNames[timeCode] || timeCode;
};

// 获取偏好文本
ChineseNamingTool.prototype.getPreferencesText = function(preferences) {
    const preferenceNames = {
        'minimalist': '⚪ 简约清爽',
        'traditional': '🏛️ 传统经典',
        'scholarly': '🎓 书香气质',
        'unique': '🎯 独特个性',
        'literary': '📖 诗词文雅',
        'meaningful': '💫 寓意深远',
        'elegant': '👑 皇室贵气',
        'artistic': '🎨 艺术灵气',
        'heroic': '⚔️ 阳刚英气',
        'gentle': '🌸 温婉柔美'
    };

    if (!preferences || preferences.length === 0) {
        return '未指定';
    }

    return preferences.map(pref => preferenceNames[pref] || pref).join('、');
};

// 获取偏好风格文本
ChineseNamingTool.prototype.getPreferenceStyleText = function(preferences) {
    if (!preferences || preferences.length === 0) {
        return '寓意深远';
    }

    const styleNames = {
        'minimalist': '简约清爽',
        'traditional': '传统经典',
        'scholarly': '书香气质',
        'unique': '独特个性',
        'literary': '诗词文雅',
        'meaningful': '寓意深远',
        'elegant': '皇室贵气',
        'artistic': '艺术灵气',
        'heroic': '阳刚英气',
        'gentle': '温婉柔美'
    };

    // 返回第一个偏好的风格
    const firstPref = preferences[0];
    return styleNames[firstPref] || '寓意深远';
};

// 刷新结果功能
ChineseNamingTool.prototype.refreshResults = function() {
    if (!this.currentFormData) {
        this.showMessage('没有可刷新的数据，请重新填写表单', 'warning');
        return;
    }

    this.showMessage('正在为您重新生成雅名...', 'info');

    // 重新生成
    this.generateNames();
};

// 分享结果功能
ChineseNamingTool.prototype.shareResults = function() {
    if (!this.currentNames || this.currentNames.length === 0) {
        this.showMessage('没有可分享的结果', 'warning');
        return;
    }

    // 构建分享内容
    const formData = this.currentFormData;
    const shareText = `雅名轩推荐

贵姓：${formData.surname}
性别：${formData.gender === 'male' ? '男' : '女'}
雅韵：${this.getPreferencesText(formData.preferences)}
雅名佳选：${this.currentNames.slice(0, 3).map(n => n.fullName).join('、')}

「赐子千金，不如教子一艺；教子一艺，不如赐子好名」`;

    // 复制到剪贴板
    if (navigator.clipboard) {
        navigator.clipboard.writeText(shareText).then(() => {
            this.showMessage('雅名已复制到剪贴板，可以分享给朋友了', 'success');
        }).catch(() => {
            this.showMessage('复制失败，请手动复制', 'error');
        });
    } else {
        this.showMessage('您的浏览器不支持自动复制', 'warning');
    }
};

// 显示消息功能
ChineseNamingTool.prototype.showMessage = function(message, type = 'info') {
    // 创建消息元素
    const messageDiv = document.createElement('div');
    messageDiv.className = `message-toast message-${type}`;
    messageDiv.textContent = message;

    // 样式
    Object.assign(messageDiv.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '8px',
        backgroundColor: type === 'success' ? '#d4edda' : type === 'error' ? '#f8d7da' : '#d1ecf1',
        color: type === 'success' ? '#155724' : type === 'error' ? '#721c24' : '#0c5460',
        fontSize: '14px',
        fontWeight: 'bold',
        zIndex: '10000',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        opacity: '0',
        transform: 'translateX(100%)'
    });

    document.body.appendChild(messageDiv);

    // 显示动画
    setTimeout(() => {
        messageDiv.style.transition = 'all 0.3s ease';
        messageDiv.style.opacity = '1';
        messageDiv.style.transform = 'translateX(0)';
    }, 100);

    // 自动隐藏
    setTimeout(() => {
        messageDiv.style.opacity = '0';
        messageDiv.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(messageDiv);
        }, 300);
    }, 3000);
};

// 保存当前表单数据
ChineseNamingTool.prototype.saveCurrentFormData = function(formData) {
    this.currentFormData = formData;
};

// 打开AI诊断工具
function openDiagnosticTool() {
    window.open('debug-ai-service.html', '_blank', 'width=1200,height=800,scrollbars=yes,resizable=yes');
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('初始化中文取名工具...');
    window.namingTool = new ChineseNamingTool();
    console.log('中文取名工具初始化完成');
});