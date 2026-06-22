package com.food.services;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.food.dto.CartDto;
import com.food.dto.CartItemDto;
import com.food.entity.Menu;
import com.food.entity.Order;
import com.food.entity.OrderItem;
import com.food.entity.Restaurant;
import com.food.entity.User;
import com.food.repositories.MenuRepository;
import com.food.repositories.OrderRepository;
import com.food.repositories.RestaurantRepository;
import com.food.repositories.UserRepository;

@Service
public class OrderService {
	
	@Autowired
	private UserRepository userRepository;
	@Autowired
	private RestaurantRepository restaurantRepository;
	@Autowired
	private OrderRepository orderRepository;
	
	@Autowired
	private MenuRepository menuRepository;

	public Order placeOrder(CartDto cartDto) {
		
		User user = null;
		
		// Prefer userId sent directly from frontend
		if (cartDto.getUserId() != null) {
			user = userRepository.findById(cartDto.getUserId()).orElse(null);
		}
		
		// Fallback: resolve via email from embedded User object
		if (user == null && cartDto.getUser() != null && cartDto.getUser().getEmail() != null) {
			user = userRepository.findByEmail(cartDto.getUser().getEmail());
		}
		
		if (user == null) {
			return null;
		}
		
		CartItemDto firstItem = cartDto.getCart().get(0);

	    Menu firstMenu = menuRepository.findById(firstItem.getId());
	    
	    if(firstMenu == null) {
	    	return null;
	    }
	    
	    Restaurant restaurant = firstMenu.getRestaurant();
	    
	    if(restaurant == null) {
	    	return null;
	    }
	    
	    
	    Order order = new Order();
	    order.setUser(user);
	    order.setRestaurant(restaurant);
	    order.setPaymentMode(cartDto.getPaymentMode());
	    order.setStatus("PLACED");
	    order.setOrderDate(LocalDateTime.now());
	    
	    
	    List<OrderItem> orderItems = new ArrayList<>();

	    for (CartItemDto cartItem : cartDto.getCart()) {

	        Menu menu = menuRepository.findById(cartItem.getId());

	        OrderItem orderItem = new OrderItem();
	        orderItem.setOrder(order);
	        orderItem.setMenu(menu);
	        orderItem.setTotalAmount(menu.getPrice() * cartItem.getQty());

	        orderItems.add(orderItem);
	    }
	    
	    double totalAmount = orderItems.stream()
	            .mapToDouble(OrderItem::getTotalAmount)
	            .sum();

	        order.setTotalAmount(totalAmount);
	        order.setOrderItems(orderItems);
	    
	     Order placed = orderRepository.save(order); 
	       

		
		return placed;
	}
	
	

	public List<Order> getOrdersByUserId(Integer userId) {
		
		return orderRepository.findOrdersWithItemsByUserId(userId);
	} 

}
