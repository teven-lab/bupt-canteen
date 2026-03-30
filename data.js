// 从 auth.js 中获取 supabase 实例
let supabaseInstance = null;
if (typeof window !== 'undefined' && window.Auth && window.Auth.supabase) {
    supabaseInstance = window.Auth.supabase;
}

const FoodData = {
    foods: [],
    categories: {
        rice: { name: '米饭', icon: '🍚' },
        noodle: { name: '面条', icon: '🍜' },
        baozi: { name: '包子', icon: '🥟' },
        drink: { name: '饮品', icon: '🥤' },
        snack: { name: '小食', icon: '小吃' }
    },

    loadFromServer: async function() {
        try {
            if (!supabaseInstance) {
                // 使用本地模拟数据
                this.foods = this.getMockFoods();
                return this.foods;
            }
            
            const { data, error } = await supabaseInstance
                .from('foods')
                .select('*')
                .order('id');
            
            if (error) {
                console.error('Error loading foods:', error);
                // 加载失败时使用模拟数据
                this.foods = this.getMockFoods();
                return this.foods;
            }
            
            this.foods = data || this.getMockFoods();
            return this.foods;
        } catch (e) {
            console.error('Failed to load foods:', e);
            this.foods = this.getMockFoods();
            return this.foods;
        }
    },

    getMockFoods: function() {
        return [
            { id: 1, name: '宫保鸡丁', price: 12.00, category: 'rice', description: '经典川菜，鸡肉与花生的完美搭配', image: '🍚', merchant: '第一食堂', rating: 4.5 },
            { id: 2, name: '鱼香肉丝', price: 10.00, category: 'rice', description: '酸甜可口，营养丰富', image: '🍚', merchant: '第一食堂', rating: 4.3 },
            { id: 3, name: '糖醋排骨', price: 15.00, category: 'rice', description: '外酥里嫩，酸甜适中', image: '🍚', merchant: '第二食堂', rating: 4.6 },
            { id: 4, name: '红烧肉', price: 18.00, category: 'rice', description: '肥而不腻，入口即化', image: '🍚', merchant: '第二食堂', rating: 4.7 },
            { id: 5, name: '牛肉面', price: 12.00, category: 'noodle', description: '劲道面条，香浓牛肉汤', image: '🍜', merchant: '第一食堂', rating: 4.4 },
            { id: 6, name: '酸辣粉', price: 8.00, category: 'noodle', description: '酸辣开胃，粉条劲道', image: '🍜', merchant: '第一食堂', rating: 4.2 },
            { id: 7, name: '炸酱面', price: 9.00, category: 'noodle', description: '传统北京风味，酱香浓郁', image: '🍜', merchant: '第二食堂', rating: 4.3 },
            { id: 8, name: '担担面', price: 10.00, category: 'noodle', description: '四川特色，麻辣鲜香', image: '🍜', merchant: '第二食堂', rating: 4.5 },
            { id: 9, name: '猪肉包子', price: 2.00, category: 'baozi', description: '皮薄馅大，鲜美多汁', image: '🥟', merchant: '早餐窗口', rating: 4.3 },
            { id: 10, name: '韭菜盒子', price: 3.00, category: 'baozi', description: '酥脆外皮，鲜香馅料', image: '🥟', merchant: '早餐窗口', rating: 4.2 },
            { id: 11, name: '小笼包', price: 8.00, category: 'baozi', description: '灌汤小笼，鲜嫩可口', image: '🥟', merchant: '第二食堂', rating: 4.5 },
            { id: 12, name: '烧麦', price: 4.00, category: 'baozi', description: '糯米烧麦，香气四溢', image: '🥟', merchant: '早餐窗口', rating: 4.1 },
            { id: 13, name: '可乐', price: 3.00, category: 'drink', description: '冰镇可乐，畅爽解渴', image: '🥤', merchant: '饮料窗口', rating: 4.0 },
            { id: 14, name: '豆浆', price: 2.00, category: 'drink', description: '新鲜豆浆，营养健康', image: '🥤', merchant: '早餐窗口', rating: 4.2 },
            { id: 15, name: '奶茶', price: 6.00, category: 'drink', description: '香浓奶茶，甜度适中', image: '🥤', merchant: '饮料窗口', rating: 4.3 },
            { id: 16, name: '酸梅汤', price: 3.00, category: 'drink', description: '酸甜解暑，生津止渴', image: '🥤', merchant: '饮料窗口', rating: 4.1 },
            { id: 17, name: '炸鸡排', price: 8.00, category: 'snack', description: '外酥里嫩，香气扑鼻', image: '🍗', merchant: '小吃窗口', rating: 4.4 },
            { id: 18, name: '烤肠', price: 3.00, category: 'snack', description: '香辣烤肠，美味可口', image: '🍗', merchant: '小吃窗口', rating: 4.0 },
            { id: 19, name: '薯条', price: 5.00, category: 'snack', description: '金黄酥脆，蘸酱美味', image: '🍗', merchant: '小吃窗口', rating: 4.2 },
            { id: 20, name: '爆米花', price: 6.00, category: 'snack', description: '香甜爆米花，观影必备', image: '🍗', merchant: '小吃窗口', rating: 4.1 }
        ];
    },

    getAllFoods: function() {
        return this.foods;
    },

    getFoodById: function(id) {
        return this.foods.find(food => food.id === id);
    },

    getFoodsByCategory: function(category) {
        if (category === 'all') return this.foods;
        return this.foods.filter(food => food.category === category);
    },

    searchFoods: function(keyword) {
        const lowerKeyword = keyword.toLowerCase();
        return this.foods.filter(food => 
            food.name.toLowerCase().includes(lowerKeyword) ||
            food.description.toLowerCase().includes(lowerKeyword)
        );
    },

    addFood: async function(food) {
        try {
            if (!supabaseInstance) {
                // 模拟添加菜品
                const newFood = {
                    id: Date.now(),
                    ...food
                };
                this.foods.push(newFood);
                return newFood;
            }
            
            const { data, error } = await supabaseInstance
                .from('foods')
                .insert([food])
                .select()
                .single();
            
            if (error) {
                console.error('Error adding food:', error);
                // 模拟添加
                const newFood = {
                    id: Date.now(),
                    ...food
                };
                this.foods.push(newFood);
                return newFood;
            }
            
            this.foods.push(data);
            return data;
        } catch (e) {
            console.error('Failed to add food:', e);
            // 模拟添加
            const newFood = {
                id: Date.now(),
                ...food
            };
            this.foods.push(newFood);
            return newFood;
        }
    },

    updateFood: async function(id, updates) {
        try {
            if (!supabaseInstance) {
                // 模拟更新
                const index = this.foods.findIndex(f => f.id === id);
                if (index !== -1) {
                    this.foods[index] = { ...this.foods[index], ...updates };
                    return this.foods[index];
                }
                return null;
            }
            
            const { data, error } = await supabaseInstance
                .from('foods')
                .update(updates)
                .eq('id', id)
                .select()
                .single();
            
            if (error) {
                console.error('Error updating food:', error);
                // 模拟更新
                const index = this.foods.findIndex(f => f.id === id);
                if (index !== -1) {
                    this.foods[index] = { ...this.foods[index], ...updates };
                    return this.foods[index];
                }
                return null;
            }
            
            const index = this.foods.findIndex(f => f.id === id);
            if (index !== -1) {
                this.foods[index] = data;
            }
            return data;
        } catch (e) {
            console.error('Failed to update food:', e);
            // 模拟更新
            const index = this.foods.findIndex(f => f.id === id);
            if (index !== -1) {
                this.foods[index] = { ...this.foods[index], ...updates };
                return this.foods[index];
            }
            return null;
        }
    },

    deleteFood: async function(id) {
        try {
            if (!supabaseInstance) {
                // 模拟删除
                this.foods = this.foods.filter(f => f.id !== id);
                return true;
            }
            
            const { error } = await supabaseInstance
                .from('foods')
                .delete()
                .eq('id', id);
            
            if (error) {
                console.error('Error deleting food:', error);
                // 模拟删除
                this.foods = this.foods.filter(f => f.id !== id);
                return true;
            }
            
            this.foods = this.foods.filter(f => f.id !== id);
            return true;
        } catch (e) {
            console.error('Failed to delete food:', e);
            // 模拟删除
            this.foods = this.foods.filter(f => f.id !== id);
            return true;
        }
    }
};

