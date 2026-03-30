package com.bupt.canteen.service;

import com.bupt.canteen.dto.OrderItemRequest;
import com.bupt.canteen.dto.OrderRequest;
import com.bupt.canteen.entity.Order;
import com.bupt.canteen.entity.OrderItem;
import com.bupt.canteen.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;
import java.util.HashMap;
import java.util.Map;

@Service
public class OrderService {
    @Autowired
    private OrderRepository orderRepository;

    private static final Map<String, String> STATUS_MAP = new HashMap<>();
    static {
        STATUS_MAP.put("pending", "待处理");
        STATUS_MAP.put("preparing", "制作中");
        STATUS_MAP.put("ready", "待取餐");
        STATUS_MAP.put("completed", "已完成");
    }

    public Order createOrder(Long userId, OrderRequest request) {
        Order order = new Order();
        order.setUserId(userId);
        order.setTotal(request.getTotal());
        order.setStatus("pending");
        order.setStatusText("待处理");
        
        for (OrderItemRequest itemReq : request.getItems()) {
            OrderItem item = new OrderItem();
            item.setFoodId(itemReq.getId());
            item.setName(itemReq.getName());
            item.setPrice(itemReq.getPrice());
            item.setQty(itemReq.getQty());
            order.getItems().add(item);
        }
        
        return orderRepository.save(order);
    }

    public List<Order> getOrdersByUser(Long userId) {
        return orderRepository.findByUserIdOrderByCreateTimeDesc(userId);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAllByOrderByCreateTimeDesc();
    }

    public Optional<Order> getOrderByOrderId(String orderId) {
        return orderRepository.findByOrderId(orderId);
    }

    public Order updateOrderStatus(String orderId, String status) {
        return orderRepository.findByOrderId(orderId).map(order -> {
            order.setStatus(status);
            order.setStatusText(STATUS_MAP.getOrDefault(status, status));
            return orderRepository.save(order);
        }).orElse(null);
    }

    public long getOrderCount() {
        return orderRepository.count();
    }
}
