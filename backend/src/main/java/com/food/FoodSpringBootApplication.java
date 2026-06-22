package com.food;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class FoodSpringBootApplication {

	public static void main(String[] args) {
		SpringApplication.run(FoodSpringBootApplication.class, args);
		System.out.println("Application Started");
	}

}
