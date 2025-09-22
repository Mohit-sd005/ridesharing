package com.mk.ride.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name="rides")
public class Ride {
	@Id
	@GeneratedValue(strategy=GenerationType.SEQUENCE)
	private long id;
	private String startLocation;
	private String destination;
	private String status;  //open and booked and completed
	@ManyToOne
	@JoinColumn(name="rider_id")
	private User rider;
	@ManyToOne
	@JoinColumn(name="passenger_id")
	private User passenger;
	public Ride(long id, String startLocation, String destination, String status, User rider, User passenger) {
		super();
		this.id = id;
		this.startLocation = startLocation;
		this.destination = destination;
		this.status = status;
		this.rider = rider;
		this.passenger = passenger;
	}
	public Ride() {
    }
	public long getId() {
		return id;
	}
	public void setId(long id) {
		this.id = id;
	}
	public String getStartLocation() {
		return startLocation;
	}
	public void setStartLocation(String startLocation) {
		this.startLocation = startLocation;
	}
	public String getDestination() {
		return destination;
	}
	public void setDestination(String destination) {
		this.destination = destination;
	}
	public String getStatus() {
		return status;
	}
	public void setStatus(String status) {
		this.status = status;
	}
	public User getRider() {
		return rider;
	}
	public void setRider(User rider) {
		this.rider = rider;
	}
	public User getPassenger() {
		return passenger;
	}
	public void setPassenger(User passenger) {
		this.passenger = passenger;
	}
	
}
