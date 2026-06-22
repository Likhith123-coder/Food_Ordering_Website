package com.food.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.food.entity.User;
import com.food.services.UserService;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;

@RestController
public class UserController {
	
	@Autowired
	private UserService userService;
	
	@PostMapping("user/register")
	public ResponseEntity<?> registerUser(@RequestBody User user) {
		
		User registeredUser = userService.registerUser(user);
		
		if(registeredUser==null) {
			return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("User Already Exists");
		}
		 
		 return ResponseEntity.status(HttpStatus.CREATED).body(registeredUser);
	}
	
	@PostMapping("user/login")
	public ResponseEntity<?> LoginUser(@RequestBody User user, HttpServletResponse response) {
		String email = user.getEmail();
		String password = user.getPassword();
		
		User userExists = userService.LoginUser(email,password);
		
		if(userExists==null) {
			return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid Credentials");
		}
		
		Cookie cookie = new Cookie("user",userExists.getEmail());
		cookie.setHttpOnly(false);
	    cookie.setSecure(false);
	    cookie.setPath("/");
	    cookie.setMaxAge(3600); 
	    
	    response.addCookie(cookie);
		 
		return ResponseEntity.status(HttpStatus.OK).body(userExists);
	}
	
	@GetMapping("user/logout")
	public ResponseEntity<?> logoutUser(HttpServletResponse response) {
		
		Cookie cookie = new Cookie("user",null);
		cookie.setHttpOnly(true);
		cookie.setSecure(false);
		cookie.setPath("/");
		cookie.setMaxAge(0);
		
		response.addCookie(cookie);
		
		return ResponseEntity.status(HttpStatus.OK).body("Logged Out Successfully");
		
	}
	
	
	@PostMapping("user/update")
	public ResponseEntity<?> updateUser(@RequestBody User user){
		
		User updatedUser= userService.updateUser(user);
		
	    if (updatedUser == null) {
	        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
	                .body("User not found or invalid data");
	    }
		
		return ResponseEntity.status(HttpStatus.OK).body(updatedUser);
	}
	
} 