const OrderData = {
    orders: [],

    loadFromServer: async function(userId = null) {
        try {
            if (!supabaseInstance) {
                // 模拟订单数据
                this.orders = this.getMockOrders(userId);
                return this.orders;
            }
            
            let query = supabaseInstance
                .from('orders')
                .select(`
                    *,
                    items:order_items (*)
                `)
                .order('create_time', { ascending: false });
            
            if (userId) {
                query = query.eq('user_id', userId);
            }
            
            const { data, error } = await query;
            
            if (error) {
                console.error('Error loading orders:', error);
                // 加载失败时使用模拟数据
                this.orders = this.getMockOrders(userId);
                return this.orders;
            }
            
            this.orders = data || this.getMockOrders(userId);
            return this.orders;
        } catch (e) {
            console.error('Failed to load orders:', e);
            this.orders = this.getMockOrders(userId);
            return this.orders;
        }
    },

    getMockOrders: function(userId = null) {
        const mockOrders = [
            {
                id: 1,
                order_id: 'ORD1234567890',
                user_id: userId || 1,
                total: 25.00,
                status: 'completed',
                status_text: '已完成',
                create_time: new Date(Date.now() - 86400000).toISOString(),
                items: [
                    { food_id: 1, name: '宫保鸡丁', price: 12.00, qty: 1 },
                    { food_id: 13, name: '可乐', price: 3.00, qty: 1 }
                ]
            },
            {
                id: 2,
                order_id: 'ORD1234567891',
                user_id: userId || 1,
                total: 18.00,
                status: 'completed',
                status_text: '已完成',
                create_time: new Date(Date.now() - 172800000).toISOString(),
                items: [
                    { food_id: 5, name: '牛肉面', price: 12.00, qty: 1 },
                    { food_id: 17, name: '炸鸡排', price: 8.00, qty: 1 }
                ]
            }
        ];
        return userId ? mockOrders.filter(order => order.user_id === userId) : mockOrders;
    },

    createOrder: async function(items, total, userId) {
        try {
            if (!supabaseInstance) {
                // 模拟创建订单
                const orderId = 'ORD' + Date.now();
                const order = {
                    id: Date.now(),
                    order_id: orderId,
                    user_id: userId,
                    total: total,
                    status: 'pending',
                    status_text: '待处理',
                    create_time: new Date().toISOString(),
                    items: items.map(item => ({
                        food_id: item.id,
                        name: item.name,
                        price: item.price,
                        qty: item.qty
                    }))
                };
                this.orders.unshift(order);
                return order;
            }
            
            const orderId = 'ORD' + Date.now();
            
            const { data: orderData, error: orderError } = await supabaseInstance
                .from('orders')
                .insert([{
                    order_id: orderId,
                    user_id: userId,
                    total: total,
                    status: 'pending',
                    status_text: '待处理'
                }])
                .select()
                .single();
            
            if (orderError) {
                console.error('Error creating order:', orderError);
                // 模拟创建订单
                const order = {
                    id: Date.now(),
                    order_id: orderId,
                    user_id: userId,
                    total: total,
                    status: 'pending',
                    status_text: '待处理',
                    create_time: new Date().toISOString(),
                    items: items.map(item => ({
                        food_id: item.id,
                        name: item.name,
                        price: item.price,
                        qty: item.qty
                    }))
                };
                this.orders.unshift(order);
                return order;
            }
            
            const orderItems = items.map(item => ({
                order_id: orderId,
                food_id: item.id,
                name: item.name,
                price: item.price,
                qty: item.qty
            }));
            
            const { error: itemsError } = await supabaseInstance
                .from('order_items')
                .insert(orderItems);
            
            if (itemsError) {
                console.error('Error creating order items:', itemsError);
                // 模拟创建订单
                const order = {
                    ...orderData,
                    items: orderItems
                };
                this.orders.unshift(order);
                return order;
            }
            
            const order = {
                ...orderData,
                items: orderItems
            };
            
            this.orders.unshift(order);
            return order;
        } catch (e) {
            console.error('Failed to create order:', e);
            // 模拟创建订单
            const orderId = 'ORD' + Date.now();
            const order = {
                id: Date.now(),
                order_id: orderId,
                user_id: userId,
                total: total,
                status: 'pending',
                status_text: '待处理',
                create_time: new Date().toISOString(),
                items: items.map(item => ({
                    food_id: item.id,
                    name: item.name,
                    price: item.price,
                    qty: item.qty
                }))
            };
            this.orders.unshift(order);
            return order;
        }
    },

    getOrdersByUser: function(userId) {
        return this.orders.filter(order => order.user_id === userId);
    },

    getAllOrders: function() {
        return this.orders;
    },

    updateOrderStatus: async function(orderId, status) {
        try {
            if (!supabaseInstance) {
                // 模拟更新状态
                const index = this.orders.findIndex(o => o.order_id === orderId);
                if (index !== -1) {
                    const statusMap = {
                        'pending': '待处理',
                        'preparing': '制作中',
                        'ready': '待取餐',
                        'completed': '已完成'
                    };
                    this.orders[index].status = status;
                    this.orders[index].status_text = statusMap[status] || status;
                    return this.orders[index];
                }
                return null;
            }
            
            const statusMap = {
                'pending': '待处理',
                'preparing': '制作中',
                'ready': '待取餐',
                'completed': '已完成'
            };
            
            const { data, error } = await supabaseInstance
                .from('orders')
                .update({
                    status: status,
                    status_text: statusMap[status] || status
                })
                .eq('order_id', orderId)
                .select()
                .single();
            
            if (error) {
                console.error('Error updating order status:', error);
                // 模拟更新状态
                const index = this.orders.findIndex(o => o.order_id === orderId);
                if (index !== -1) {
                    this.orders[index].status = status;
                    this.orders[index].status_text = statusMap[status] || status;
                    return this.orders[index];
                }
                return null;
            }
            
            const index = this.orders.findIndex(o => o.order_id === orderId);
            if (index !== -1) {
                this.orders[index] = data;
            }
            return data;
        } catch (e) {
            console.error('Failed to update order status:', e);
            // 模拟更新状态
            const index = this.orders.findIndex(o => o.order_id === orderId);
            if (index !== -1) {
                const statusMap = {
                    'pending': '待处理',
                    'preparing': '制作中',
                    'ready': '待取餐',
                    'completed': '已完成'
                };
                this.orders[index].status = status;
                this.orders[index].status_text = statusMap[status] || status;
                return this.orders[index];
            }
            return null;
        }
    }
};
