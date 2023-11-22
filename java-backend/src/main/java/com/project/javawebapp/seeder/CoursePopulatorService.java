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
                        "('How to program', 'Learn the basics of programming', " +
                        "(SELECT id FROM Categories WHERE name = 'Programming'), CURRENT_TIMESTAMP, 'Jane Smith', CURRENT_TIMESTAMP)")
                .executeUpdate();

            entityManager.createNativeQuery("INSERT INTO course (title, content, category_id, created_at, author, updated_at) VALUES " +
                            "('Web Development ', 'Explore the world of web development', " +
                            "(SELECT id FROM Categories WHERE name = 'Programming'), CURRENT_TIMESTAMP, 'Caleb Bennett', CURRENT_TIMESTAMP)")
                    .executeUpdate();

        entityManager.createNativeQuery("INSERT INTO course (title, content, category_id, created_at, author, updated_at) VALUES " +
                        "('Artificial Intelligence ', 'AI in your fingertips', " +
                        "(SELECT id FROM Categories WHERE name = 'Technology'), CURRENT_TIMESTAMP, 'Caleb Bennett', CURRENT_TIMESTAMP)")
                .executeUpdate();

        entityManager.createNativeQuery("INSERT INTO course (title, content, category_id, created_at, author, updated_at) VALUES " +
                        "('The basics of boxing ', 'This is how you can be the next champion.', " +
                        "(SELECT id FROM Categories WHERE name = 'Sports'), CURRENT_TIMESTAMP, 'Mike Tyson', CURRENT_TIMESTAMP)")
                .executeUpdate();

        entityManager.createNativeQuery("INSERT INTO course (title, content, category_id, created_at, author, updated_at) VALUES " +
                        "('The world of chess ', 'Learn the trickiest moves to beat an opponent.', " +
                        "(SELECT id FROM Categories WHERE name = 'Board-Games'), CURRENT_TIMESTAMP, 'Hikaru Nakamura', CURRENT_TIMESTAMP)")
                .executeUpdate();

        entityManager.createNativeQuery("INSERT INTO course (title, content, category_id, created_at, author, updated_at) VALUES " +
                        "('Singing Lessons ', 'This is why everyone can sing.', " +
                        "(SELECT id FROM Categories WHERE name = 'Singing'), CURRENT_TIMESTAMP, 'Seth Riggs', CURRENT_TIMESTAMP)")
                .executeUpdate();
    }
}
