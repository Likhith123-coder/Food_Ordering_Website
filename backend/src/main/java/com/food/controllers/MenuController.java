package com.food.controllers;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.food.entity.Menu;
import com.food.services.MenuService;

@RestController
@RequestMapping("menu")
public class MenuController {
	
	private MenuService menuService;
	
	public MenuController(MenuService menuService) {
		this.menuService=menuService;
	}
	
	@GetMapping("{restaurantId}")
	public ResponseEntity<?> getMenuById(@PathVariable int restaurantId){
		List<Menu> menu = menuService.getMenuById(restaurantId);
		
		return ResponseEntity.status(HttpStatus.OK).body(menu);
	}
	
}
