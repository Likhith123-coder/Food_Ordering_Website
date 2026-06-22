package com.food.dto;

import java.util.List;

import com.food.entity.Order;
import com.food.entity.OrderItem;
import com.food.entity.User;

public class CartDto {
	private User user;
	private Integer userId;
    private List<CartItemDto> cart;
    private String paymentMode;
    private double totalAmount;
    
	public User getUser() {
		return user;
	}
	public void setUser(User user) {
		this.user = user;
	}
	public Integer getUserId() {
		return userId;
	}
	public void setUserId(Integer userId) {
		this.userId = userId;
	}
	public List<CartItemDto> getCart() {
		return cart;
	}
	public void setCart(List<CartItemDto> cart) {
		this.cart = cart;
	}
	public String getPaymentMode() {
		return paymentMode; 
	}
	public void setPaymentMode(String paymentMode) {
		this.paymentMode = paymentMode;
	}
	public double getTotalAmount() {
		return totalAmount;
	}
	public void setTotalAmount(double totalAmount) {
		this.totalAmount = totalAmount;
	}
	@Override
	public String toString() {
		return "CartDto [user=" + user + ", cart=" + cart + ", paymentMode=" + paymentMode + ", totalAmount="
				+ totalAmount + "]";
	}
    
	
    
    
}
