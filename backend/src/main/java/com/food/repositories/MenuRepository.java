package com.food.repositories;

import java.util.List;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import com.food.entity.Menu;

@Repository
public interface MenuRepository extends CrudRepository<Menu, Integer> {

	List<Menu> findByRestaurant_RestaurantId(int restaurantId);
		public Menu findById(int id);
}
