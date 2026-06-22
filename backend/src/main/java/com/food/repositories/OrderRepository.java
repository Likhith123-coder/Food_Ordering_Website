package com.food.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.food.entity.Order;

@Repository
public interface OrderRepository extends CrudRepository<Order, Integer> {
	@Query("""
	        SELECT DISTINCT o
	        FROM Order o
	        LEFT JOIN FETCH o.orderItems oi
	        LEFT JOIN FETCH oi.menu
	        WHERE o.user.userId = :userId
	    """)
	    List<Order> findOrdersWithItemsByUserId(@Param("userId") int userId);
}
