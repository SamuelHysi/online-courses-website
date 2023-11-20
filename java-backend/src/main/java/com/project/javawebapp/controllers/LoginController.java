package com.project.javawebapp.controllers;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.project.javawebapp.config.UserDetailsServiceImpl;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Collections;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class LoginController {
    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    UserDetailsServiceImpl userDetailsService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody String jsonBody, HttpSession session){
        System.out.println("Received JSON body: " + jsonBody);
        try {
            ObjectMapper mapper = new ObjectMapper();
            Map<String, String> loginCredentials = mapper.readValue(jsonBody, Map.class);
            String username = loginCredentials.get("username");
            String password = loginCredentials.get("password");

            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(username, password)
            );

            if (authentication.isAuthenticated()) {
                String username1 = authentication.getName();


                UserDetails userDetails = userDetailsService.loadUserByUsername(username1);


                session.setAttribute("userDetails", userDetails);


                session.setAttribute("userRole", userDetails.getAuthorities().iterator().next().getAuthority());

                String sessionId = session.getId();
                System.out.println("User authenticated. Session ID: " + sessionId);
                SecurityContextHolder.getContext().setAuthentication(authentication);
                return ResponseEntity.ok(Collections.singletonMap("sessionId", sessionId));

            } else {
                return ResponseEntity.badRequest().body("Invalid username or password.");
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Invalid JSON format.");
        }


    }
}
