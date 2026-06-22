package com.food.controllers;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.food.entity.Restaurant;
import com.food.services.RestaurantService;

@RestController
@RequestMapping("restaurant")
public class RestaurantController {
	
	private RestaurantService restaurantService;
	
	public RestaurantController(RestaurantService restaurantService) {
		this.restaurantService=restaurantService;
	}
	
	@GetMapping("getAll")
	public ResponseEntity<?> getAllRestaurants(){
		
		List<Restaurant> allRestaurants = restaurantService.getAllRestaurants();
		
		
		return ResponseEntity.status(HttpStatus.OK).body(allRestaurants);
	}

}
