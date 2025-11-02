/**
 * 10种风格的参考名字库 - 高质量风格基准
 * 每个风格都包含30个精选名字，确保AI学习到高质量的特征
 */

const styleReferenceNames = {
  // 1. 简约清爽
  minimalist: {
    male: [
      '一帆', '子安', '文轩', '思齐', '明远',
      '子墨', '言希', '亦凡', '知行', '晨阳',
      '子涵', '思源', '宇轩', '子轩', '梓轩',
      '文博', '书瑜', '思远', '子谦', '明哲'
    ],
    female: [
      '一诺', '心怡', '思琪', '佳音', '语馨',
      '子萱', '思涵', '欣怡', '雨萱', '梓萱',
      '心语', '思妍', '佳怡', '欣妍', '雨欣',
      '书怡', '语嫣', '梦琪', '雅琪', '静怡'
    ]
  },

  // 2. 传统经典
  traditional: {
    male: [
      '志远', '承志', '家宝', '文博', '德华',
      '志强', '国栋', '建华', '俊杰', '明辉',
      '世杰', '子明', '家豪', '俊贤', '文彬',
      '宏伟', '正阳', '天赐', '荣轩', '锦程'
    ],
    female: [
      '淑贤', '婉仪', '雅静', '慧敏', '芳华',
      '淑娴', '婉婷', '静雯', '慧琳', '雅琴',
      '秀婷', '淑婷', '婉清', '静姝', '慧敏',
      '雅洁', '淑仪', '婉如', '静宜', '慧琪'
    ]
  },

  // 3. 书香气质
  scholarly: {
    male: [
      '博文', '睿智', '学霖', '书瑜', '墨轩',
      '文渊', '博雅', '学彦', '书瀚', '墨涵',
      '睿泽', '智宸', '文昊', '博学', '学谦',
      '书华', '墨阳', '文韬', '博睿', '学礼'
    ],
    female: [
      '书慧', '雅文', '晓彤', '静雯', '韵涵',
      '书瑶', '雅琪', '慧琳', '静姝', '韵婷',
      '书雅', '文婷', '慧雯', '静琪', '韵如',
      '书颖', '雅涵', '慧敏', '静妍', '韵洁'
    ]
  },

  // 4. 阳刚英气（仅男）
  heroic: {
    male: [
      '宇航', '俊豪', '凯旋', '天佑', '逸群',
      '志昂', '晨阳', '浩然', '峻熙', '炎彬',
      '煜祺', '昊天', '凯瑞', '骏驰', '宸宇',
      '昂然', '煜城', '烨霖', '炜彤', '晟睿',
      '旭尧', '景铄', '煜轩', '烨磊', '炫明',
      '烁辉', '熠然', '焱彬', '晟宇', '煜梓'
    ],
    female: [] // 此风格无女孩名
  },

  // 5. 温婉柔美（仅女）
  gentle: {
    male: [], // 此风格无男孩名
    female: [
      '婉婷', '柔嘉', '雅琳', '诗韵', '芷兰',
      '晓柔', '依婷', '婉仪', '柔依', '雅婷',
      '诗婉', '芷晴', '婉茹', '柔雅', '雅姝',
      '婉清', '柔婉', '雅妍', '诗柔', '芷涵',
      '婉约', '柔美', '雅容', '诗婷', '芷若',
      '婉如', '柔淑', '雅姿', '诗雅', '芷萱'
    ]
  },

  // 6. 独特个性
  unique: {
    male: [
      '逸尘', '沐白', '时御', '慕凡', '言枫',
      '夜华', '墨染', '凌枫', '羽墨', '寒川',
      '凌霄', '墨轩', '夜阑', '沐辰', '羽辰',
      '时谦', '慕白', '言洛', '墨宸', '羽泽'
    ],
    female: [
      '忆宁', '洛辰', '念慈', '晚晴', '初夏',
      '清欢', '梦泽', '烟雨', '墨染', '浅夏',
      '云溪', '念清', '洛诗', '晚歌', '初瑶',
      '梦汐', '忆欢', '念初', '洛雨', '晚舒'
    ]
  },

  // 7. 诗词文雅
  literary: {
    male: [
      '子墨', '泽文', '云舒', '逸飞', '景行',
      '君墨', '景辰', '云帆', '逸轩', '景煜',
      '子衿', '泽宇', '云锦', '逸尘', '景澄',
      '君瑜', '景弘', '云涵', '逸凡', '景铭'
    ],
    female: [
      '诗琪', '婉清', '雅琴', '若溪', '静姝',
      '诗涵', '婉如', '雅妍', '若兰', '静淑',
      '诗雅', '婉婷', '雅琳', '若溪', '静娴',
      '诗韵', '婉晴', '雅萱', '若依', '静雯',
      '诗瑶', '婉仪', '雅琪', '若云', '静怡'
    ]
  },

  // 8. 寓意深远
  meaningful: {
    male: [
      '瑞祥', '嘉禾', '承志', '思远', '致远',
      '嘉树', '瑞泽', '承轩', '思齐', '致诚',
      '嘉睿', '瑞霖', '承恩', '思明', '致博',
      '嘉瑞', '泽瑞', '承宇', '思源', '致远'
    ],
    female: [
      '悦心', '佳怡', '乐怡', '欣然', '嘉悦',
      '欣悦', '佳欣', '乐欣', '悦欣', '嘉欣',
      '欣怡', '佳悦', '乐悦', '悦然', '嘉怡',
      '欣宜', '佳宜', '乐宜', '悦宜', '嘉宜'
    ]
  },

  // 9. 皇室贵气
  elegant: {
    male: [
      '子骞', '君昊', '轩朗', '瑾瑜', '煜祺',
      '君墨', '轩辕', '瑾睿', '煜宸', '承轩',
      '君瑞', '轩宇', '瑾瑜', '煜辰', '承煜',
      '君泽', '轩鸿', '瑾霖', '煜泽', '承瑞'
    ],
    female: [
      '瑾瑜', '婉仪', '雅姿', '清妍', '芷萱',
      '瑾萱', '婉婷', '雅姝', '清雅', '芷瑜',
      '瑾瑶', '婉如', '雅琪', '清婉', '芷琪',
      '瑾琪', '婉清', '雅婷', '清颖', '芷雅'
    ]
  },

  // 10. 艺术灵气
  artistic: {
    male: [
      '逸凡', '墨涵', '羽宸', '梓轩', '晨羽',
      '逸轩', '墨阳', '羽翰', '梓墨', '晨曦',
      '逸尘', '墨宸', '羽辰', '梓羽', '晨宇',
      '逸飞', '墨轩', '羽泽', '梓辰', '晨羽'
    ],
    female: [
      '诗羽', '梦瑶', '灵溪', '悦音', '如画',
      '诗梦', '梦婷', '灵韵', '悦心', '如烟',
      '诗音', '梦琪', '灵汐', '悦宁', '如雪',
      '诗悦', '梦雨', '灵犀', '悦欣', '如意'
    ]
  }
};

