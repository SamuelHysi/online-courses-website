package com.project.javawebapp.seeder;

import com.project.javawebapp.config.CustomUserDetails;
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
        entityManager.createNativeQuery("INSERT INTO course (title, content, category_id, created_at, author, updated_at) VALUES " +
                        "('Introduction to Programming', 'Learn the basics of programming', " +
                        "(SELECT id FROM Categories WHERE name = 'Technology and Programming'), CURRENT_TIMESTAMP, 'Jane Smith', CURRENT_TIMESTAMP)")
                .executeUpdate();

            entityManager.createNativeQuery("INSERT INTO course (title, content, category_id, created_at, author, updated_at) VALUES " +
                            "('Web Development Fundamentals', 'Explore the world of web development', " +
                            "(SELECT id FROM Categories WHERE name = 'Technology and Programming'), CURRENT_TIMESTAMP, 'Caleb Bennett', CURRENT_TIMESTAMP)")
                    .executeUpdate();
    }
}
