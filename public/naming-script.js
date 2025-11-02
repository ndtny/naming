// 雅韵 - 专业中文取名工具

class ChineseNamingTool {
    constructor() {
        this.initializeData();
        this.bindEvents();
        this.currentNames = [];
        this.currentBaziInfo = null;
        console.log('雅韵取名工具初始化完成');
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

        // 按五行分类的字符库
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

        // 寓意美好的字（通用）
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
    }

    // 计算生辰八字
    calculateBaZi(birthDate, birthTime = null) {
        const date = new Date(birthDate);
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        const day = date.getDate();

        // 计算年柱
        const yearOffset = (year - 1864) % 60;
        const yearStem = this.heavenlyStems[yearOffset % 10];
        const yearBranch = this.earthlyBranches[yearOffset % 12];

        // 计算月柱
        const monthOffset = (year - 1864) * 12 + month - 1;
        const monthStem = this.heavenlyStems[(monthOffset % 60) % 10];
        const monthBranch = this.earthlyBranches[(month + 1) % 12];

        // 计算日柱
        const dayOffset = Math.floor((date - new Date(1864, 0, 1)) / (1000 * 60 * 60 * 24));
        const dayStem = this.heavenlyStems[dayOffset % 10];
        const dayBranch = this.earthlyBranches[dayOffset % 12];

        // 计算时柱
        let hourStem = '甲', hourBranch = '子';
        if (birthTime && this.hourToBranch[birthTime] !== undefined) {
            const hourIndex = this.hourToBranch[birthTime];
            hourBranch = this.earthlyBranches[hourIndex];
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
        const commonStrokes = {
            '一': 1, '乙': 1, '丁': 2, '七': 2, '九': 2, '了': 2, '二': 2, '人': 2,
            '三': 3, '上': 3, '下': 3, '个': 3, '久': 3, '么': 3, '也': 3, '于': 3,
            '不': 4, '与': 4, '丑': 4, '专': 4, '且': 4, '丙': 4, '世': 4, '丘': 4,
            '文': 4, '武': 8, '明': 8, '亮': 9, '华': 14, '国': 11, '建': 9, '伟': 11,
            '德': 15, '志': 7, '忠': 8, '孝': 7, '仁': 4, '义': 13, '礼': 18, '智': 12,
            '信': 9, '和': 8, '平': 5, '安': 6, '康': 11, '健': 11, '强': 12, '勇': 9,
            '美': 9, '丽': 19, '雅': 12, '静': 16, '秀': 7, '慧': 15, '聪': 17, '颖': 16
        };

        if (commonStrokes[char]) {
            return commonStrokes[char];
        }

        // 如果找不到，返回估算值
        const code = char.charCodeAt(0);
        if (code >= 0x4e00 && code <= 0x9fff) {
            if (code <= 0x5000) return Math.floor(Math.random() * 5) + 3;
            if (code <= 0x6000) return Math.floor(Math.random() * 8) + 5;
            if (code <= 0x7000) return Math.floor(Math.random() * 10) + 8;
            return Math.floor(Math.random() * 15) + 10;
        }
        return 10;
    }

    // 生成名字
    async generateNames() {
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

            // 确保名字数量符合要求（2-12个）
            this.currentNames = this.ensureNameCount(this.currentNames);

            console.log('最终生成名字:', this.currentNames.length, '个');

            // 显示结果
            this.displayResults(formData);
            this.showLoading(false);

        } catch (error) {
            console.error('生成名字时出错:', error);
            alert('生成名字时出现错误，请重试');
            this.showLoading(false);
        }
    }

    // 获取表单数据
    getFormData() {
        const surname = document.getElementById('surname').value.trim();
        const genderInputs = document.querySelectorAll('input[name="gender"]');
        const birthDate = document.getElementById('birthDate').value;
        const birthTime = document.getElementById('birthTime').value;
        const preferredChars = document.getElementById('preferredChars').value.trim();
        const avoidChars = document.getElementById('avoidChars').value.trim();
        const preferences = Array.from(document.querySelectorAll('input[name="preferences"]:checked')).map(cb => cb.value);

        let gender = null;
        genderInputs.forEach(input => {
            if (input.checked) gender = input.value;
        });

        if (!surname) {
            alert('请输入姓氏');
            return null;
        }

        if (!gender) {
            alert('请选择性别');
            return null;
        }

        if (!birthDate) {
            alert('请选择出生日期');
            return null;
        }

        // 处理用户自定义字符
        const parseChars = (charString) => {
            return charString ? charString.split(/[\s,，、]+/).filter(char => char.trim()) : [];
        };

        return {
            surname,
            gender,
            birthDate,
            birthTime,
            preferredChars: parseChars(preferredChars),
            avoidChars: parseChars(avoidChars),
            preferences
        };
    }

