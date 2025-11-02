@echo off
chcp 65001 >nul
title 中文取名神器 - AI智能起名

echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                    中文取名神器 - AI智能起名                    ║
echo ║              Traditional Chinese Naming Tool                ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

echo 🎯 正在启动中文取名神器...
echo 📝 项目信息：
echo    • 版本: v1.0.0
echo    • 特性: AI智能取名 + 传统算法
echo    • API: 百度千帆DeepSeek模型
echo    • 界面: 古风设计，响应式布局
echo.

echo 🚀 检查运行环境...
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 错误: 未找到Node.js，请先安装Node.js
    echo 💡 下载地址: https://nodejs.org/
    pause
    exit /b 1
)

where npm >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 错误: 未找到npm，请检查Node.js安装
    pause
    exit /b 1
)

echo ✅ Node.js环境检查通过
echo.

echo 📦 检查项目依赖...
if not exist node_modules (
    echo 📥 正在安装依赖包，请稍候...
    npm install
    if %errorlevel% neq 0 (
        echo ❌ 依赖安装失败，请检查网络连接
        pause
        exit /b 1
    )
    echo ✅ 依赖安装完成
) else (
    echo ✅ 依赖包已就绪
)
echo.

echo 🌐 启动开发服务器...
echo 📍 服务地址: http://127.0.0.1:3000
echo 📍 备用地址: http://localhost:3000
echo 🎨 界面特色:
echo    • 古风设计，诗意界面
echo    • AI智能取名，融合传统文化
echo    • 生辰八字分析，五行平衡
echo    • 响应式设计，支持多设备
echo.
echo 🎯 使用说明:
echo    1. 填写姓氏、性别、出生日期
echo    2. 选择取名偏好（古韵/时尚/诗词/寓意）
echo    3. 点击"AI智能取名"生成名字
echo    4. 查看名字详情和文化解析
echo.
echo 💡 开发者工具:
echo    • 在浏览器控制台运行 testFullNamingFlow() 测试API
echo    • 运行 testQianfanAPI() 测试千帆连接
echo.
echo ⏹️  按 Ctrl+C 停止服务器
echo ═══════════════════════════════════════════════════════════════
echo.

:: 启动服务器
npm run dev

echo.
echo 👋 服务器已停止
pause