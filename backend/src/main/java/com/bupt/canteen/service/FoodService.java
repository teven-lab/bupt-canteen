package com.bupt.canteen.service;

import com.bupt.canteen.entity.Food;
import com.bupt.canteen.repository.FoodRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class FoodService {
    @Autowired
    private FoodRepository foodRepository;

    private static final java.util.Map<String, String> CATEGORY_ICONS = new java.util.HashMap<>();
    static {
        CATEGORY_ICONS.put("rice", "🍚");
        CATEGORY_ICONS.put("noodle", "🍜");
        CATEGORY_ICONS.put("baozi", "🥟");
        CATEGORY_ICONS.put("drink", "🥤");
        CATEGORY_ICONS.put("snack", "🍗");
    }

    public List<Food> getAllFoods() {
        return foodRepository.findAll();
    }

    public Optional<Food> getFoodById(Long id) {
        return foodRepository.findById(id);
    }

    public List<Food> getFoodsByCategory(String category) {
        if ("all".equals(category)) {
            return getAllFoods();
        }
        return foodRepository.findByCategory(category);
    }

    public List<Food> searchFoods(String keyword) {
        List<Food> byName = foodRepository.findByNameContainingIgnoreCase(keyword);
        List<Food> byDesc = foodRepository.findByDescriptionContainingIgnoreCase(keyword);
        byName.addAll(byDesc);
        return byName.stream().distinct().toList();
    }

    public Food addFood(Food food) {
        if (food.getImage() == null || food.getImage().isEmpty()) {
            food.setImage(CATEGORY_ICONS.getOrDefault(food.getCategory(), "🍽️"));
        }
        if (food.getRating() == null) {
            food.setRating(0.0);
        }
        return foodRepository.save(food);
    }

    public Food updateFood(Long id, Food food) {
        return foodRepository.findById(id).map(existing -> {
            existing.setName(food.getName());
            existing.setPrice(food.getPrice());
            existing.setCategory(food.getCategory());
            existing.setDescription(food.getDescription());
            existing.setImage(food.getImage());
            existing.setMerchant(food.getMerchant());
            return foodRepository.save(existing);
        }).orElse(null);
    }

    public boolean deleteFood(Long id) {
        if (foodRepository.existsById(id)) {
            foodRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public long getFoodCount() {
        return foodRepository.count();
    }
}
