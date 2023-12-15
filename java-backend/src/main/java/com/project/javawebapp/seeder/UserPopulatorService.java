package com.project.javawebapp.seeder;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserPopulatorService {
    @PersistenceContext
    private EntityManager entityManager;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Transactional
    public void populateUsers() {
        String encodedPasswordUser = passwordEncoder.encode("password");
        String encodedPasswordAdmin = passwordEncoder.encode("password1");

        boolean harryExists = entityManager.createNativeQuery("SELECT COUNT(*) FROM users WHERE username = 'Harry Potter'")
                .getSingleResult().equals(1L);

        boolean shakespeareExists = entityManager.createNativeQuery("SELECT COUNT(*) FROM users WHERE username = 'William Shakespeare'")
                .getSingleResult().equals(1L);

        if (!harryExists) {
            entityManager.createNativeQuery("INSERT INTO users (username, password, role_id) VALUES ('Harry Potter', ?, (SELECT id FROM role WHERE name = 'USER'))")
                    .setParameter(1, encodedPasswordUser)
                    .executeUpdate();
        }

        if (!shakespeareExists) {
            entityManager.createNativeQuery("INSERT INTO users (username, password, role_id) VALUES ('William Shakespeare', ?, (SELECT id FROM role WHERE name = 'ADMIN'))")
                    .setParameter(1, encodedPasswordAdmin)
                    .executeUpdate();
        }
    }
}