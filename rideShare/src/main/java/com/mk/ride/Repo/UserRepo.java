package com.mk.ride.Repo;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.mk.ride.Model.User;

public interface UserRepo extends JpaRepository<User, Long>{
	@Query("select count(U) > 0 from User U where U.email = :email")
	boolean validateEmail(@Param("email") String email);
	
	Optional<User> findByEmail(String email);
}
