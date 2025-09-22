package com.mk.ride.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mk.ride.Model.Ride;
import com.mk.ride.Services.RideService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/rides")
public class RideController {
	private final RideService rideService;

	public RideController(RideService rideService) {
		super();
		this.rideService = rideService;
	}
	@PostMapping("/post/{riderId}")
	public Ride postRide(@PathVariable Long riderId, @RequestBody Ride ride) {
		return rideService.postRide(riderId,ride);
	}
	
	@PostMapping("/book/{rideId}/{passengerId}")  //ride id not rider's id
	public Ride bookRide(@PathVariable Long rideId, @PathVariable Long passengerId) {
		return rideService.bookRide(rideId, passengerId);
	}
	
	@GetMapping("/open")
	public List<Ride>getOpenRides(){
	return rideService.getOpenRides();
	}
	
	@PutMapping("/complete/{rideId}")
	public Ride completeRide(@PathVariable Long rideId) {
		return rideService.completeRide(rideId);
	}
	
	 @GetMapping("/all")
	    public List<Ride> getAllRides() {
	        return rideService.getAllRides();
	    }
	// Update Ride
	 @PutMapping("/update/{rideId}/{riderId}")
	 public Ride updateRide(@PathVariable Long rideId,
	                        @PathVariable Long riderId,
	                        @RequestBody Ride updatedRide) {
	     return rideService.updateRide(rideId, updatedRide, riderId);
	 }

	 // Delete Ride
	 @DeleteMapping	("/delete/{rideId}/{riderId}")
	 public String deleteRide(@PathVariable Long rideId,
	                          @PathVariable Long riderId) {
	     rideService.deleteRide(rideId, riderId);
	     return "Ride deleted successfully";
	 }

}
