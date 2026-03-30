const App = {
    cart: [],
    currentPage: 'home',
    currentCategory: 'all',

    init: async function() {
        await Auth.init();
        await FoodData.loadFromServer();
        this.bindEvents();
        this.updateUI();
        this.renderFoods();
    },

    bindEvents: function() {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.dataset.page;
                this.navigateTo(page);
            });
        });

        document.getElementById('loginBtn').addEventListener('click', () => {
            this.showModal('loginModal');
        });

        document.getElementById('registerBtn').addEventListener('click', () => {
            this.showModal('registerModal');
        });

        document.getElementById('logoutBtn').addEventListener('click', () => {
            this.logout();
        });

        document.querySelectorAll('.close-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const modalId = btn.dataset.modal;
                this.hideModal(modalId);
            });
        });

        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        document.getElementById('registerForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });

        document.getElementById('startOrderBtn').addEventListener('click', () => {
            this.navigateTo('menu');
        });

        document.getElementById('searchBtn').addEventListener('click', () => {
            this.handleSearch();
        });

        document.getElementById('searchInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSearch();
            }
        });

        document.querySelectorAll('.category-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                const category = tab.dataset.category;
                this.filterByCategory(category);
            });
        });

        document.getElementById('cartToggle').addEventListener('click', () => {
            document.getElementById('cartBody').classList.toggle('show');
        });

        document.getElementById('checkoutBtn').addEventListener('click', () => {
            this.checkout();
        });

        document.getElementById('addFoodBtn').addEventListener('click', () => {
            this.showModal('addFoodModal');
        });

        document.getElementById('addFoodForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleAddFood();
        });

        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.hideModal(modal.id);
                }
            });
        });
    },

    navigateTo: function(page) {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        
        const pageElement = document.getElementById(page + 'Page');
        const navLink = document.querySelector(`.nav-link[data-page="${page}"]`);
        
        if (pageElement) {
            pageElement.classList.add('active');
        }
        if (navLink) {
            navLink.classList.add('active');
        }
        
        this.currentPage = page;

        if (page === 'orders') {
            this.renderOrders();
        } else if (page === 'merchant') {
            this.renderMerchantFoods();
        } else if (page === 'admin') {
            this.renderAdminPage();
        }
    },

    showModal: function(modalId) {
        document.getElementById(modalId).classList.add('show');
    },

    hideModal: function(modalId) {
        document.getElementById(modalId).classList.remove('show');
    },

    handleLogin: async function() {
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;
        
        const result = await Auth.login(username, password);
        
        if (result.success) {
            this.hideModal('loginModal');
            this.updateUI();
            document.getElementById('loginForm').reset();
            this.showMessage('登录成功！', 'success');
        } else {
            this.showMessage(result.message, 'error');
        }
    },

    handleRegister: async function() {
        const username = document.getElementById('regUsername').value;
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('regConfirmPassword').value;
        const role = document.getElementById('regRole').value;
        
        if (password !== confirmPassword) {
            this.showMessage('两次密码输入不一致', 'error');
            return;
        }
        
        const result = await Auth.register(username, password, role);
        
        if (result.success) {
            this.hideModal('registerModal');
            document.getElementById('registerForm').reset();
            this.showMessage('注册成功，请登录！', 'success');
            this.showModal('loginModal');
        } else {
            this.showMessage(result.message, 'error');
        }
    },

    logout: function() {
        Auth.logout();
        this.cart = [];
        this.updateCartUI();
        this.updateUI();
        this.navigateTo('home');
        this.showMessage('已退出登录', 'success');
    },

    updateUI: function() {
        const loginArea = document.getElementById('loginArea');
        const userInfo = document.getElementById('userInfo');
        const merchantLink = document.getElementById('merchantLink');
        const adminLink = document.getElementById('adminLink');
        
        if (Auth.isLoggedIn()) {
            const user = Auth.getCurrentUser();
            loginArea.style.display = 'none';
            userInfo.style.display = 'flex';
            userInfo.style.alignItems = 'center';
            userInfo.style.gap = '10px';
            document.getElementById('userName').textContent = user.username;
            document.getElementById('userRole').textContent = user.roleName;
            
            if (Auth.isMerchant()) {
                merchantLink.style.display = 'inline-block';
            } else {
                merchantLink.style.display = 'none';
            }
            
            if (Auth.isAdmin()) {
                adminLink.style.display = 'inline-block';
            } else {
                adminLink.style.display = 'none';
            }
        } else {
            loginArea.style.display = 'flex';
            userInfo.style.display = 'none';
            merchantLink.style.display = 'none';
            adminLink.style.display = 'none';
        }
    },

    renderFoods: function(foods = null) {
        const foodGrid = document.getElementById('foodGrid');
        const displayFoods = foods || FoodData.getFoodsByCategory(this.currentCategory);
        
        foodGrid.innerHTML = displayFoods.map(food => `
            <div class="food-card" data-id="${food.id}">
                <div class="food-image">${food.image}</div>
                <div class="food-info">
                    <h3 class="food-name">${food.name}</h3>
                    <p class="food-desc">${food.description}</p>
                    <div class="food-footer">
                        <span class="food-price">¥${food.price.toFixed(2)}</span>
                        <span class="food-category">${FoodData.categories[food.category]?.name || food.category}</span>
                    </div>
                </div>
            </div>
        `).join('');

        foodGrid.querySelectorAll('.food-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = parseInt(card.dataset.id);
                this.showFoodDetail(id);
            });
        });
    },

    showFoodDetail: function(id) {
        const food = FoodData.getFoodById(id);
        if (!food) return;

        const content = document.getElementById('foodDetailContent');
        content.innerHTML = `
            <div class="food-detail-image">${food.image}</div>
            <div class="food-detail-info">
                <h3>${food.name}</h3>
                <p class="food-detail-price">¥${food.price.toFixed(2)}</p>
                <p class="food-detail-desc">${food.description}</p>
                <p><strong>窗口：</strong>${food.merchant}</p>
                <p><strong>评分：</strong>⭐ ${food.rating}</p>
                <div class="add-to-cart-section">
                    <div class="qty-selector">
                        <button class="qty-btn" id="detailQtyMinus">-</button>
                        <input type="number" id="detailQty" value="1" min="1" max="99">
                        <button class="qty-btn" id="detailQtyPlus">+</button>
                    </div>
                    <button class="btn btn-primary" id="addToCartBtn">加入购物车</button>
                </div>
            </div>
        `;

        const qtyInput = document.getElementById('detailQty');
        document.getElementById('detailQtyMinus').addEventListener('click', () => {
            let val = parseInt(qtyInput.value);
            if (val > 1) qtyInput.value = val - 1;
        });
        document.getElementById('detailQtyPlus').addEventListener('click', () => {
            let val = parseInt(qtyInput.value);
            if (val < 99) qtyInput.value = val + 1;
        });

        document.getElementById('addToCartBtn').addEventListener('click', () => {
            const qty = parseInt(qtyInput.value);
            this.addToCart(food, qty);
            this.hideModal('foodDetailModal');
        });

        this.showModal('foodDetailModal');
    },

    handleSearch: function() {
        const keyword = document.getElementById('searchInput').value.trim();
        if (keyword) {
            const results = FoodData.searchFoods(keyword);
            this.renderFoods(results);
            this.navigateTo('menu');
        }
    },

    filterByCategory: function(category) {
        this.currentCategory = category;
        document.querySelectorAll('.category-tab').forEach(tab => {
            tab.classList.remove('active');
            if (tab.dataset.category === category) {
                tab.classList.add('active');
            }
        });
        this.renderFoods();
    },

    addToCart: function(food, qty = 1) {
        const existingItem = this.cart.find(item => item.id === food.id);
        
        if (existingItem) {
            existingItem.qty += qty;
        } else {
            this.cart.push({
                id: food.id,
                name: food.name,
                price: food.price,
                qty: qty
            });
        }
        
        this.updateCartUI();
        this.showMessage(`已添加 ${food.name} x${qty}`, 'success');
    },

    updateCartUI: function() {
        const cartCount = document.getElementById('cartCount');
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        
        const totalQty = this.cart.reduce((sum, item) => sum + item.qty, 0);
        const totalPrice = this.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
        
        cartCount.textContent = totalQty;
        cartTotal.textContent = '¥' + totalPrice.toFixed(2);
        
        if (this.cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-message">购物车为空</p>';
        } else {
            cartItems.innerHTML = this.cart.map(item => `
                <div class="cart-item">
                    <span class="cart-item-name">${item.name}</span>
                    <div class="cart-item-qty">
                        <button class="qty-btn" data-action="decrease" data-id="${item.id}">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" data-action="increase" data-id="${item.id}">+</button>
                    </div>
                    <span class="cart-item-price">¥${(item.price * item.qty).toFixed(2)}</span>
                </div>
            `).join('');

            cartItems.querySelectorAll('.qty-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = parseInt(btn.dataset.id);
                    const action = btn.dataset.action;
                    this.updateCartItem(id, action);
                });
            });
        }
    },

    updateCartItem: function(id, action) {
        const item = this.cart.find(i => i.id === id);
        if (!item) return;

        if (action === 'increase') {
            item.qty++;
        } else if (action === 'decrease') {
            item.qty--;
            if (item.qty <= 0) {
                this.cart = this.cart.filter(i => i.id !== id);
            }
        }
        
        this.updateCartUI();
    },

    checkout: async function() {
        if (!Auth.isLoggedIn()) {
            this.showMessage('请先登录', 'error');
            this.showModal('loginModal');
            return;
        }

        if (this.cart.length === 0) {
            this.showMessage('购物车为空', 'error');
            return;
        }

        const total = this.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
        const order = await OrderData.createOrder(this.cart, total, Auth.getCurrentUser().id);
        
        if (order) {
            this.cart = [];
            this.updateCartUI();
            document.getElementById('cartBody').classList.remove('show');
            
            this.showMessage('下单成功！订单号：' + order.orderId, 'success');
            this.navigateTo('orders');
        } else {
            this.showMessage('下单失败，请重试', 'error');
        }
    },

    renderOrders: async function() {
        const ordersList = document.getElementById('ordersList');
        
        if (!Auth.isLoggedIn()) {
            ordersList.innerHTML = '<p class="empty-message">请先登录查看订单</p>';
            return;
        }

        await OrderData.loadFromServer(Auth.getCurrentUser().id);
        const orders = OrderData.getOrdersByUser(Auth.getCurrentUser().id);
        
        if (orders.length === 0) {
            ordersList.innerHTML = '<p class="empty-message">暂无订单记录</p>';
            return;
        }

        ordersList.innerHTML = orders.map(order => `
            <div class="order-card">
                <div class="order-header">
                    <span class="order-id">订单号：${order.orderId}</span>
                    <span class="order-status status-${order.status}">${order.statusText}</span>
                </div>
                <div class="order-items">
                    ${order.items.map(item => `
                        <div class="order-item">
                            <span>${item.name} x${item.qty}</span>
                            <span>¥${(item.price * item.qty).toFixed(2)}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="order-total">
                    总计：¥${order.total.toFixed(2)}
                </div>
                <p style="color: #666; font-size: 0.9rem; margin-top: 10px;">
                    下单时间：${order.createTime}
                </p>
            </div>
        `).join('');
    },

    renderMerchantFoods: async function() {
        if (!Auth.isMerchant()) {
            document.getElementById('merchantFoodList').innerHTML = '<p class="empty-message">无权限访问</p>';
            return;
        }

        await FoodData.loadFromServer();
        const foods = FoodData.getAllFoods();
        const foodGrid = document.getElementById('merchantFoodList');
        
        foodGrid.innerHTML = foods.map(food => `
            <div class="food-card">
                <div class="food-image">${food.image}</div>
                <div class="food-info">
                    <h3 class="food-name">${food.name}</h3>
                    <p class="food-desc">${food.description}</p>
                    <div class="food-footer">
                        <span class="food-price">¥${food.price.toFixed(2)}</span>
                        <button class="btn btn-danger btn-sm" data-id="${food.id}" data-action="delete">删除</button>
                    </div>
                </div>
            </div>
        `).join('');

        foodGrid.querySelectorAll('[data-action="delete"]').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                e.stopPropagation();
                const id = parseInt(btn.dataset.id);
                if (confirm('确定删除此菜品？')) {
                    const success = await FoodData.deleteFood(id);
                    if (success) {
                        this.renderMerchantFoods();
                        this.showMessage('删除成功', 'success');
                    } else {
                        this.showMessage('删除失败', 'error');
                    }
                }
            });
        });
    },

    handleAddFood: async function() {
        const name = document.getElementById('foodName').value;
        const price = parseFloat(document.getElementById('foodPrice').value);
        const category = document.getElementById('foodCategory').value;
        const description = document.getElementById('foodDesc').value;
        const image = document.getElementById('foodImage').value || '🍽️';

        const icons = {
            'rice': '🍚',
            'noodle': '🍜',
            'baozi': '🥟',
            'drink': '🥤',
            'snack': '🍗'
        };

        const newFood = {
            name: name,
            price: price,
            category: category,
            description: description,
            image: icons[category] || image,
            merchant: '食堂窗口'
        };

        const result = await FoodData.addFood(newFood);
        if (result) {
            this.hideModal('addFoodModal');
            document.getElementById('addFoodForm').reset();
            this.renderMerchantFoods();
            this.showMessage('菜品添加成功', 'success');
        } else {
            this.showMessage('添加失败', 'error');
        }
    },

    renderAdminPage: async function() {
        if (!Auth.isAdmin()) {
            return;
        }

        const userCount = await Auth.getUserCount();
        document.getElementById('totalUsers').textContent = userCount;
        document.getElementById('totalFoods').textContent = FoodData.getAllFoods().length;
        document.getElementById('totalOrders').textContent = OrderData.getAllOrders().length;

        const userList = document.getElementById('userManageList');
        const users = await Auth.getAllUsers();
        
        userList.innerHTML = users.map(user => `
            <div class="user-item">
                <div class="user-info">
                    <div class="user-avatar">${user.username.charAt(0).toUpperCase()}</div>
                    <div class="user-details">
                        <h4>${user.username}</h4>
                        <span>${user.roleName} | 注册时间：${user.createTime}</span>
                    </div>
                </div>
                ${user.id !== Auth.getCurrentUser().id ? 
                    `<button class="btn btn-danger" data-id="${user.id}" data-action="deleteUser">删除</button>` : 
                    ''}
            </div>
        `).join('');

        userList.querySelectorAll('[data-action="deleteUser"]').forEach(btn => {
            btn.addEventListener('click', async () => {
                const id = parseInt(btn.dataset.id);
                if (confirm('确定删除此用户？')) {
                    const result = await Auth.deleteUser(id);
                    if (result.success) {
                        this.renderAdminPage();
                        this.showMessage('用户已删除', 'success');
                    } else {
                        this.showMessage(result.message, 'error');
                    }
                }
            });
        });
    },

    showMessage: function(message, type = 'info') {
        const existingMsg = document.querySelector('.toast-message');
        if (existingMsg) {
            existingMsg.remove();
        }

        const toast = document.createElement('div');
        toast.className = 'toast-message';
        toast.style.cssText = `
            position: fixed;
            top: 100px;
            left: 50%;
            transform: translateX(-50%);
            padding: 15px 30px;
            border-radius: 10px;
            color: white;
            font-weight: 500;
            z-index: 3000;
            animation: slideDown 0.3s ease;
            ${type === 'success' ? 'background: #27ae60;' : 'background: #e74c3c;'}
        `;
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'slideUp 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }
};

const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from { opacity: 0; transform: translateX(-50%) translateY(-20px); }
        to { opacity: 1; transform: translateX(-50%) translateY(0); }
    }
    @keyframes slideUp {
        from { opacity: 1; transform: translateX(-50%) translateY(0); }
        to { opacity: 0; transform: translateX(-50%) translateY(-20px); }
    }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
