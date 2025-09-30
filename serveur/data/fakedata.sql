-- Users
INSERT INTO Users (firstname, lastname, email, password, birthdate) VALUES
('Alice', 'Dupont', 'alice@example.com', 'password1', '1990-01-01'),
('Bob', 'Martin', 'bob@example.com', 'password2', '1985-05-12');

-- Publications
INSERT INTO Publications (content, publication_date, user_id) VALUES
('Hello world!', NOW(), 1),
('My first post!', NOW(), 2);

-- Notifications
INSERT INTO Notifications (type, title, content, priority, `read`, recipient_id, sender_id) VALUES
('message', 'Welcome', 'Welcome to the platform!', 'high', 0, 1, 2);