    // 生成候选字符
    generateCandidateCharacters(formData, elementAnalysis) {
        let candidates = [];

        console.log('开始生成候选字符...');
        console.log('五行分析:', elementAnalysis);

        // 优先添加用户心仪的字符
        if (formData.preferredChars.length > 0) {
            candidates.push(...formData.preferredChars);
            console.log('添加用户心仪字符:', formData.preferredChars);
        }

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

        // 根据偏好添加字符（支持新增的6种风格）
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

        // 新增6种风格的处理
        if (formData.preferences.includes('natural')) {
            const naturalChars = ['山', '水', '风', '云', '林', '泉', '溪', '松', '竹', '梅', '兰', '荷', '菊', '枫', '晨', '露', '雪', '月', '星', '辰'];
            candidates.push(...naturalChars);
            console.log('添加自然清新字符');
        }

        if (formData.preferences.includes('scholarly')) {
            const scholarlyChars = ['文', '墨', '书', '琴', '棋', '画', '诗', '词', '赋', '经', '史', '子', '集', '儒', '雅', '博', '学', '识', '礼', '乐'];
            candidates.push(...scholarlyChars);
            console.log('添加书香门第字符');
        }

        if (formData.preferences.includes('elegant')) {
            const elegantChars = formData.gender === 'male' ?
                ['轩', '宸', '瑞', '祥', '麒', '麟', '龙', '凤', '皇', '帝', '君', '侯', '爵', '王', '公', '侯', '卿', '相', '策', '略'] :
                ['凤', '凰', '凰', '霞', '琳', '琅', '瑶', '琼', '瑰', '翠', '翡', '黛', '婉', '娜', '娇', '媚', '妍', '姿', '容', '华'];
            candidates.push(...elegantChars);
            console.log('添加皇室贵气字符');
        }

        if (formData.preferences.includes('artistic')) {
            const artisticChars = ['艺', '术', '音', '律', '曲', '歌', '舞', '弦', '琴', '瑟', '韵', '律', '彩', '绘', '雕', '塑', '创', '意', '灵', '气'];
            candidates.push(...artisticChars);
            console.log('添加艺术灵气字符');
        }

        if (formData.preferences.includes('minimalist')) {
            const minimalistChars = ['一', '然', '简', '素', '朴', '清', '纯', '静', '安', '宁', '淡', '泊', '明', '志', '致', '远', '虚', '怀', '若', '谷'];
            candidates.push(...minimalistChars);
            console.log('添加简约清雅字符');
        }

        if (formData.preferences.includes('international')) {
            const internationalChars = ['安', '妮', '莉', '莎', '玛', '丽', '丝', '菲', '娜', '卡', '琳', '黛', '洛', '拉', '蒂', '娜', '维', '娜', '贝', '尔'];
            candidates.push(...internationalChars);
            console.log('添加国际风尚字符');
        }

        // 如果没有偏好，添加通用好字
        if (formData.preferences.length === 0 && formData.preferredChars.length === 0) {
            console.log('无特定偏好，添加通用好字');
            Object.values(this.meaningfulChars).forEach(chars => {
                candidates.push(...chars.slice(0, 2));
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

    // 生成名字组合
    generateNameCombinations(formData, candidates, elementAnalysis) {
        const names = [];
        const maxNames = 12;
        const surnameStrokes = this.surnameStrokes[formData.surname] || this.getCharacterStrokes(formData.surname);

        console.log('开始生成名字组合，候选字符数量:', candidates.length);

        // 分离用户心仪字符和其他字符
        const preferredChars = formData.preferredChars.filter(char => candidates.includes(char));
        const otherChars = candidates.filter(char => !preferredChars.includes(char));

        console.log('用户心仪字符:', preferredChars);
        console.log('其他候选字符:', otherChars.length, '个');

        // 确保有足够的候选字符
        if (candidates.length < 15) {
            const additionalChars = formData.gender === 'male' ?
                ['明', '华', '伟', '强', '勇', '智', '文', '武', '建', '国', '志', '德', '仁', '义', '礼', '信', '博', '轩', '宇', '泽'] :
                ['美', '丽', '雅', '静', '慧', '聪', '颖', '秀', '娟', '婷', '芳', '花', '莲', '梅', '兰', '菊', '萱', '雨', '欣', '怡'];

            candidates.push(...additionalChars.filter(char => !candidates.includes(char)));
            otherChars.push(...additionalChars.filter(char => !preferredChars.includes(char)));
            console.log('添加通用字符后候选数量:', candidates.length);
        }

        // 用于跟踪已使用的字符，避免过度重复
        const usedFirstChars = new Set();
        const usedSecondChars = new Set();
        const usedCombinations = new Set();

        // 优先生成包含用户心仪字符的名字
        if (preferredChars.length > 0) {
            // 策略1: 心仪字符 + 其他字符
            for (const prefChar of preferredChars) {
                if (names.length >= 6) break;

                for (const otherChar of otherChars) {
                    if (names.length >= 6) break;
                    if (prefChar === otherChar) continue;

                    const combination1 = prefChar + otherChar;
                    const combination2 = otherChar + prefChar;

                    for (const combination of [combination1, combination2]) {
                        if (names.length >= 6) break;
                        if (usedCombinations.has(combination)) continue;

                        const fullName = formData.surname + combination;
                        const nameInfo = this.analyzeNameQuality(
                            fullName,
                            surnameStrokes,
                            elementAnalysis,
                            formData
                        );

                        if (nameInfo.totalScore >= 75) {
                            names.push({
                                fullName,
                                firstName: combination[0],
                                secondName: combination[1] || '',
                                isPreferred: true,
                                ...nameInfo
                            });

                            usedFirstChars.add(combination[0]);
                            usedSecondChars.add(combination[1]);
                            usedCombinations.add(combination);

                            console.log(`添加心仪字符组合: ${fullName} (评分: ${nameInfo.totalScore})`);
                        }
                    }
                }
            }

            // 策略2: 单个心仪字符
            for (const prefChar of preferredChars) {
                if (names.length >= 8) break;
                if (usedFirstChars.has(prefChar)) continue;

                const fullName = formData.surname + prefChar;
                const nameInfo = this.analyzeNameQuality(
                    fullName,
                    surnameStrokes,
                    elementAnalysis,
                    formData
                );

                if (nameInfo.totalScore >= 70) {
                    names.push({
                        fullName,
                        firstName: prefChar,
                        secondName: '',
                        isPreferred: true,
                        ...nameInfo
                    });

                    usedFirstChars.add(prefChar);
                    console.log(`添加心仪单字名: ${fullName} (评分: ${nameInfo.totalScore})`);
                }
            }
        }

        // 生成更多多样化的双字名
        const maxDoubleNames = Math.ceil(maxNames * 0.75);
        let attempts = 0;
        const maxAttempts = 200;

        while (names.length < maxDoubleNames && attempts < maxAttempts) {
            attempts++;

            const firstIndex = Math.floor(Math.random() * candidates.length);
            const secondIndex = Math.floor(Math.random() * candidates.length);

            const firstName = candidates[firstIndex];
            const secondName = candidates[secondIndex];

            if (firstName === secondName) continue;

            const combination = firstName + secondName;

            if (usedCombinations.has(combination)) continue;

            const fullName = formData.surname + combination;

            const nameInfo = this.analyzeNameQuality(
                fullName,
                surnameStrokes,
                elementAnalysis,
                formData
            );

            if (nameInfo.totalScore >= 70) {
                const firstCharUsageCount = Array.from(usedFirstChars).filter(char => char === firstName).length;
                const secondCharUsageCount = Array.from(usedSecondChars).filter(char => char === secondName).length;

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

        // 添加精选的单字名
        const maxSingleNames = maxNames - names.length;
        const singleCharCandidates = this.shuffleArray([...candidates]);

        for (let i = 0; i < singleCharCandidates.length && names.length < maxNames; i++) {
            const firstName = singleCharCandidates[i];
            const fullName = formData.surname + firstName;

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

        // 如果名字仍然不足，使用保底策略
        if (names.length < 8) {
            console.log('名字数量不足，使用保底策略');
            const fallbackPairs = formData.gender === 'male' ?
                [['子', '轩'], ['梓', '豪'], ['俊', '杰'], ['志', '强'], ['文', '博'], ['宇', '轩']] :
                [['雨', '萱'], ['梓', '涵'], ['诗', '雅'], ['婉', '清'], ['思', '琪'], ['语', '嫣']];

            for (const [first, second] of fallbackPairs) {
                if (names.length >= maxNames) break;

                const fullName = formData.surname + first + second;
                const nameInfo = this.analyzeNameQuality(fullName, surnameStrokes, elementAnalysis, formData);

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

        // 按评分排序
        const sortedNames = names
            .sort((a, b) => {
                const scoreDiff = b.totalScore - a.totalScore;
                if (Math.abs(scoreDiff) <= 5) {
                    return Math.random() - 0.5;
                }
                return scoreDiff;
            })
            .slice(0, maxNames);

        console.log('最终返回名字数量:', sortedNames.length);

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
                score += 10;
            }
        });

        return Math.min(100, score);
    }

    // 计算五行评分
    calculateElementScore(nameChars, elementAnalysis) {
        const needElements = [...elementAnalysis.missing, ...elementAnalysis.weak];
        if (needElements.length === 0) return 90;

        let score = 60;
        nameChars.forEach(char => {
            const charElement = this.guessCharacterElement(char);
            if (needElements.includes(charElement)) {
                score += 20;
            }
        });

        return Math.min(100, score);
    }

    // 猜测字符五行
    guessCharacterElement(char) {
        if ('金钅铁钢银铜'.includes(char) || char.includes('金') || char.includes('钅')) return '金';
        if ('木林森树枝叶'.includes(char) || char.includes('木') || char.includes('艹')) return '木';
        if ('水江河湖海洋'.includes(char) || char.includes('水') || char.includes('氵')) return '水';
        if ('火炎焱阳光明'.includes(char) || char.includes('火') || char.includes('日')) return '火';
        if ('土山石岩地田'.includes(char) || char.includes('土') || char.includes('山')) return '土';

        return '土';
    }

    // 计算读音评分
    calculatePronunciationScore(fullName) {
        let score = 80;

        const chars = fullName.split('');
        const uniqueChars = new Set(chars);
        if (uniqueChars.size < chars.length) {
            score -= 20;
        }

        return score;
    }

    // 计算寓意评分
    calculateMeaningScore(nameChars, preferences) {
        let score = 70;

        nameChars.forEach(char => {
            let found = false;
            Object.values(this.meaningfulChars).forEach(charArray => {
                if (charArray.includes(char)) {
                    score += 15;
                    found = true;
                }
            });

            if (!found) {
                score += 5;
            }
        });

        return Math.min(100, score);
    }

    // 生成名字分析
    generateNameAnalysis(fullName, nameChars, elementAnalysis) {
        const analysis = [];

        if (elementAnalysis.missing.length > 0) {
            analysis.push(`补充五行：${elementAnalysis.missing.join('、')}`);
        }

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

    // 确保名字数量符合要求（2-12个）
    ensureNameCount(names) {
        if (!names || names.length === 0) {
            return [];
        }

        if (names.length < 2) {
            console.log('名字数量不足，添加更多备选名字');
            const fallbackNames = [
                { fullName: '文雅', firstName: '文', secondName: '雅', totalScore: 75, analysis: ['文雅有才'] },
                { fullName: '明轩', firstName: '明', secondName: '轩', totalScore: 78, analysis: ['明理通达'] }
            ];
            return [...names, ...fallbackNames].slice(0, 12);
        }

        if (names.length > 12) {
            return names
                .sort((a, b) => (b.totalScore || 0) - (a.totalScore || 0))
                .slice(0, 12);
        }

        return names;
    }

    // 显示结果
    displayResults(formData) {
        const resultsSection = document.getElementById('resultsSection');

        // 显示基本信息概览
        const basicInfoHTML = `
            <div class="basic-info-summary">
                <h3>
                    <span class="bazi-icon">📋</span>
                    基本信息要求
                </h3>
                <div class="info-grid">
                    <div class="info-item">
                        <span class="info-label">姓氏：</span>
                        <span class="info-value">${formData.surname}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">性别：</span>
                        <span class="info-value">${formData.gender === 'male' ? '男' : '女'}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">出生日期：</span>
                        <span class="info-value">${formData.birthDate}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">出生时间：</span>
                        <span class="info-value">${this.getTimeDescription(formData.birthTime)}</span>
                    </div>
                    ${formData.preferredChars.length > 0 ? `
                    <div class="info-item">
                        <span class="info-label">心仪字符：</span>
                        <span class="info-value">${formData.preferredChars.join('、')}</span>
                    </div>` : ''}
                    ${formData.avoidChars.length > 0 ? `
                    <div class="info-item">
                        <span class="info-label">避开字符：</span>
                        <span class="info-value">${formData.avoidChars.join('、')}</span>
                    </div>` : ''}
                    ${formData.preferences.length > 0 ? `
                    <div class="info-item">
                        <span class="info-label">风格偏好：</span>
                        <span class="info-value">${this.getStyleDescriptions(formData.preferences)}</span>
                    </div>` : ''}
                </div>
            </div>
        `;

        // 显示八字信息
        const baziHTML = `
            <div class="bazi-info" id="baziInfo">
                <h3>
                    <span class="bazi-icon">☯</span>
                    生辰八字析解
                </h3>
                <div class="bazi-grid" id="baziGrid">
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
                </div>
            </div>
        `;

        // 生成结果标题
        const resultsTitle = `
            <div class="results-header">
                <h2>
                    <span class="section-icon">🎯</span>
                    雅韵推荐 (${this.currentNames.length}个)
                </h2>
                <div class="results-subtitle">
                    根据您的基本信息要求，特为精心甄选的雅名佳字
                </div>
            </div>
        `;

        // 组合所有内容
        const resultsContent = basicInfoHTML + baziHTML + `
            <div class="results-title">${resultsTitle}</div>
            <div class="names-grid" id="namesGrid">
                ${this.currentNames.map(name => this.createNameCard(name, formData)).join('')}
            </div>
            <div class="regenerate-section">
                <button type="button" class="regenerate-btn" onclick="window.namingTool.generateNames()">
                    <span class="btn-decoration">🔄</span>
                    重新甄选
                    <span class="btn-decoration">✨</span>
                </button>
            </div>
        `;

        // 更新结果区域
        resultsSection.innerHTML = resultsContent;
        resultsSection.style.display = 'block';
        resultsSection.scrollIntoView({ behavior: 'smooth' });

        // 重新应用样式
        setTimeout(() => {
            this.applyResultStyles();
        }, 100);
    }

    // 获取时间描述
    getTimeDescription(birthTime) {
        const timeMap = {
            'zi': '子时 (23:00-01:00)',
            'chou': '丑时 (01:00-03:00)',
            'yin': '寅时 (03:00-05:00)',
            'mao': '卯时 (05:00-07:00)',
            'chen': '辰时 (07:00-09:00)',
            'si': '巳时 (09:00-11:00)',
            'wu': '午时 (11:00-13:00)',
            'wei': '未时 (13:00-15:00)',
            'shen': '申时 (15:00-17:00)',
            'you': '酉时 (17:00-19:00)',
            'xu': '戌时 (19:00-21:00)',
            'hai': '亥时 (21:00-23:00)'
        };
        return birthTime ? timeMap[birthTime] : '未指定';
    }

    // 获取风格描述
    getStyleDescriptions(preferences) {
        const styleMap = {
            'traditional': '📚 古韵经典',
            'modern': '🌅 时尚雅致',
            'literary': '🎋 诗词文雅',
            'meaningful': '💎 寓意深远',
            'natural': '🌿 自然清新',
            'scholarly': '🎓 书香门第',
            'elegant': '👑 皇室贵气',
            'artistic': '🎨 艺术灵气',
            'minimalist': '⚪ 简约清雅',
            'international': '🌍 国际风尚'
        };
        return preferences.map(pref => styleMap[pref] || pref).join('、');
    }

    // 应用结果样式
    applyResultStyles() {
        const infoItems = document.querySelectorAll('.info-item');
        infoItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('revealed');
            }, index * 100);
        });

        const baziItems = document.querySelectorAll('.bazi-item');
        baziItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('revealed', 'brush-text');
            }, index * 150);
        });

