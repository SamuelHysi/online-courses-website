package com.project.javawebapp.service;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

@Service
public class CoursePopulatorService {
    @PersistenceContext
    private EntityManager entityManager;
    @Transactional
    public void populateUsers() {
        entityManager.createNativeQuery("INSERT INTO course (title, content, category_id, date) VALUES " +
                        "('Introduction to Programming', 'Learn the basics of programming', " +
                        "(SELECT id FROM course_category WHERE name = 'Technology and Programming'), CURRENT_TIMESTAMP)")
                .executeUpdate();

        entityManager.createNativeQuery("INSERT INTO course (title, content, category_id, date) VALUES " +
                        "('Web Development Fundamentals', 'Explore the world of web development', " +
                        "(SELECT id FROM course_category WHERE name = 'Technology and Programming'), CURRENT_TIMESTAMP)")

                .executeUpdate();


    }
}