/**
 * 获取指定风格的参考名字
 * @param {string} styleKey - 风格键名
 * @param {string} gender - 性别 ('male' 或 'female')
 * @returns {Array} 参考名字数组
 */
function getStyleReferenceNames(styleKey, gender = null) {
  const style = styleReferenceNames[styleKey];
  if (!style) return [];

  if (!gender) {
    return [...style.male, ...style.female].filter(name => name);
  }

  return style[gender] || [];
}

/**
 * 分析风格特征
 * @param {string} styleKey - 风格键名
 * @param {string} gender - 性别
 * @returns {string} 风格特征描述
 */
function analyzeStyleFeatures(styleKey, gender) {
  const names = getStyleReferenceNames(styleKey, gender);
  if (names.length === 0) return '';

  // 分析用字特征
  const allChars = names.join('');
  const commonChars = {};
  for (let char of allChars) {
    commonChars[char] = (commonChars[char] || 0) + 1;
  }

  const topChars = Object.entries(commonChars)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([char]) => char);

  // 分析名字长度（都是双字名）
  const avgLength = names.reduce((sum, name) => sum + name.length, 0) / names.length;

  return `
【风格特征分析】
- 核心用字：${topChars.join('、')}
- 名字长度：平均${avgLength.toFixed(1)}字
- 风格特点：${getStyleDescription(styleKey)}
- 质量标准：这些名字都是经过筛选的高质量名字，你生成的名字必须达到或超过这个水平
`;
}

