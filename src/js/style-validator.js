/**
 * 风格验证器 - 严格验证生成的名字是否符合指定风格
 */

class StyleValidator {
    constructor() {
        // 风格特征定义
        this.styleFeatures = {
            // 1. 简约清爽
            minimalist: {
                male: {
                    requiredChars: ['一', '安', '文', '轩', '思', '齐', '远', '墨', '言', '希', '凡', '知', '行', '晨', '阳', '涵', '源', '宇', '谦', '哲'],
                    forbiddenChars: ['钢', '铁', '石', '柱', '根', '建', '卫', '国', '军', '强', '刚', '勇', '猛', '威', '豪', '雄', '峰', '鹏'],
                    patterns: ['清新', '简洁', '明快', '自然'],
                    minScore: 40
                },
                female: {
                    requiredChars: ['一', '诺', '心', '怡', '琪', '佳', '音', '馨', '萱', '涵', '欣', '妍', '语', '静', '雅', '悦', '美', '善', '柔', '婉'],
                    forbiddenChars: ['钢', '铁', '石', '柱', '根', '建', '卫', '国', '军', '强', '刚', '勇', '猛', '威', '豪', '雄', '峰', '鹏'],
                    patterns: ['清新', '简洁', '甜美', '自然'],
                    minScore: 40
                }
            },

            // 2. 传统经典
            traditional: {
                male: {
                    requiredChars: ['志', '远', '承', '家', '宝', '文', '博', '德', '华', '杰', '俊', '贤', '明', '辉', '宏', '伟', '正', '阳', '荣', '锦'],
                    forbiddenChars: ['钢', '铁', '根', '柱', '墩', '栓', '稳', '固', '财', '富', '顺', '安', '福', '贵'],
                    patterns: ['稳重', '传统', '经典', '吉祥'],
                    minScore: 40
                },
                female: {
                    requiredChars: ['淑', '贤', '婉', '仪', '雅', '静', '慧', '敏', '芳', '华', '娴', '婷', '雯', '琳', '琴', '洁', '婉', '清', '姝', '琪'],
                    forbiddenChars: ['钢', '铁', '石', '根', '柱', '建', '卫', '国', '军', '强', '刚', '勇', '猛', '威'],
                    patterns: ['温婉', '传统', '贤淑', '雅致'],
                    minScore: 40
                }
            },

            // 3. 书香气质
            scholarly: {
                male: {
                    requiredChars: ['博', '文', '睿', '智', '学', '霖', '书', '瑜', '墨', '轩', '渊', '雅', '彦', '瀚', '涵', '泽', '宸', '昊', '韬', '礼'],
                    forbiddenChars: ['钢', '铁', '石', '根', '柱', '武', '军', '强', '刚', '勇', '猛', '威', '豪', '雄', '峰', '鹏'],
                    patterns: ['文雅', '博学', '智慧', '书卷'],
                    minScore: 45
                },
                female: {
                    requiredChars: ['书', '慧', '雅', '文', '晓', '彤', '静', '雯', '韵', '瑶', '琪', '琳', '姝', '婷', '颖', '涵', '妍', '洁', '娴', '怡'],
                    forbiddenChars: ['钢', '铁', '石', '根', '柱', '武', '军', '强', '刚', '勇', '猛', '威', '豪', '雄'],
                    patterns: ['文雅', '知性', '温婉', '书卷'],
                    minScore: 45
                }
            },

            // 4. 阳刚英气（仅男）
            heroic: {
                male: {
                    requiredChars: ['宇', '航', '俊', '豪', '凯', '旋', '佑', '逸', '群', '志', '昂', '晨', '阳', '浩', '然', '峻', '熙', '炎', '彬', '天'],
                    forbiddenChars: ['婷', '娜', '婉', '柔', '娇', '媛', '妍', '嫣', '韵', '丽', '娟', '芳', '花', '秀', '凤', '珍', '香'],
                    patterns: ['英武', '豪迈', '刚毅', '气概'],
                    minScore: 45
                },
                female: null // 此风格无女孩名
            },

            // 5. 温婉柔美（仅女）
            gentle: {
                male: null, // 此风格无男孩名
                female: {
                    requiredChars: ['婉', '婷', '柔', '嘉', '雅', '琳', '诗', '韵', '芷', '兰', '晓', '依', '仪', '茹', '雅', '姝', '清', '约', '美', '若'],
                    forbiddenChars: ['钢', '铁', '石', '根', '柱', '武', '军', '强', '刚', '勇', '猛', '威', '豪', '雄', '峰', '鹏'],
                    patterns: ['温婉', '柔美', '娴静', '雅致'],
                    minScore: 45
                }
            },

            // 6. 独特个性
            unique: {
                male: {
                    requiredChars: ['逸', '尘', '沐', '白', '时', '御', '慕', '凡', '枫', '华', '染', '凌', '羽', '墨', '川', '霄', '轩', '阑', '辰', '泽'],
                    forbiddenChars: ['钢', '铁', '石', '根', '柱', '建', '卫', '国', '军', '强', '刚', '福', '贵', '财', '富'],
                    patterns: ['独特', '个性', '创意', '不凡'],
                    minScore: 45
                },
                female: {
                    requiredChars: ['忆', '宁', '洛', '辰', '念', '慈', '晚', '晴', '夏', '欢', '梦', '泽', '雨', '烟', '溪', '云', '初', '瑶', '汐', '舒'],
                    forbiddenChars: ['钢', '铁', '石', '根', '柱', '建', '卫', '国', '军', '钢', '铁'],
                    patterns: ['独特', '个性', '诗意', '不凡'],
                    minScore: 45
                }
            },

            // 7. 诗词文雅
            literary: {
                male: {
                    requiredChars: ['子', '墨', '泽', '文', '云', '舒', '逸', '飞', '景', '行', '君', '辰', '帆', '轩', '煜', '衿', '宇', '锦', '尘', '铭'],
                    forbiddenChars: ['钢', '铁', '石', '根', '柱', '武', '军', '强', '刚', '勇', '猛', '威', '豪', '雄', '峰', '鹏'],
                    patterns: ['文雅', '诗意', '古典', '韵律'],
                    minScore: 50
                },
                female: {
                    requiredChars: ['诗', '琪', '婉', '清', '雅', '琴', '若', '溪', '姝', '涵', '妍', '兰', '娴', '婷', '琳', '瑶', '韵', '仪', '怡', '雯'],
                    forbiddenChars: ['钢', '铁', '石', '根', '柱', '武', '军', '强', '刚', '勇', '猛', '威', '豪', '雄'],
                    patterns: ['文雅', '诗意', '古典', '韵律'],
                    minScore: 50
                }
            },

            // 8. 寓意深远
            meaningful: {
                male: {
                    requiredChars: ['瑞', '祥', '嘉', '禾', '承', '志', '思', '远', '致', '树', '泽', '轩', '齐', '诚', '霖', '恩', '明', '博', '源'],
                    forbiddenChars: ['钢', '铁', '石', '根', '柱', '建', '卫', '财', '富', '顺', '安', '福', '贵'],
                    patterns: ['深远', '寓意', '智慧', '品德'],
                    minScore: 45
                },
                female: {
                    requiredChars: ['悦', '心', '佳', '怡', '乐', '然', '嘉', '欣', '宜', '美', '善', '懿', '贤', '良', '瑞', '泽', '祺', '雅', '琪', '萱'],
                    forbiddenChars: ['钢', '铁', '石', '根', '柱', '建', '卫', '财', '富', '顺', '安', '福', '贵'],
                    patterns: ['美好', '寓意', '喜悦', '品德'],
                    minScore: 45
                }
            },

            // 9. 皇室贵气
            elegant: {
                male: {
                    requiredChars: ['子', '骞', '君', '昊', '轩', '朗', '瑾', '瑜', '煜', '祺', '瑞', '宇', '鸿', '霖', '宸', '辰', '泽', '睿', '铭', '弘'],
                    forbiddenChars: ['钢', '铁', '石', '根', '柱', '建', '卫', '财', '富', '顺', '安', '福', '贵', '农', '工'],
                    patterns: ['高贵', '典雅', '皇家', '尊贵'],
                    minScore: 50
                },
                female: {
                    requiredChars: ['瑾', '瑜', '婉', '仪', '雅', '姿', '清', '妍', '芷', '萱', '瑶', '琪', '婷', '姝', '颖', '雅', '琪', '清', '婉', '怡'],
                    forbiddenChars: ['钢', '铁', '石', '根', '柱', '建', '卫', '财', '富', '顺', '安', '福', '贵', '农', '工'],
                    patterns: ['高贵', '典雅', '皇家', '尊贵'],
                    minScore: 50
                }
            },

            // 10. 艺术灵气
            artistic: {
                male: {
                    requiredChars: ['逸', '凡', '墨', '涵', '羽', '宸', '梓', '轩', '晨', '阳', '翰', '曦', '辰', '泽', '宇', '飞', '尘', '画', '韵', '诗'],
                    forbiddenChars: ['钢', '铁', '石', '根', '柱', '建', '卫', '国', '军', '农', '工', '商', '财', '富', '贵', '稳', '固'],
                    patterns: ['艺术', '灵气', '创意', '飘逸'],
                    minScore: 50
                },
                female: {
                    requiredChars: ['诗', '羽', '梦', '瑶', '灵', '溪', '悦', '音', '画', '琴', '韵', '棋', '书', '墨', '舞', '歌', '雅', '娴', '慧', '颖'],
                    forbiddenChars: ['钢', '铁', '石', '根', '柱', '建', '卫', '国', '军', '农', '工', '商', '财', '富', '贵'],
                    patterns: ['艺术', '灵气', '创意', '优雅'],
                    minScore: 50
                }
            },

            // 11. 雅韵男女特别
            elegantSpecial: {
                male: {
                    requiredChars: ['逸', '墨', '文', '诗', '雅', '儒', '涵', '宸', '轩', '泽', '瑞', '睿', '哲', '翰', '君', '彦', '博', '远', '辰', '星'],
                    forbiddenChars: ['钢', '铁', '石', '根', '柱', '建', '卫', '国', '军', '农', '工', '财', '富', '贵', '稳', '固', '福', '顺'],
                    patterns: ['雅韵', '儒雅', '文雅', '书卷'],
                    minScore: 50
                },
                female: {
                    requiredChars: ['雅', '韵', '诗', '婉', '柔', '娴', '慧', '颖', '静', '清', '琳', '瑶', '琪', '妍', '姝', '嫣', '悦', '宁', '婉', '仪', '萱'],
                    forbiddenChars: ['钢', '铁', '石', '根', '柱', '建', '卫', '国', '军', '农', '工', '财', '富', '贵', '稳', '固', '福', '顺'],
                    patterns: ['雅韵', '优雅', '文雅', '娴静'],
                    minScore: 50
                }
            }
        };

        // 风格关键词映射
        this.styleKeywordMap = {
            '简约清爽': 'minimalist',
            '传统经典': 'traditional',
            '书香气质': 'scholarly',
            '阳刚英气': 'heroic',
            '温婉柔美': 'gentle',
            '独特个性': 'unique',
            '诗词文雅': 'literary',
            '寓意深远': 'meaningful',
            '皇室贵气': 'elegant',
            '艺术灵气': 'artistic',
            '雅韵男女特别': 'elegantSpecial'
        };
    }

