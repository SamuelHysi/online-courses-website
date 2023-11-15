package com.project.javawebapp.service;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserPopulatorService {
    //    @PersistenceContext
//    private EntityManager entityManager;
//
//    @Transactional
//    public void populateUsers() {
//        entityManager.createNativeQuery("INSERT INTO users (username, password, role_id) VALUES ('John Doe', 'password', (SELECT id FROM role WHERE name = 'USER'))")
//                .executeUpdate();
//        entityManager.createNativeQuery("INSERT INTO users (username, password, role_id) VALUES ('Jane Smith', 'password1', (SELECT id FROM role WHERE name = 'ADMIN'))")
//                .executeUpdate();
//    }
    @PersistenceContext
    private EntityManager entityManager;

    @Autowired
    private PasswordEncoder passwordEncoder; // Autowire the BCryptPasswordEncoder

    @Transactional
    public void populateUsers() {
        String encodedPasswordUser = passwordEncoder.encode("password");
        String encodedPasswordAdmin = passwordEncoder.encode("password1");

        entityManager.createNativeQuery("INSERT INTO users (username, password, role_id) VALUES ('John Doe', ?, (SELECT id FROM role WHERE name = 'USER'))")
                .setParameter(1, encodedPasswordUser)
                .executeUpdate();

        entityManager.createNativeQuery("INSERT INTO users (username, password, role_id) VALUES ('Jane Smith', ?, (SELECT id FROM role WHERE name = 'ADMIN'))")
                .setParameter(1, encodedPasswordAdmin)
                .executeUpdate();
    }
}