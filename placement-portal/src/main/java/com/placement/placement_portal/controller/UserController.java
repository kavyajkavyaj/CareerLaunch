package com.placement.placement_portal.controller;

import com.placement.placement_portal.entity.User;
import com.placement.placement_portal.repository.UserRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }


    // ============================
    // REGISTER
    // ============================

    @PostMapping("/register")
    public User register(@RequestBody User user) {

        if (user.getRole() == null || user.getRole().isEmpty()) {
            user.setRole("STUDENT");
        }

        return userRepository.save(user);
    }


    // ============================
    // LOGIN
    // ============================

    @PostMapping("/login")
    public User login(@RequestBody User loginUser) {

        User user = userRepository
                .findByEmail(loginUser.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        if (!user.getPassword().equals(loginUser.getPassword())) {

            throw new RuntimeException("Invalid password");
        }

        return user;
    }


    // ============================
    // GET ALL USERS
    // ============================

    @GetMapping
    public List<User> getAllUsers() {

        return userRepository.findAll();
    }


    // ============================
    // GET USER BY ID
    // ============================

    @GetMapping("/{id}")
    public User getUser(@PathVariable Long id) {

        return userRepository
                .findById(id)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));
    }
}