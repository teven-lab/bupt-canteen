package com.bupt.canteen.config;

import com.bupt.canteen.entity.Food;
import com.bupt.canteen.entity.User;
import com.bupt.canteen.repository.FoodRepository;
import com.bupt.canteen.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.util.HashMap;
import java.util.Map;

@Component
public class DataInitializer implements CommandLineRunner {
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private FoodRepository foodRepository;

    private static final Map<String, String> ROLE_NAMES = new HashMap<>();
    static {
        ROLE_NAMES.put("student", "学生/教职工");
        ROLE_NAMES.put("merchant", "食堂商户");
        ROLE_NAMES.put("admin", "系统管理员");
    }

    private static final Map<String, String> CATEGORY_ICONS = new HashMap<>();
    static {
        CATEGORY_ICONS.put("rice", "🍚");
        CATEGORY_ICONS.put("noodle", "🍜");
        CATEGORY_ICONS.put("baozi", "🥟");
        CATEGORY_ICONS.put("drink", "🥤");
        CATEGORY_ICONS.put("snack", "🍗");
    }

    @Override
    public void run(String... args) {
        initUsers();
        initFoods();
    }

    private void initUsers() {
        if (userRepository.count() == 0) {
            createUser("admin", "admin123", "admin");
            createUser("merchant", "merchant123", "merchant");
            createUser("student", "student123", "student");
        }
    }

    private void createUser(String username, String password, String role) {
        User user = new User();
        user.setUsername(username);
        user.setPassword(password);
        user.setRole(role);
        user.setRoleName(ROLE_NAMES.get(role));
        userRepository.save(user);
    }

    private void initFoods() {
        if (foodRepository.count() == 0) {
            addFood("红烧肉盖饭", 15.00, "rice", "精选五花肉，慢炖入味，配上香喷喷的米饭，肥而不腻，入口即化。", "食堂一楼", 4.8);
            addFood("宫保鸡丁饭", 13.00, "rice", "经典川菜，鸡丁嫩滑，花生酥脆，微辣可口，下饭神器。", "食堂一楼", 4.6);
            addFood("番茄炒蛋盖饭", 10.00, "rice", "家常美味，番茄酸甜，鸡蛋嫩滑，简单却让人回味无穷。", "食堂二楼", 4.5);
            addFood("鱼香肉丝饭", 14.00, "rice", "酸甜微辣，肉丝嫩滑，配菜丰富，经典川味盖饭。", "食堂一楼", 4.7);
            
            addFood("牛肉拉面", 16.00, "noodle", "手工拉面，劲道爽滑，牛肉软烂入味，汤底浓郁鲜香。", "面食窗口", 4.9);
            addFood("炸酱面", 12.00, "noodle", "老北京风味，肉酱浓郁，面条劲道，配上黄瓜丝，清爽可口。", "面食窗口", 4.6);
            addFood("重庆小面", 11.00, "noodle", "麻辣鲜香，地道重庆风味，红油飘香，让人欲罢不能。", "面食窗口", 4.7);
            addFood("西红柿鸡蛋面", 10.00, "noodle", "清淡可口，营养丰富，酸甜的番茄配上嫩滑的鸡蛋。", "面食窗口", 4.4);
            
            addFood("肉包子", 3.00, "baozi", "皮薄馅大，肉质鲜美，汁水丰富，早餐首选。", "早点窗口", 4.8);
            addFood("素菜包子", 2.00, "baozi", "新鲜蔬菜馅，清淡健康，皮软馅香。", "早点窗口", 4.5);
            addFood("豆沙包", 2.50, "baozi", "红豆沙馅，甜而不腻，软糯香甜。", "早点窗口", 4.6);
            addFood("小笼包", 8.00, "baozi", "皮薄汁多，一口一个，鲜美无比，蘸醋更香。", "早点窗口", 4.9);
            
            addFood("珍珠奶茶", 8.00, "drink", "香浓奶茶配上Q弹珍珠，甜蜜解渴。", "饮品窗口", 4.7);
            addFood("柠檬水", 5.00, "drink", "新鲜柠檬，清爽解腻，酸甜可口。", "饮品窗口", 4.5);
            addFood("豆浆", 2.00, "drink", "现磨豆浆，香浓醇厚，营养丰富。", "早点窗口", 4.6);
            addFood("酸梅汤", 4.00, "drink", "传统饮品，酸甜解暑，开胃消食。", "饮品窗口", 4.4);
            
            addFood("炸鸡腿", 8.00, "snack", "外酥里嫩，金黄诱人，香气四溢。", "小吃窗口", 4.8);
            addFood("煎饺", 6.00, "snack", "底脆皮软，馅料鲜美，蘸醋更香。", "小吃窗口", 4.7);
            addFood("手抓饼", 6.00, "snack", "层次分明，外酥里嫩，可加蛋加肠。", "小吃窗口", 4.6);
            addFood("麻辣烫", 15.00, "snack", "自选菜品，麻辣鲜香，冬日必备。", "小吃窗口", 4.8);
        }
    }

    private void addFood(String name, double price, String category, String description, String merchant, double rating) {
        Food food = new Food();
        food.setName(name);
        food.setPrice(price);
        food.setCategory(category);
        food.setDescription(description);
        food.setImage(CATEGORY_ICONS.get(category));
        food.setMerchant(merchant);
        food.setRating(rating);
        foodRepository.save(food);
    }
}
