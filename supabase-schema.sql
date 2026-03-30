-- 北邮食堂点餐系统数据库表结构

-- 启用 UUID 扩展
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 创建用户表
CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL,
    role_name VARCHAR(50),
    create_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 创建菜品表
CREATE TABLE IF NOT EXISTS foods (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    category VARCHAR(20) NOT NULL,
    description TEXT,
    image VARCHAR(255),
    merchant VARCHAR(100),
    rating DECIMAL(3, 2) DEFAULT 0
);

-- 创建订单表
CREATE TABLE IF NOT EXISTS orders (
    id BIGSERIAL PRIMARY KEY,
    order_id VARCHAR(50) UNIQUE NOT NULL,
    user_id BIGINT NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    status VARCHAR(20) NOT NULL,
    status_text VARCHAR(50),
    create_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 创建订单项表
CREATE TABLE IF NOT EXISTS order_items (
    id BIGSERIAL PRIMARY KEY,
    order_id VARCHAR(50) NOT NULL,
    food_id BIGINT,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    qty INTEGER NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_foods_category ON foods(category);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_order_id ON orders(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);

-- 插入初始用户数据
INSERT INTO users (username, password, role, role_name) VALUES
('admin', 'admin123', 'admin', '系统管理员'),
('merchant', 'merchant123', 'merchant', '食堂商户'),
('student', 'student123', 'student', '学生/教职工')
ON CONFLICT (username) DO NOTHING;

-- 插入初始菜品数据
INSERT INTO foods (name, price, category, description, image, merchant, rating) VALUES
-- 米饭系列
('红烧肉盖饭', 15.00, 'rice', '精选五花肉，慢炖入味，配上香喷喷的米饭，肥而不腻，入口即化。', '🍚', '食堂一楼', 4.8),
('宫保鸡丁饭', 13.00, 'rice', '经典川菜，鸡丁嫩滑，花生酥脆，微辣可口，下饭神器。', '🍚', '食堂一楼', 4.6),
('番茄炒蛋盖饭', 10.00, 'rice', '家常美味，番茄酸甜，鸡蛋嫩滑，简单却让人回味无穷。', '🍚', '食堂二楼', 4.5),
('鱼香肉丝饭', 14.00, 'rice', '酸甜微辣，肉丝嫩滑，配菜丰富，经典川味盖饭。', '🍚', '食堂一楼', 4.7),
-- 面条系列
('牛肉拉面', 16.00, 'noodle', '手工拉面，劲道爽滑，牛肉软烂入味，汤底浓郁鲜香。', '🍜', '面食窗口', 4.9),
('炸酱面', 12.00, 'noodle', '老北京风味，肉酱浓郁，面条劲道，配上黄瓜丝，清爽可口。', '🍜', '面食窗口', 4.6),
('重庆小面', 11.00, 'noodle', '麻辣鲜香，地道重庆风味，红油飘香，让人欲罢不能。', '🍜', '面食窗口', 4.7),
('西红柿鸡蛋面', 10.00, 'noodle', '清淡可口，营养丰富，酸甜的番茄配上嫩滑的鸡蛋。', '🍜', '面食窗口', 4.4),
-- 包子系列
('肉包子', 3.00, 'baozi', '皮薄馅大，肉质鲜美，汁水丰富，早餐首选。', '🥟', '早点窗口', 4.8),
('素菜包子', 2.00, 'baozi', '新鲜蔬菜馅，清淡健康，皮软馅香。', '🥟', '早点窗口', 4.5),
('豆沙包', 2.50, 'baozi', '红豆沙馅，甜而不腻，软糯香甜。', '🥟', '早点窗口', 4.6),
('小笼包', 8.00, 'baozi', '皮薄汁多，一口一个，鲜美无比，蘸醋更香。', '🥟', '早点窗口', 4.9),
-- 饮品系列
('珍珠奶茶', 8.00, 'drink', '香浓奶茶配上Q弹珍珠，甜蜜解渴。', '🥤', '饮品窗口', 4.7),
('柠檬水', 5.00, 'drink', '新鲜柠檬，清爽解腻，酸甜可口。', '🥤', '饮品窗口', 4.5),
('豆浆', 2.00, 'drink', '现磨豆浆，香浓醇厚，营养丰富。', '🥤', '早点窗口', 4.6),
('酸梅汤', 4.00, 'drink', '传统饮品，酸甜解暑，开胃消食。', '🥤', '饮品窗口', 4.4),
-- 小食系列
('炸鸡腿', 8.00, 'snack', '外酥里嫩，金黄诱人，香气四溢。', '🍗', '小吃窗口', 4.8),
('煎饺', 6.00, 'snack', '底脆皮软，馅料鲜美，蘸醋更香。', '🥟', '小吃窗口', 4.7),
('手抓饼', 6.00, 'snack', '层次分明，外酥里嫩，可加蛋加肠。', '🫓', '小吃窗口', 4.6),
('麻辣烫', 15.00, 'snack', '自选菜品，麻辣鲜香，冬日必备。', '🍲', '小吃窗口', 4.8)
ON CONFLICT DO NOTHING;

-- 创建 Row Level Security (RLS) 策略
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE foods ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- 允许所有操作（用于开发环境，生产环境需要更严格的策略）
CREATE POLICY "Allow all on users" ON users FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on foods" ON foods FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on orders" ON orders FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on order_items" ON order_items FOR ALL USING (true) WITH CHECK (true);
