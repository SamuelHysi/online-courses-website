INSERT INTO categories (name)
SELECT 'Technology'
    WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Technology');

INSERT INTO categories (name)
SELECT 'Programming'
    WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Programming');

INSERT INTO categories (name)
SELECT 'Sports'
    WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Sports');

INSERT INTO categories (name)
SELECT 'Board-Games'
    WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Board-Games');

INSERT INTO categories (name)
SELECT 'Singing'
    WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Singing');

INSERT INTO categories (name)
SELECT 'Business'
    WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Business');

INSERT INTO categories (name)
SELECT 'Language Learning'
    WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Language Learning');

INSERT INTO courses (title, content, category_id, created_at, author, updated_at)
SELECT 'How to program', 'Learn the basics of programming', c.id, CURRENT_TIMESTAMP, 'Jane Smith', CURRENT_TIMESTAMP
FROM categories c
WHERE c.name = 'Programming'
  AND NOT EXISTS (
    SELECT 1 FROM courses
    WHERE title = 'How to program'
);

INSERT INTO courses (title, content, category_id, created_at, author, updated_at)
SELECT 'Web Development', 'Explore the world of web development', c.id, CURRENT_TIMESTAMP, 'Caleb Bennett', CURRENT_TIMESTAMP
FROM categories c
WHERE c.name = 'Programming'
  AND NOT EXISTS (
    SELECT 1 FROM courses
    WHERE title = 'Web Development'
);

INSERT INTO courses (title, content, category_id, created_at, author, updated_at)
SELECT 'Artificial Intelligence', 'AI in your fingertips', c.id, CURRENT_TIMESTAMP, 'Caleb Bennett', CURRENT_TIMESTAMP
FROM categories c
WHERE c.name = 'Technology'
  AND NOT EXISTS (
    SELECT 1 FROM courses
    WHERE title = 'Artificial Intelligence'
);

INSERT INTO courses (title, content, category_id, created_at, author, updated_at)
SELECT 'The basics of boxing', 'This is how you can be the next champion.', c.id, CURRENT_TIMESTAMP, 'Mike Tyson', CURRENT_TIMESTAMP
FROM categories c
WHERE c.name = 'Sports'
  AND NOT EXISTS (
    SELECT 1 FROM courses
    WHERE title = 'The basics of boxing'
);

INSERT INTO courses (title, content, category_id, created_at, author, updated_at)
SELECT 'The world of chess', 'Learn the trickiest moves to beat an opponent.', c.id, CURRENT_TIMESTAMP, 'Hikaru Nakamura', CURRENT_TIMESTAMP
FROM categories c
WHERE c.name = 'Board-Games'
  AND NOT EXISTS (
    SELECT 1 FROM courses
    WHERE title = 'The world of chess'
);

INSERT INTO courses (title, content, category_id, created_at, author, updated_at)
SELECT 'Singing Lessons', 'This is why everyone can sing.', c.id, CURRENT_TIMESTAMP, 'Seth Riggs', CURRENT_TIMESTAMP
FROM categories c
WHERE c.name = 'Singing'
  AND NOT EXISTS (
    SELECT 1 FROM courses
    WHERE title = 'Singing Lessons'
);