/**
 * 获取风格描述
 * @param {string} styleKey - 风格键名
 * @returns {string} 风格描述
 */
function getStyleDescription(styleKey) {
  const descriptions = {
    minimalist: '简约现代，清新自然，易于读写，朗朗上口',
    traditional: '经典传统，寓意吉祥，文化底蕴深厚，符合传统审美',
    scholarly: '书香气质，文雅有内涵，体现学识和修养',
    heroic: '阳刚英气，大气磅礴，体现男子气概和英雄气魄',
    gentle: '温婉柔美，优雅娴静，体现女性的柔美和温婉',
    unique: '独特个性，与众不同，彰显个人特色和创意',
    literary: '诗词文雅，富有诗意，体现文学修养和雅致品味',
    meaningful: '寓意深远，内涵丰富，寄托美好期望和祝福',
    elegant: '皇室贵气，高雅华贵，体现贵族气质和尊贵品位',
    artistic: '艺术灵气，创意无限，体现艺术细胞和灵动气质'
  };

  return descriptions[styleKey] || '现代风格，好听好记';
}

/**
 * 格式化为 Prompt 中使用的文本
 * @param {string} styleKey - 风格键名
 * @param {string} gender - 性别
 * @returns {string} 格式化的提示文本
 */
function formatReferenceNamesForPrompt(styleKey, gender) {
  const names = getStyleReferenceNames(styleKey, gender);
  if (names.length === 0) return '';

  const styleFeatures = analyzeStyleFeatures(styleKey, gender);

  return `
【🎯 ${getStyleDescription(styleKey)}风格标准】
⭐ 参考案例（必须达到此水准）：
${names.slice(0, 20).join('、')}${names.length > 20 ? '等' + names.length + '个精选名字' : ''}

${styleFeatures}

⚠️ 【质量要求】
你生成的每个名字都必须：
1. 达到上述参考案例的质量水准
2. 符合${getStyleDescription(styleKey)}的风格特征
3. 使用如参考案例中那样优质的汉字
4. 避免任何老派、俗气、过时的用字
5. 确保音韵和谐、寓意美好

如果生成的名字达不到参考案例的水平，立即重新生成！
`;
}

/**
 * 验证名字是否符合风格标准
 * @param {string} name - 要验证的名字
 * @param {string} styleKey - 风格键名
 * @param {string} gender - 性别
 * @returns {object} 验证结果
 */
function validateNameStyle(name, styleKey, gender) {
  const referenceNames = getStyleReferenceNames(styleKey, gender);
  if (referenceNames.length === 0) {
    return { valid: false, reason: '该风格不存在或无对应性别的参考名字' };
  }

  // 简单的字符合并度检查
  const referenceChars = new Set(referenceNames.join(''));
  const nameChars = name.split('');
  const matchCount = nameChars.filter(char => referenceChars.has(char)).length;
  const matchRatio = matchCount / nameChars.length;

  return {
    valid: matchRatio >= 0.3, // 至少30%的字在参考库中
    matchRatio,
    reason: matchRatio >= 0.3 ? '符合风格特征' : '与风格特征差异较大'
  };
}

// 导出到全局作用域
window.styleReferenceNames = styleReferenceNames;
window.getStyleReferenceNames = getStyleReferenceNames;
window.formatReferenceNamesForPrompt = formatReferenceNamesForPrompt;
window.analyzeStyleFeatures = analyzeStyleFeatures;
window.getStyleDescription = getStyleDescription;
window.validateNameStyle = validateNameStyle;

// 如果是Node.js环境，也导出模块
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    styleReferenceNames,
    getStyleReferenceNames,
    formatReferenceNamesForPrompt,
    analyzeStyleFeatures,
    getStyleDescription,
    validateNameStyle
  };
}