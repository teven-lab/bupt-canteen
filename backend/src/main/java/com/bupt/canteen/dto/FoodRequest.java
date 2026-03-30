package com.bupt.canteen.dto;

import lombok.Data;

@Data
public class FoodRequest {
    private String name;
    private Double price;
    private String category;
    private String description;
    private String image;
    private String merchant;
}
