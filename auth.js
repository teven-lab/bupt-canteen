// 确保 window 对象存在
if (typeof window === 'undefined') {
    var window = {};
}

const supabaseUrl = 'https://ptfvnehjqpsgfdkobjec.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB0ZnZuZWhqcXBzZ2Zka29iamVjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMwNTE4OTYsImV4cCI6MjA4ODYyNzg5Nn0.GzCIAIQRXobLFGu493VgnxtydFqkq_lfHEhzYPJaadY';
const { createClient } = window.supabase || {};
let supabaseClient = createClient ? createClient(supabaseUrl, supabaseKey) : null;

const Auth = {
    supabase: supabaseClient,
    currentUser: null,

    init: async function() {
        const session = localStorage.getItem('buptSession');
        if (session) {
            const sessionData = JSON.parse(session);
            try {
                const { data, error } = await supabaseClient
                    .from('users')
                    .select('*')
                    .eq('id', sessionData.userId)
                    .single();
                
                if (data && !error) {
                    this.currentUser = data;
                }
            } catch (e) {
                console.error('Failed to restore session:', e);
            }
        }
    },

    login: async function(username, password) {
        try {
            const { data, error } = await supabaseClient
                .from('users')
                .select('*')
                .eq('username', username)
                .eq('password', password)
                .single();
            
            if (data && !error) {
                this.currentUser = data;
                localStorage.setItem('buptSession', JSON.stringify({
                    userId: data.id,
                    loginTime: new Date().toISOString()
                }));
                return { success: true, user: data };
            }
            return { success: false, message: '用户名或密码错误' };
        } catch (e) {
            return { success: false, message: '网络错误' };
        }
    },

    register: async function(username, password, role) {
        try {
            const { data: existing } = await supabaseClient
                .from('users')
                .select('id')
                .eq('username', username)
                .single();
            
            if (existing) {
                return { success: false, message: '用户名已存在' };
            }

            const roleNames = {
                'student': '学生/教职工',
                'merchant': '食堂商户',
                'admin': '系统管理员'
            };

            const { data, error } = await supabaseClient
                .from('users')
                .insert([{
                    username: username,
                    password: password,
                    role: role,
                    role_name: roleNames[role] || role
                }])
                .select()
                .single();
            
            if (data && !error) {
                return { success: true, user: data };
            }
            return { success: false, message: '注册失败' };
        } catch (e) {
            return { success: false, message: '网络错误' };
        }
    },

    logout: function() {
        this.currentUser = null;
        localStorage.removeItem('buptSession');
    },

    isLoggedIn: function() {
        return this.currentUser !== null;
    },

    getCurrentUser: function() {
        return this.currentUser;
    },

    hasRole: function(role) {
        return this.currentUser && this.currentUser.role === role;
    },

    isAdmin: function() {
        return this.hasRole('admin');
    },

    isMerchant: function() {
        return this.hasRole('merchant');
    },

    isStudent: function() {
        return this.hasRole('student');
    },

    getAllUsers: async function() {
        const { data, error } = await supabaseClient
            .from('users')
            .select('*')
            .order('create_time', { ascending: false });
        
        if (error) {
            console.error('Error fetching users:', error);
            return [];
        }
        return data || [];
    },

    deleteUser: async function(userId) {
        if (this.currentUser && this.currentUser.id === userId) {
            return { success: false, message: '不能删除当前登录用户' };
        }
        
        const { error } = await supabaseClient
            .from('users')
            .delete()
            .eq('id', userId);
        
        if (error) {
            return { success: false, message: '删除失败' };
        }
        return { success: true };
    },

    getUserCount: async function() {
        const { count, error } = await supabaseClient
            .from('users')
            .select('*', { count: 'exact', head: true });
        
        if (error) {
            console.error('Error counting users:', error);
            return 0;
        }
        return count || 0;
    }
};

// 暴露 Auth 对象到全局
if (typeof window !== 'undefined') {
    window.Auth = Auth;
}
