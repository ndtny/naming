/**
 * JSON解析调试和修复工具
 * 专门用于诊断和解决JSON解析问题
 */

// 调试JSON解析问题
function debugJSONParsing() {
    console.log('🔍 JSON解析调试工具启动...');

    // 测试各种复杂的JSON场景
    const testCases = [
        {
            name: '书名号引号问题',
            json: '{"names": [{"name": "李诗雅", "poetry": "出自《诗经》"青青子衿""}]}',
            expected: '李诗雅'
        },
        {
            name: '嵌套引号问题',
            json: '{"names": [{"name": "王瑾瑜", "meaning": "瑾者美玉"品德高尚""}]}',
            expected: '王瑾瑜'
        },
        {
            name: '格式错误问题',
            json: '{"names": [{name: "张博文", meaning: "博学多才"}]}',
            expected: '张博文'
        },
        {
            name: '单引号问题',
            json: '{"names": [{"name": "刘泽涵", "poetry": "《论语》"学而时习之""}]}',
            expected: '刘泽涵'
        },
        {
            name: '换行符问题',
            json: '{"names": [{"name": "陈明轩", "meaning": "光明磊落\n气宇轩昂"}]}',
            expected: '陈明轩'
        },
        {
            name: '复杂混合问题',
            json: '{"names": [{"name": "赵文博", "poetry": "《楚辞》"路漫漫其修远兮"", "analysis": {"culture": "《周易》"天行健""}}]}',
            expected: '赵文博'
        },
        {
            name: '完全错误的JSON',
            json: '李子轩，气宇轩昂，寓意美好',
            expected: '应该从文本中提取'
        },
        {
            name: 'AI常见返回格式',
            json: '根据您的要求，我生成了以下名字：\n\n1. 李泽涵（仄仄平）- 泽被万物，涵养深厚\n2. 李博文（仄平平）- 博学多才，文采斐然\n3. 李瑾瑜（仄平平）- 美玉无瑕，品德高尚\n\n这些名字都有深厚的文化底蕴...',
            expected: '应该从文本中提取多个名字'
        }
    ];

    if (window.AINamingService) {
        const aiService = new window.AINamingService();

        testCases.forEach((testCase, index) => {
            console.log(`\n🧪 测试案例 ${index + 1}: ${testCase.name}`);
            console.log('原始JSON:', testCase.json.substring(0, 100) + '...');

            try {
                // 测试JSON清理
                const cleaned = aiService.cleanJsonString(testCase.json);
                console.log('清理结果:', cleaned ? '成功' : '失败');

                if (cleaned) {
                    try {
                        const parsed = JSON.parse(cleaned);
                        console.log('✅ JSON解析成功');
                        console.log('提取的名字:', parsed.names?.map(n => n.name).join(', ') || '无');

                        // 验证是否包含期望的名字
                        if (parsed.names?.some(n => n.name.includes(testCase.expected))) {
                            console.log('✅ 包含期望的名字');
                        } else {
                            console.log('⚠️ 未找到期望的名字');
                        }
                    } catch (parseError) {
                        console.log('❌ 清理后仍无法解析:', parseError.message);
                    }
                } else {
                    console.log('⚠️ JSON清理失败，尝试文本解析...');
                    const textParsed = aiService.parseTextResponse(testCase.json, '李');
                    console.log('文本解析结果:', textParsed.length > 0 ? '成功' : '失败');
                    console.log('提取的名字:', textParsed.map(n => n.name).join(', ') || '无');
                }
            } catch (error) {
                console.error('❌ 测试失败:', error.message);
            }
        });
    } else {
        console.error('❌ AINamingService 未找到');
    }

    console.log('\n🎉 JSON调试测试完成！');
}

