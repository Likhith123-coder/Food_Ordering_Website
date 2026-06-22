package com.food.services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.food.entity.Restaurant;
import com.food.repositories.RestaurantRepository;

@Service
public class RestaurantService {
	
	private RestaurantRepository restaurantRepository;
	
	public RestaurantService(RestaurantRepository restaurantRepository) {
		this.restaurantRepository = restaurantRepository;
	}
		
	public List<Restaurant> getAllRestaurants(){
		
		List<Restaurant> allRestaurants = (List<Restaurant>)restaurantRepository.findAll();
		
		return allRestaurants;
		
	}
	
}