    /**
     * 验证名字是否符合指定风格
     * @param {string} name - 名字
     * @param {string} styleName - 风格名称
     * @param {string} gender - 性别
     * @returns {object} 验证结果
     */
    validateStyle(name, styleName, gender) {
        // 获取风格键名
        const styleKey = this.getStyleKey(styleName);
        if (!styleKey) {
            return { valid: false, reason: '不支持的风格', score: 0 };
        }

        // 检查风格是否存在对应性别的配置
        const genderKey = gender === 'male' ? 'male' : 'female';
        const styleConfig = this.styleFeatures[styleKey]?.[genderKey];

        if (!styleConfig) {
            return {
                valid: false,
                reason: `${styleName}风格不支持${gender === 'male' ? '男孩' : '女孩'}`,
                score: 0
            };
        }

        let score = 0;
        let reasons = [];
        const nameChars = name.split('');

        // 1. 检查禁用字（一票否决）
        for (const char of nameChars) {
            if (styleConfig.forbiddenChars.includes(char)) {
                return {
                    valid: false,
                    reason: `包含禁用字"${char}"，完全不符合${styleName}风格`,
                    score: 0,
                    forbiddenChar: char
                };
            }
        }

        // 2. 检查必需字（加分项）
        let requiredCharCount = 0;
        for (const char of nameChars) {
            if (styleConfig.requiredChars.includes(char)) {
                requiredCharCount++;
                score += 15;
            }
        }

        if (requiredCharCount === 0) {
            reasons.push('未包含风格推荐用字');
        } else {
            reasons.push(`包含${requiredCharCount}个风格推荐用字`);
        }

        // 3. 检查寓意是否符合风格特征
        // 这里需要在实际使用时传入寓意信息

        // 4. 基础分
        score += 20;

        // 5. 判断是否合格
        const isValid = score >= styleConfig.minScore;
        const finalReason = isValid
            ? reasons.join('；') + `，符合${styleName}风格特征`
            : reasons.join('；') + `，不符合${styleName}风格要求（需要${styleConfig.minScore}分，实际${score}分）`;

        return {
            valid: isValid,
            score: Math.min(score, 50),
            reason: finalReason,
            requiredCharCount,
            styleMatch: requiredCharCount > 0
        };
    }

