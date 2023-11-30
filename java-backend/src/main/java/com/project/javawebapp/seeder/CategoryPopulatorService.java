package com.project.javawebapp.seeder;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

@Service
public class CategoryPopulatorService {
    @PersistenceContext
    private EntityManager entityManager;

    @Transactional
    public void populateRoles() {

        entityManager.createNativeQuery("INSERT INTO Categories (name) VALUES ('Technology')").executeUpdate();
        entityManager.createNativeQuery("INSERT INTO Categories (name) VALUES ('Programming')").executeUpdate();
        entityManager.createNativeQuery("INSERT INTO Categories (name) VALUES ('Sports')").executeUpdate();
        entityManager.createNativeQuery("INSERT INTO Categories (name) VALUES ('Board-Games')").executeUpdate();
        entityManager.createNativeQuery("INSERT INTO Categories (name) VALUES ('Singing')").executeUpdate();
        entityManager.createNativeQuery("INSERT INTO Categories (name) VALUES ('Business ')").executeUpdate();
        entityManager.createNativeQuery("INSERT INTO Categories (name) VALUES ('Language Learning ')").executeUpdate();
    }
}