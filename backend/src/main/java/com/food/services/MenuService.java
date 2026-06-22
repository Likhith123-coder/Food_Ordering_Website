package com.food.services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.food.entity.Menu;
import com.food.repositories.MenuRepository;

@Service
public class MenuService {
	
	private MenuRepository menuRepository;
	
	public MenuService(MenuRepository menuRepository) {
		this.menuRepository=menuRepository;
	}

	public List<Menu> getMenuById(int restaurantId) {
		
		List<Menu> menu = menuRepository.findByRestaurant_RestaurantId(restaurantId); 
	
		return menu;
	}   

}