    /**
     * 获取风格键名
     * @param {string} styleName - 风格名称
     * @returns {string|null} 风格键名
     */
    getStyleKey(styleName) {
        return this.styleKeywordMap[styleName] || null;
    }

    /**
     * 过滤不符合风格的名字
     * @param {Array} names - 名字列表
     * @param {string} styleName - 风格名称
     * @param {string} gender - 性别
     * @returns {Array} 过滤后的名字列表
     */
    filterByStyle(names, styleName, gender) {
        if (!Array.isArray(names)) {
            return [];
        }

        return names.filter(nameData => {
            if (!nameData.name) {
                console.warn('名字数据为空:', nameData);
                return false;
            }

            const validation = this.validateStyle(nameData.name, styleName, gender);

            if (!validation.valid) {
                console.log(`🚫 ${styleName}风格过滤掉: ${nameData.name} - ${validation.reason}`);
                return false;
            }

            // 添加风格验证信息
            nameData.styleValidation = validation;
            return true;
        });
    }

    /**
     * 获取风格推荐用字
     * @param {string} styleName - 风格名称
     * @param {string} gender - 性别
     * @returns {Array} 推荐用字列表
     */
    getRecommendedChars(styleName, gender) {
        const styleKey = this.getStyleKey(styleName);
        const genderKey = gender === 'male' ? 'male' : 'female';
        return this.styleFeatures[styleKey]?.[genderKey]?.requiredChars || [];
    }

    /**
     * 获取风格禁用字
     * @param {string} styleName - 风格名称
     * @param {string} gender - 性别
     * @returns {Array} 禁用字列表
     */
    getForbiddenChars(styleName, gender) {
        const styleKey = this.getStyleKey(styleName);
        const genderKey = gender === 'male' ? 'male' : 'female';
        return this.styleFeatures[styleKey]?.[genderKey]?.forbiddenChars || [];
    }
}

// 导出到全局作用域
window.StyleValidator = StyleValidator;