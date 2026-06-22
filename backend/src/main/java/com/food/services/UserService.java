package com.food.services;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.food.entity.User;
import com.food.repositories.UserRepository;

@Service
public class UserService {
	
	@Autowired
	private UserRepository userRepository;

	public User registerUser(User user) {
		User emailExists = userRepository.findByEmail(user.getEmail());
		User phoneExists = userRepository.findByPhone(user.getPhone());
		if(emailExists!=null || phoneExists!=null) {
			return null;
		}
		
		User save = userRepository.save(user);
		return save;
	}

	public User LoginUser(String email, String password) {
	    User userExists = userRepository.findByEmail(email);

	    if (userExists == null) {
	        return null;
	    }

	    if (!password.equals(userExists.getPassword())) {
	        return null;
	    }


	    return userExists;
	}

	public User updateUser(User updatedUser) {
		
		if (updatedUser == null || updatedUser.getUserId() == null) {
            return null;
        } 

        Optional<User> optionalUser = userRepository.findById(updatedUser.getUserId());

        if (!optionalUser.isPresent()) {
            return null;
        }

        User existingUser = optionalUser.get();

        if (updatedUser.getUsername() != null) {
            existingUser.setUsername(updatedUser.getUsername());
        }

        if (updatedUser.getEmail() != null) {
            existingUser.setEmail(updatedUser.getEmail());
        }

        if (updatedUser.getPhone() != null) {
            existingUser.setPhone(updatedUser.getPhone());
        }

        if (updatedUser.getAddress() != null) {
            existingUser.setAddress(updatedUser.getAddress());
        }

        return userRepository.save(existingUser);
		
	}

}
