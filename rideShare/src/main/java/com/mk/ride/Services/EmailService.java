package com.mk.ride.Services;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {
	private final JavaMailSender javaMailSender;

	public EmailService(JavaMailSender javaMailSender) {
		super();
		this.javaMailSender = javaMailSender;
	}
	
	public void sendRideBookingNotification(String toEmail, String riderName, String passengerName, String start, String destination) {
		SimpleMailMessage message=new SimpleMailMessage();
		message.setTo(toEmail);
		message.setSubject("Ride booking confirmation");
		message.setText("Hello " + riderName + ",\n\n" +
                "Your ride from " + start + " to " + destination + " has been booked by passenger " + passengerName + ".\n\n" +
                "Please contact the passenger to coordinate further.\n\n" +
                "Thank you,\nRideShare Team");
		javaMailSender.send(message);
	}
	
}
