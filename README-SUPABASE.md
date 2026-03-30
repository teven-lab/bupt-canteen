# 北邮食堂点餐系统 - Supabase 集成指南

## 📋 项目信息

- **项目名称**: 北邮食堂点餐系统
- **Supabase URL**: https://ptfvnehjqpsgfdkobjec.supabase.co
- **数据库类型**: PostgreSQL (通过 Supabase)

## 🗄️ 数据库表结构

### 1. users 表
用户信息表

| 字段名 | 类型 | 说明 |
|--------|------|------|
| id | BIGSERIAL | 主键，自增 |
| username | VARCHAR(50) | 用户名，唯一 |
| password | VARCHAR(255) | 密码 |
| role | VARCHAR(20) | 角色 (admin/merchant/student) |
| role_name | VARCHAR(50) | 角色名称 |
| create_time | TIMESTAMP | 创建时间 |

### 2. foods 表
菜品信息表

| 字段名 | 类型 | 说明 |
|--------|------|------|
| id | BIGSERIAL | 主键，自增 |
| name | VARCHAR(100) | 菜品名称 |
| price | DECIMAL(10,2) | 价格 |
| category | VARCHAR(20) | 分类 (rice/noodle/baozi/drink/snack) |
| description | TEXT | 描述 |
| image | VARCHAR(255) | 图片/图标 |
| merchant | VARCHAR(100) | 商户/窗口 |
| rating | DECIMAL(3,2) | 评分 |

### 3. orders 表
订单表

| 字段名 | 类型 | 说明 |
|--------|------|------|
| id | BIGSERIAL | 主键，自增 |
| order_id | VARCHAR(50) | 订单号，唯一 |
| user_id | BIGINT | 用户ID，外键 |
| total | DECIMAL(10,2) | 总金额 |
| status | VARCHAR(20) | 状态 (pending/preparing/ready/completed) |
| status_text | VARCHAR(50) | 状态文本 |
| create_time | TIMESTAMP | 创建时间 |

### 4. order_items 表
订单项表

| 字段名 | 类型 | 说明 |
|--------|------|------|
| id | BIGSERIAL | 主键，自增 |
| order_id | VARCHAR(50) | 订单号，外键 |
| food_id | BIGINT | 菜品ID |
| name | VARCHAR(100) | 菜品名称 |
| price | DECIMAL(10,2) | 单价 |
| qty | INTEGER | 数量 |

## 🚀 快速开始

### 1. 在 Supabase 中创建表

1. 登录 Supabase Dashboard: https://supfvnehjqpsgfdkobjec.supabase.co
2. 进入 SQL Editor
3. 复制并执行 `supabase-schema.sql` 文件中的 SQL 语句

### 2. 配置前端

前端已配置好 Supabase 连接信息：
- URL: https://ptfvnehjqpsgfdkobjec.supabase.co
- Anon Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB0ZnZuZWhqcXBzZ2Zka29iamVjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMwNTE4OTYsImV4cCI6MjA4ODYyNzg5Nn0.GzCIAIQRXobLFGu493VgnxtydFqkq_lfHEhzYPJaadY

### 3. 运行前端

```bash
# 使用 Python 启动本地服务器
python -m http.server 8080
```

然后访问: http://localhost:8080

## 👥 预置账户

| 用户名 | 密码 | 角色 |
|--------|------|------|
| admin | admin123 | 系统管理员 |
| merchant | merchant123 | 食堂商户 |
| student | student123 | 学生/教职工 |

## 📦 预置菜品

系统已预置 20 种菜品，分为 5 大类：

### 🍚 米饭系列 (4种)
- 红烧肉盖饭 - ¥15.00
- 宫保鸡丁饭 - ¥13.00
- 番茄炒蛋盖饭 - ¥10.00
- 鱼香肉丝饭 - ¥14.00

### 🍜 面条系列 (4种)
- 牛肉拉面 - ¥16.00
- 炸酱面 - ¥12.00
- 重庆小面 - ¥11.00
- 西红柿鸡蛋面 - ¥10.00

### 🥟 包子系列 (4种)
- 肉包子 - ¥3.00
- 素菜包子 - ¥2.00
- 豆沙包 - ¥2.50
- 小笼包 - ¥8.00

### 🥤 饮品系列 (4种)
- 珍珠奶茶 - ¥8.00
- 柠檬水 - ¥5.00
- 豆浆 - ¥2.00
- 酸梅汤 - ¥4.00

### 🍗 小食系列 (4种)
- 炸鸡腿 - ¥8.00
- 煎饺 - ¥6.00
- 手抓饼 - ¥6.00
- 麻辣烫 - ¥15.00

## 🔧 技术栈

### 前端
- HTML5 + CSS3
- JavaScript (ES6+)
- Supabase JS Client v2

### 后端
- Supabase (PostgreSQL 数据库)
- RESTful API (通过 Supabase)

### 数据库
- PostgreSQL (托管在 Supabase)

## 📝 API 说明

### 用户认证
- `POST /auth/login` - 用户登录
- `POST /auth/register` - 用户注册
- `GET /auth/users` - 获取所有用户
- `DELETE /auth/users/{id}` - 删除用户
- `GET /auth/users/count` - 获取用户总数

### 菜品管理
- `GET /foods` - 获取所有菜品
- `GET /foods/{id}` - 获取单个菜品
- `GET /foods/category/{category}` - 按分类获取菜品
- `GET /foods/search?keyword=xxx` - 搜索菜品
- `POST /foods` - 添加菜品
- `PUT /foods/{id}` - 更新菜品
- `DELETE /foods/{id}` - 删除菜品

### 订单管理
- `POST /orders/user/{userId}` - 创建订单
- `GET /orders/user/{userId}` - 获取用户订单
- `GET /orders` - 获取所有订单
- `PUT /orders/{orderId}/status` - 更新订单状态

## 🔐 安全说明

当前配置为开发环境，Row Level Security (RLS) 策略允许所有操作。

**生产环境建议**:
1. 启用更严格的 RLS 策略
2. 使用 Supabase Auth 进行身份验证
3. 密码加密存储
4. 添加 API 速率限制

## 📄 文件说明

- `index.html` - 主页面
- `styles.css` - 样式文件
- `auth.js` - 用户认证模块 (Supabase)
- `data.js` - 数据访问模块 (Supabase)
- `app.js` - 核心业务逻辑
- `supabase-config.js` - Supabase 配置
- `supabase-schema.sql` - 数据库表结构 SQL

## 🎯 功能特性

✅ 用户注册/登录
✅ 菜品浏览与搜索
✅ 按分类筛选菜品
✅ 购物车功能
✅ 订单创建与管理
✅ 订单状态追踪
✅ 商户菜品管理
✅ 管理员用户管理
✅ 响应式设计
✅ 数据持久化 (Supabase)

## 📞 支持

如有问题，请检查：
1. Supabase 项目是否正常运行
2. 数据库表是否已创建
3. Anon Key 是否正确
4. 浏览器控制台是否有错误信息
