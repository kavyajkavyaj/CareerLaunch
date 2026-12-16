package com.placement.placement_portal;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class PlacementPortalApplication {

	public static void main(String[] args) {
		SpringApplication.run(PlacementPortalApplication.class, args);
		System.out.println("The port is running http://localhost:8080");
	}

}
