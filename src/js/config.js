// 应用配置文件
var APP_CONFIG = {
  // 应用信息
  APP_NAME: '雅韵',
  APP_VERSION: '2.0.0',
  APP_DESCRIPTION: '专业的中文取名工具，结合生辰八字、五行理论、笔画数理，支持AI智能起名',

  // API配置
  API_BASE_URL: 'http://localhost:3001/api',

  // 本地存储键名
  STORAGE_KEYS: {
    USER_PREFERENCES: 'naming_user_preferences',
    RECENT_NAMES: 'naming_recent_names',
    FAVORITE_NAMES: 'naming_favorite_names'
  },

  // 默认配置
  DEFAULT_CONFIG: {
    NAMES_PER_GENERATION: 12,
    MAX_RECENT_NAMES: 50,
    MAX_FAVORITE_NAMES: 100,
    AUTO_SAVE_INTERVAL: 30000 // 30秒
  },

  // 错误消息
  ERROR_MESSAGES: {
    NETWORK_ERROR: '网络连接失败，请检查网络设置',
    INVALID_INPUT: '输入信息不完整，请检查必填项',
    GENERATION_FAILED: '名字生成失败，请重试',
    STORAGE_ERROR: '本地存储访问失败'
  },

  // 成功消息
  SUCCESS_MESSAGES: {
    NAME_GENERATED: '名字生成成功！',
    NAME_SAVED: '名字已保存',
    NAME_COPIED: '名字已复制到剪贴板'
  }
};