// 模拟真实AI响应测试
function testRealAIResponsePatterns() {
    console.log('🤖 模拟真实AI响应测试...');

    const realAIResponses = [
        // 常见的AI响应格式1
        `好的，我已根据您的要求生成了12个寓意深远、音韵优美的名字：

1. 李泽涵 - 泽被万物，涵养深厚，寓意品德高尚，学识渊博。
2. 李博文 - 博学多才，文采斐然，寓意学识广博，才华横溢。
3. 李瑾瑜 - 美玉无瑕，品德高尚，寓意品德如玉，纯洁无瑕。

这些名字都出自经典诗词，具有深厚的文化底蕴。`,

        // 常见的AI响应格式2
        `根据您的要求，我为李氏男婴精心挑选了以下雅名：

【双字名】
• 李泽涵：出自《尚书》"泽被万物"，寓意深厚，音韵和谐
• 李博文：典出《论语》"博文约礼"，寓意博学多才

【单字名】
• 李睿：意为智慧通达，睿智过人
• 李哲：寓意哲思明辨，智慧深远

每个名字都经过精心挑选，确保音律优美，寓意美好。`,

        // JSON格式但有问题的响应
        `{"names": [{"name": "李子轩", "meaning": "君子之子，气宇轩昂", "poetry": "《诗经》"青青子衿，悠悠我心""}, {"name": "李诗雅", "poetry": "《楚辞》"路漫漫其修远兮""}]}`,

        // 混合格式响应
        `为您推荐以下名字：

{
  "names": [
    {
      "name": "李泽涵",
      "meaning": "泽被万物，涵养深厚",
      "poetry": "《尚书》大禹谟"
    }
  ]
}

这些名字都符合取名要求。`
    ];

    if (window.AINamingService) {
        const aiService = new window.AINamingService);

        realAIResponses.forEach((response, index) => {
            console.log(`\n🎯 真实AI响应测试 ${index + 1}:`);
            console.log('响应内容:', response.substring(0, 150) + '...');

            try {
                const names = aiService.parseAIResponse(response, '李');
                console.log('✅ 解析成功，获得', names.length, '个名字');
                names.forEach((name, i) => {
                    console.log(`  ${i + 1}. ${name.name}`);
                });
            } catch (error) {
                console.error('❌ 解析失败:', error.message);
            }
        });
    }
}

// 压力测试JSON解析能力
function stressTestJSONParsing() {
    console.log('⚡ 压力测试JSON解析能力...');

    // 生成各种有问题的JSON
    const problematicJSONs = [];

    for (let i = 0; i < 10; i++) {
        const name = '测试名字' + i;
        const problemJSON = `{"names": [{"name": "${name}", "poetry": "《${name}诗》"内容"${i}"", "meaning": "含有引号"和《书名号》的内容${i}"}`;
        problematicJSONs.push(problemJSON);
    }

    if (window.AINamingService) {
        const aiService = new window.AINamingService();
        let successCount = 0;
        let failCount = 0;

        problematicJSONs.forEach((json, index) => {
            try {
                const cleaned = aiService.cleanJsonString(json);
                if (cleaned) {
                    JSON.parse(cleaned);
                    successCount++;
                } else {
                    failCount++;
                }
            } catch (error) {
                failCount++;
            }
        });

        console.log(`📊 压力测试结果: 成功 ${successCount}/${problematicJSONs.length}, 失败 ${failCount}/${problematicJSONs.length}`);
        console.log(`成功率: ${Math.round(successCount/problematicJSONs.length*100)}%`);
    }
}

// 立即执行
console.log('🚀 JSON调试工具已加载');
console.log('💡 可用的调试命令:');
console.log('   debugJSONParsing() - 调试JSON解析问题');
console.log('   testRealAIResponsePatterns() - 测试真实AI响应');
console.log('   stressTestJSONParsing() - 压力测试解析能力');

// 导出函数
window.debugJSONParsing = debugJSONParsing;
window.testRealAIResponsePatterns = testRealAIResponsePatterns;
window.stressTestJSONParsing = stressTestJSONParsing;