        const nameCards = document.querySelectorAll('.name-card');
        nameCards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('revealed', 'ink-wash', 'classic-border');
            }, index * 200);
        });
    }

    // 创建名字卡片
    createNameCard(nameInfo, formData) {
        const pinyin = nameInfo.pinyin || this.generatePinyin(nameInfo.fullName);
        const isPreferred = nameInfo.isPreferred || false;

        console.log('🎯 创建名字卡片:', {
            fullName: nameInfo.fullName,
            pinyin: pinyin,
            analysis: nameInfo.analysis
        });

        return `
            <div class="name-card ${isPreferred ? 'preferred' : ''}"
                 onclick="showNameDetails('${nameInfo.fullName}')">
                <div class="name-header">
                    ${isPreferred ? '<span class="preferred-badge">心仪字符</span>' : ''}
                </div>
                <div class="name-score">
                    <div class="score-circle">${nameInfo.totalScore}</div>
                    <div class="score-label">雅名评分</div>
                </div>
                <div class="name-content">
                    <!-- 名字显示区域 -->
                    <div class="name-section">
                        <div class="section-label">姓名</div>
                        <div class="name-text">${nameInfo.fullName}</div>
                    </div>

                    <!-- 拼音显示区域 -->
                    <div class="pinyin-section">
                        <div class="section-label">拼音</div>
                        <div class="name-pinyin">${pinyin}</div>
                    </div>

                    <!-- 寓意显示区域 -->
                    <div class="meaning-section">
                        <div class="section-label">寓意</div>
                        <div class="name-meaning">
                            ${nameInfo.analysis.slice(0, 2).map(item =>
                                `<div class="meaning-item">
                                    <i class="fas fa-star"></i>
                                    ${item}
                                </div>`
                            ).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // 生成拼音
    generatePinyin(name) {
        const pinyinMap = {
            '王': 'wáng', '李': 'lǐ', '张': 'zhāng', '刘': 'liú', '陈': 'chén',
            '明': 'míng', '华': 'huá', '德': 'dé', '志': 'zhì', '文': 'wén',
            '武': 'wǔ', '建': 'jiàn', '国': 'guó', '伟': 'wěi', '强': 'qiáng',
            '美': 'měi', '丽': 'lì', '雅': 'yǎ', '静': 'jìng', '慧': 'huì'
        };

        return name.split('').map(char => pinyinMap[char] || 'unknown').join(' ');
    }

    // 显示加载状态
    showLoading(show) {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (show) {
            loadingOverlay.classList.add('show');
            const loadingText = loadingOverlay.querySelector('p');
            if (loadingText) {
                loadingText.innerHTML = '正在为君精心甄选雅名...<br><span class="loading-poetry">「 好名如诗，字字珠玑 」</span>';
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
                ${nameInfo.analysis.map(item => `<p>• ${item}</p>`).join('')}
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

    // 添加诗意交互效果
    initPoetryEffects();

    // 添加滚动显示动画
    initScrollReveal();

    // 添加古典装饰样式
    addClassicStyles();
});

// 初始化诗意效果
function initPoetryEffects() {
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('poetic-hover');
        });

        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('poetic-hover');
        });
    });

    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.classList.add('classic-border');
    });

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

    const animatedElements = document.querySelectorAll('.input-section, .results-section, .features-section');
    animatedElements.forEach(el => {
        el.classList.add('scroll-reveal');
        observer.observe(el);
    });
}

// 添加古典装饰样式
function addClassicStyles() {
    const cards = document.querySelectorAll('.name-card, .feature-card');
    cards.forEach(card => {
        card.classList.add('ink-wash');
    });

    const importantTexts = document.querySelectorAll('.tagline, .poetry-text');
    importantTexts.forEach(text => {
        text.classList.add('ancient-decoration');
    });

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
                loadingContent.innerHTML = poeticTexts[textIndex] + '<br><span class="loading-poetry">「 好名如诗，字字珠玑 」</span>';
                textIndex = (textIndex + 1) % poeticTexts.length;
            }
        }, 2000);
    }
}