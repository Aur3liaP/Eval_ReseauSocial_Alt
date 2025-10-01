-- --------------------------
-- Users
-- --------------------------
INSERT INTO Users (firstname, lastname, email, password, birthdate, avatar, bio) VALUES
('Alice', 'Dupont', 'alice@example.com', 'password1', '1990-01-01', NULL, "Bio d'Alice"),
('Bob', 'Martin', 'bob@example.com', 'password2', '1985-05-12', NULL, 'Bio de Bob'),
('Charlie', 'Durand', 'charlie@example.com', 'password3', '1992-07-23', NULL, 'Bio de Charlie');

-- --------------------------
-- UserGroups
-- --------------------------
INSERT INTO UserGroups (name, description, creation_date, creator_id) VALUES
('Groupe Tech', 'Groupe pour les passionnés de technologie', NOW(), 1),
('Groupe Sports', 'Pour discuter de sports', NOW(), 2);

-- --------------------------
-- GroupMembers
-- --------------------------
INSERT INTO GroupMembers (join_date, member_status, member_role, user_id, group_id) VALUES
(NOW(), 'ACCEPTED', 'ADMIN', 1, 1),
(NOW(), 'ACCEPTED', 'MEMBER', 2, 1),
(NOW(), 'PENDING', 'MEMBER', 3, 1),
(NOW(), 'ACCEPTED', 'ADMIN', 2, 2);

-- --------------------------
-- Publications
-- --------------------------
INSERT INTO Publications (content, publication_date, user_id) VALUES
('Hello world!', NOW(), 1),
('Mon premier post!', NOW(), 2),
('Super article sur JS!', NOW(), 1);

-- --------------------------
-- Comments
-- --------------------------
INSERT INTO Comments (content, comment_date, user_id, publication_id) VALUES
('Bravo pour ton post!', NOW(), 2, 1),
('Merci pour le partage!', NOW(), 3, 1),
('Très intéressant!', NOW(), 1, 2);

-- --------------------------
-- Messages
-- --------------------------
INSERT INTO Messages (content, send_date, user_id, group_id) VALUES
('Salut tout le monde!', NOW(), 1, 1),
('Hello Alice!', NOW(), 2, 1);

-- --------------------------
-- Friendships
-- --------------------------
INSERT INTO Friendships (creation_date, user1_id, user2_id) VALUES
(NOW(), 1, 2),
(NOW(), 1, 3);

-- --------------------------
-- Events
-- --------------------------
INSERT INTO Events (title, description, start_date, end_date, location, location_type, max_participants, status, creator_id, group_id) VALUES
('Conférence Tech 2025', 'Une conférence sur les nouvelles tech', NOW(), NOW(), 'Salle A', 'PHYSICAL', 50, 'UPCOMING', 1, 1),
('Match de foot', 'Match amical', NOW(), NOW(), 'Stade', 'PHYSICAL', 22, 'UPCOMING', 2, 2);

-- --------------------------
-- EventRSVPs
-- --------------------------
INSERT INTO EventRSVPs (status, response_date, event_id, user_id) VALUES
('ATTENDING', NOW(), 1, 1),
('MAYBE', NOW(), 1, 2),
('WAITING_LIST', NOW(), 1, 3);

-- --------------------------
-- SharedResources
-- --------------------------
INSERT INTO SharedResources (title, description, resource_type, path, mime_type, size, creator_id) VALUES
('Doc technique', 'Documentation technique pour projet', 'PDF', '/docs/tech.pdf', 'application/pdf', 1024, 1),
('Image groupe', 'Logo du groupe', 'IMAGE', '/images/logo.png', 'image/png', 512, 2),
('Image chat', 'le + beau chat', 'IMAGE', '/images/le+beauchat.png', 'image/png', 1570, 2);

-- --------------------------
-- ResourceAccess
-- --------------------------
INSERT INTO ResourceAccess (access_type, granted_at, resource_id, user_id, granted_by_id) VALUES
('READ', NOW(), 1, 2, 1),
('WRITE', NOW(), 1, 3, 1);

-- --------------------------
-- EventResources
-- --------------------------
INSERT INTO EventResources (event_id, resource_id) VALUES
(1, 1),
(2, 2);

-- --------------------------
-- Notifications
-- --------------------------
INSERT INTO Notifications (type, title, content, priority, `read`, recipient_id, sender_id) VALUES
('message', 'Bienvenue', "Bienvenue sur la plateforme!", "high", 0, 1, 2),
('friend_request', "Nouvelle demande d'ami", 'Bob veut être votre ami', 'medium', 0, 1, 2),
('event_invite', 'Invitation événement', 'Vous êtes invité à la Conférence Tech 2025', 'high', 0, 3, 1);
