package com.mk.ride.Services;
import java.util.List;

import com.mk.ride.Model.User;
import org.springframework.stereotype.Service;

import com.mk.ride.Model.Ride;
import com.mk.ride.Repo.RideRepo;
import com.mk.ride.Repo.UserRepo;

@Service
public class RideService {
private final UserRepo userRepo;
private final RideRepo rideRepo;
private final EmailService emailService;
public RideService(UserRepo userRepo, RideRepo rideRepo, EmailService emailService) {
	super();
	this.userRepo = userRepo;
	this.rideRepo = rideRepo;
	this.emailService = emailService;
}

public Ride postRide(Long riderId, Ride ride) {
	User rider=(User) userRepo.findById(riderId).orElseThrow();
	ride.setRider(rider);
	ride.setStatus("OPEN");
	ride.setPassenger(null); //initially no passenger should be set at the time of posting ride 
	return rideRepo.save(ride);
}
public Ride bookRide(Long rideId, Long passengerId) {
	Ride ride=rideRepo.findById(rideId).orElseThrow();
	if (!"OPEN".equals(ride.getStatus())) {
        // Instead of throwing exception, just return null or a special Ride object
        System.out.println("❌ Booking not possible: Ride already booked or closed.");
        return null; // or you can return ride with status "BOOKED"
    }
	User passenger=(User) userRepo.findById(passengerId).orElseThrow();
	ride.setPassenger(passenger);
	ride.setStatus("BOOKED");
	Ride bookedRide=rideRepo.save(ride);
	
	emailService.sendRideBookingNotification(ride.getRider().getEmail(), ride.getRider().getFullname(),passenger.getFullname(), ride.getStartLocation(), ride.getDestination());
	return bookedRide;
}

public List<Ride> getOpenRides() {
    return rideRepo.findByStatus("OPEN");
}

public Ride completeRide(Long rideId) {
    Ride ride = rideRepo.findById(rideId).orElseThrow();
    ride.setStatus("COMPLETED");
    return rideRepo.save(ride);
}

public List<Ride> getAllRides() {
	return rideRepo.findAll();
}
public Ride updateRide(Long rideId, Ride updatedRide, Long riderId) {
    Ride ride = rideRepo.findById(rideId).orElseThrow();
    // ensure only owner can update
    if (ride.getRider().getId() != riderId) {
        throw new RuntimeException("You are not the owner of this ride");
    }
    // only if not booked yet
    if (!"OPEN".equalsIgnoreCase(ride.getStatus())) {
        throw new RuntimeException("Cannot update ride. Already booked or completed.");
    }

    // update fields
    ride.setStartLocation(updatedRide.getStartLocation());
    ride.setDestination(updatedRide.getDestination());
    // you can add more fields later if needed

    return rideRepo.save(ride);
}

public void deleteRide(Long rideId, Long riderId) {
    Ride ride = rideRepo.findById(rideId).orElseThrow();
    if (ride.getRider().getId() != riderId) {
        throw new RuntimeException("You are not the owner of this ride");
    }
    if (!"OPEN".equalsIgnoreCase(ride.getStatus())) {
        throw new RuntimeException("Cannot delete ride. Already booked or completed.");
    }

    rideRepo.delete(ride);
}

}
