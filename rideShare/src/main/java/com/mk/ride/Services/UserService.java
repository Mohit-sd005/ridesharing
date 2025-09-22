package com.mk.ride.Services;

import java.util.Optional;

import org.springframework.stereotype.Service;

import com.mk.ride.Model.User;
import com.mk.ride.Repo.UserRepo;

@Service
public class UserService {
	private UserRepo userRepo;

	public UserService(UserRepo userRepo) {
		super();
		this.userRepo = userRepo;
	}
	public User registerUser(User user) {
		if(userRepo.validateEmail(user.getEmail())) {
			throw new IllegalArgumentException("Email already exists");
		}
        return userRepo.save(user); // directly save password as plain text 
    }

    // Login
    public boolean login(String email, String password) {
        Optional<User> userOpt = userRepo.findByEmail(email);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            return user.getPassword().equals(password); // plain text comparison
        }
        return false;
    }
}
