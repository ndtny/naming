# API 文档

## 概述

中文取名神器的API文档，说明各个接口的使用方法。

## 基础信息

- **基础URL**: `https://api.chinese-naming.com/api`
- **版本**: v1
- **认证方式**: API Key

## 接口列表

### 1. 生成名字

**接口**: `POST /names/generate`

**请求参数**:
```json
{
  "surname": "张",
  "gender": "male",
  "birthDate": "2025-01-01",
  "birthTime": "zi",
  "preferences": ["traditional", "meaningful"],
  "avoidChars": ["死", "病"]
}
```

**响应示例**:
```json
{
  "success": true,
  "data": {
    "baziInfo": {
      "year": "甲辰",
      "month": "丁丑",
      "day": "戊午",
      "hour": "甲子",
      "elements": ["木", "土", "火", "土", "土", "火", "火", "水"]
    },
    "names": [
      {
        "name": "张伟豪",
        "pinyin": "Zhang Weihao",
        "meaning": "伟大豪迈，寓意气度不凡",
        "elements": ["火", "水"],
        "strokes": [11, 6, 14],
        "score": 95
      }
    ]
  }
}
```

### 2. 获取名字详情

**接口**: `GET /names/:name`

**响应示例**:
```json
{
  "success": true,
  "data": {
    "name": "张伟豪",
    "pinyin": "Zhang Weihao",
    "meaning": "伟大豪迈，寓意气度不凡",
    "elements": ["火", "水"],
    "strokes": [11, 6, 14],
    "score": 95,
    "analysis": {
      "wuxing": "五行配置合理",
      "bazi": "与生辰八字相合",
      "shuli": "笔画数理吉祥"
    }
  }
}
```

### 3. 保存偏好设置

**接口**: `POST /preferences`

**请求参数**:
```json
{
  "defaultPreferences": ["traditional", "meaningful"],
  "avoidChars": ["死", "病", "穷"],
  "favoriteNames": ["张伟豪", "张文博"]
}
```

### 4. 获取偏好设置

**接口**: `GET /preferences`

**响应示例**:
```json
{
  "success": true,
  "data": {
    "defaultPreferences": ["traditional", "meaningful"],
    "avoidChars": ["死", "病", "穷"],
    "favoriteNames": ["张伟豪", "张文博"]
  }
}
```

## 错误码说明

| 错误码 | 说明 |
|--------|------|
| 400 | 请求参数错误 |
| 401 | 未授权访问 |
| 429 | 请求过于频繁 |
| 500 | 服务器内部错误 |

## 使用示例

### JavaScript示例

```javascript
const response = await fetch('https://api.chinese-naming.com/api/names/generate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_API_KEY'
  },
  body: JSON.stringify({
    surname: '张',
    gender: 'male',
    birthDate: '2025-01-01',
    preferences: ['traditional']
  })
});

const result = await response.json();
console.log(result.data.names);
```

### Python示例

```python
import requests

url = 'https://api.chinese-naming.com/api/names/generate'
headers = {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_API_KEY'
}
data = {
    'surname': '张',
    'gender': 'male',
    'birthDate': '2025-01-01',
    'preferences': ['traditional']
}

response = requests.post(url, json=data, headers=headers)
result = response.json()
print(result['data']['names'])
```