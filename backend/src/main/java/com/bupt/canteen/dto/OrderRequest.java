package com.bupt.canteen.dto;

import lombok.Data;
import java.util.List;

@Data
public class OrderRequest {
    private List<OrderItemRequest> items;
    private Double total;
}

@Data
public class OrderItemRequest {
    private Long id;
    private String name;
    private Double price;
    private Integer qty;
}
