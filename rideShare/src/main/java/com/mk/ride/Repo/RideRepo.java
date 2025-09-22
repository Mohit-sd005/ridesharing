package com.mk.ride.Repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.mk.ride.Model.Ride;

public interface RideRepo extends JpaRepository<Ride, Long>{
List<Ride>findByStatus(String status);
}
