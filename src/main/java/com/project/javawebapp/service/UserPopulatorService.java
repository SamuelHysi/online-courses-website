package com.project.javawebapp.service;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

@Service
public class UserPopulatorService {
    @PersistenceContext
    private EntityManager entityManager;

    @Transactional
    public void populateUsers() {
        entityManager.createNativeQuery("INSERT INTO users (username, password, role_id) VALUES ('John Doe', 'password', (SELECT id FROM role WHERE name = 'USER'))")
                .executeUpdate();
        entityManager.createNativeQuery("INSERT INTO users (username, password, role_id) VALUES ('Jane Smith', 'password1', (SELECT id FROM role WHERE name = 'ADMIN'))")
                .executeUpdate();
    }
}
