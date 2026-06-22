package com.food.controllers;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.food.dto.CartDto;
import com.food.dto.CartItemDto;
import com.food.entity.Order;
import com.food.services.OrderService;

@RestController
@RequestMapping("orders")
public class OrderController {
	
	private OrderService orderService;
	
	public OrderController(OrderService orderService) {
		this.orderService = orderService;
	}



	@PostMapping("place")
	public ResponseEntity<?> placeOrder(@RequestBody CartDto cartDto){
		
		Order savedOrder = orderService.placeOrder(cartDto);
		
		if(savedOrder==null) {
			return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Server Error");	 
		}
		
		return ResponseEntity.status(HttpStatus.OK).body(savedOrder);
	}
	
	
	@GetMapping("getOrders/{userId}")
	public ResponseEntity<?> getOrdersOfUser(@PathVariable Integer userId){
		
		List<Order> orders = orderService.getOrdersByUserId(userId);
		 
		return ResponseEntity.status(HttpStatus.OK).body(orders);
	}

}
