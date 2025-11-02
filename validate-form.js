/**
 * 表单验证辅助脚本
 * 在浏览器控制台中运行此脚本来验证表单状态
 */

function validateForm() {
    console.log('🔍 开始表单验证检查...\n');

    // 检查核心组件
    console.log('📋 核心组件状态:');
    console.log('  命名工具:', window.namingTool ? '✅ 已加载' : '❌ 未加载');
    console.log('  AI界面:', window.aiUI ? '✅ 已加载' : '❌ 未加载');
    console.log('  AI服务:', window.AINamingService ? '✅ 已加载' : '❌ 未加载');
    console.log('');

    // 检查表单元素
    console.log('📝 表单元素检查:');

    const surname = document.getElementById('surname');
    const birthDate = document.getElementById('birthDate');
    const maleRadio = document.querySelector('input[name="gender"][value="male"]');
    const femaleRadio = document.querySelector('input[name="gender"][value="female"]');
    const form = document.getElementById('namingForm');

    console.log('  姓氏输入框:', surname ? '✅ 找到' : '❌ 未找到');
    console.log('  出生日期输入框:', birthDate ? '✅ 找到' : '❌ 未找到');
    console.log('  男性单选按钮:', maleRadio ? '✅ 找到' : '❌ 未找到');
    console.log('  女性单选按钮:', femaleRadio ? '✅ 找到' : '❌ 未找到');
    console.log('  表单元素:', form ? '✅ 找到' : '❌ 未找到');
    console.log('');

    // 检查表单数据
    console.log('📊 表单数据验证:');

    if (window.namingTool) {
        try {
            const formData = window.namingTool.getFormData();
            if (formData) {
                console.log('  ✅ 表单数据获取成功');
                console.log('  姓氏:', formData.surname || '❌ 未填写');
                console.log('  性别:', formData.gender || '❌ 未选择');
                console.log('  出生日期:', formData.birthDate || '❌ 未填写');
                console.log('  出生时辰:', formData.birthTime || '未选择（可选）');
                console.log('  避忌字符:', formData.avoidChars.length + '个');
                console.log('  取名偏好:', formData.preferences.length + '个');
                console.log('');

                // 检查必填字段
                const requiredFields = [];
                if (!formData.surname) requiredFields.push('姓氏');
                if (!formData.gender) requiredFields.push('性别');
                if (!formData.birthDate) requiredFields.push('出生日期');

                if (requiredFields.length === 0) {
                    console.log('🎉 所有必填字段都已填写，可以开始生成名字！');
                } else {
                    console.log('⚠️ 以下必填字段需要填写:');
                    requiredFields.forEach(field => console.log('  - ' + field));
                }
            } else {
                console.log('  ❌ 表单数据获取失败');
            }
        } catch (error) {
            console.log('  ❌ 表单验证出错:', error.message);
        }
    } else {
        console.log('  ❌ 命名工具未加载，无法验证表单');
    }

    console.log('');

    // 检查AI功能状态
    console.log('🤖 AI功能状态:');
    if (window.aiUI) {
        console.log('  AI功能启用:', window.aiUI.isAIEnabled ? '✅ 已启用' : '❌ 未启用');

        const settings = JSON.parse(localStorage.getItem('aiSettings') || '{}');
        console.log('  API提供商:', settings.provider || '未配置');
        console.log('  API密钥:', settings.apiKey ? '✅ 已配置' : '❌ 未配置');
        console.log('  生成策略:', settings.strategy || '未配置');

        if (window.aiUI.isAIEnabled && !settings.apiKey) {
            console.log('  ⚠️  AI功能已启用但API密钥未配置');
        }
    } else {
        console.log('  ❌ AI界面未加载');
    }

    console.log('');
    console.log('💡 提示：');
    console.log('  - 确保所有必填字段都已填写');
    console.log('  - 性别必须选择男或女中的一个');
    console.log('  - 如果要使用AI功能，请先配置API密钥');
    console.log('  - 刷新页面可以解决大部分初始化问题');
}

// 自动表单填充测试
function fillTestForm() {
    console.log('🧪 自动填充测试表单...');

    const surname = document.getElementById('surname');
    const birthDate = document.getElementById('birthDate');
    const maleRadio = document.querySelector('input[name="gender"][value="male"]');

    if (surname) {
        surname.value = '张';
        console.log('✅ 姓氏已设置为: 张');
    }

    if (maleRadio) {
        maleRadio.checked = true;
        console.log('✅ 性别已设置为: 男');
    }

    if (birthDate) {
        birthDate.value = '2025-01-01';
        console.log('✅ 出生日期已设置为: 2025-01-01');
    }

    // 勾选一些偏好
    const traditionalCheck = document.querySelector('input[name="preferences"][value="traditional"]');
    const meaningfulCheck = document.querySelector('input[name="preferences"][value="meaningful"]');

    if (traditionalCheck) {
        traditionalCheck.checked = true;
        console.log('✅ 已勾选: 古韵经典');
    }

    if (meaningfulCheck) {
        meaningfulCheck.checked = true;
        console.log('✅ 已勾选: 寓意深远');
    }

    console.log('🎉 测试表单填充完成，现在可以点击生成按钮！');
}

// 测试表单提交
function testFormSubmit() {
    console.log('🚀 测试表单提交...');

    if (!window.namingTool) {
        console.log('❌ 命名工具未加载');
        return;
    }

    // 先填充测试数据
    fillTestForm();

    // 延迟执行提交测试
    setTimeout(() => {
        try {
            const formData = window.namingTool.getFormData();
            if (formData) {
                console.log('✅ 表单数据验证通过');
                console.log('表单数据:', formData);

                // 这里可以模拟调用生成方法
                console.log('🎯 准备调用生成名字方法...');
                // window.namingTool.generateNames();
            } else {
                console.log('❌ 表单数据验证失败');
            }
        } catch (error) {
            console.log('❌ 表单提交测试失败:', error.message);
        }
    }, 500);
}

// 导出到全局作用域
window.validateForm = validateForm;
window.fillTestForm = fillTestForm;
window.testFormSubmit = testFormSubmit;

console.log('🔧 表单验证工具已加载！');
console.log('💡 使用方法：');
console.log('  validateForm() - 验证表单状态');
console.log('  fillTestForm() - 填充测试数据');
console.log('  testFormSubmit() - 测试表单提交');
console.log('');
console.log('🎯 快速开始：执行 validateForm() 检查当前状态');