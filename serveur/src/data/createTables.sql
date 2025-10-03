-- Users table

CREATE TABLE Users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    firstname VARCHAR(50) NOT NULL,
    lastname VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL,
    password VARCHAR(100) NOT NULL,
    birthdate DATE NOT NULL,
    avatar VARCHAR(200),
    bio TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT UC_Users_Email UNIQUE (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Publications table

CREATE TABLE Publications (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    content TEXT NOT NULL,
    publication_date TIMESTAMP NOT NULL,
    user_id INT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT FK_Publications_User FOREIGN KEY (user_id) 
        REFERENCES Users(id) ON DELETE CASCADE,
    INDEX IDX_Publications_User (user_id),
    INDEX IDX_Publications_Date (publication_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Comments table

CREATE TABLE Comments (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    content TEXT NOT NULL,
    comment_date TIMESTAMP NOT NULL,
    user_id INT UNSIGNED NOT NULL,
    publication_id INT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT FK_Comments_User FOREIGN KEY (user_id) 
        REFERENCES Users(id) ON DELETE CASCADE,
    CONSTRAINT FK_Comments_Publication FOREIGN KEY (publication_id) 
        REFERENCES Publications(id) ON DELETE CASCADE,
    INDEX IDX_Comments_User (user_id),
    INDEX IDX_Comments_Publication (publication_id),
    INDEX IDX_Comments_Date (comment_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- UserGroups table

CREATE TABLE UserGroups (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    creation_date TIMESTAMP NOT NULL,
    creator_id INT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT FK_UserGroups_Creator FOREIGN KEY (creator_id) 
        REFERENCES Users(id) ON DELETE RESTRICT,
    INDEX IDX_UserGroups_Creator (creator_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- GroupMembers table

CREATE TABLE GroupMembers (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    join_date TIMESTAMP NOT NULL,
    member_status VARCHAR(20) NOT NULL,
    member_role VARCHAR(20) NOT NULL,
    user_id INT UNSIGNED NOT NULL,
    group_id INT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT FK_GroupMembers_User FOREIGN KEY (user_id) 
        REFERENCES Users(id) ON DELETE CASCADE,
    CONSTRAINT FK_GroupMembers_Group FOREIGN KEY (group_id) 
        REFERENCES UserGroups(id) ON DELETE CASCADE,
    CONSTRAINT UC_GroupMembers_UserGroup UNIQUE (user_id, group_id),
    INDEX IDX_GroupMembers_User (user_id),
    INDEX IDX_GroupMembers_Group (group_id),
    INDEX IDX_GroupMembers_Status (member_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Messages table

CREATE TABLE Messages (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    content TEXT NOT NULL,
    send_date TIMESTAMP NOT NULL,
    user_id INT UNSIGNED NOT NULL,
    group_id INT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT FK_Messages_User FOREIGN KEY (user_id) 
        REFERENCES Users(id) ON DELETE CASCADE,
    CONSTRAINT FK_Messages_Group FOREIGN KEY (group_id) 
        REFERENCES UserGroups(id) ON DELETE CASCADE,
    INDEX IDX_Messages_User (user_id),
    INDEX IDX_Messages_Group (group_id),
    INDEX IDX_Messages_Date (send_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Friendships table

CREATE TABLE Friendships (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    creation_date TIMESTAMP NOT NULL,
    user1_id INT UNSIGNED NOT NULL,
    user2_id INT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT FK_Friendships_User1 FOREIGN KEY (user1_id) 
        REFERENCES Users(id) ON DELETE CASCADE,
    CONSTRAINT FK_Friendships_User2 FOREIGN KEY (user2_id) 
        REFERENCES Users(id) ON DELETE CASCADE,
    CONSTRAINT UC_Friendship_Users UNIQUE (user1_id, user2_id),
    CONSTRAINT CHK_Different_Users CHECK (user1_id != user2_id),
    CONSTRAINT CHK_User_Order CHECK (user1_id < user2_id),
    INDEX IDX_Friendships_Users (user1_id, user2_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE Events (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    start_date TIMESTAMP NOT NULL,
    end_date TIMESTAMP NOT NULL,
    location VARCHAR(255),
    location_type VARCHAR(50),
    max_participants INT,
    is_private BOOLEAN DEFAULT FALSE,
    status VARCHAR(20) NOT NULL,
    creator_id INT UNSIGNED NOT NULL,
    group_id INT UNSIGNED,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT FK_Events_Creator FOREIGN KEY (creator_id) 
        REFERENCES Users(id) ON DELETE CASCADE,
    CONSTRAINT FK_Events_Group FOREIGN KEY (group_id) 
        REFERENCES UserGroups(id) ON DELETE SET NULL,
    INDEX idx_event_dates (start_date, end_date),
    INDEX idx_event_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE EventRSVPs (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    status VARCHAR(20) NOT NULL,
    response_date TIMESTAMP NOT NULL,
    notes TEXT,
    event_id INT UNSIGNED NOT NULL,
    user_id INT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT FK_EventRSVPs_Event FOREIGN KEY (event_id) 
        REFERENCES Events(id) ON DELETE CASCADE,
    CONSTRAINT FK_EventRSVPs_User FOREIGN KEY (user_id) 
        REFERENCES Users(id) ON DELETE CASCADE,
    CONSTRAINT UC_EventRSVPs_EventUser UNIQUE (event_id, user_id),
    INDEX idx_user_rsvps (user_id, status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE SharedResources (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    resource_type VARCHAR(50) NOT NULL,
    path TEXT NOT NULL,
    mime_type VARCHAR(100) NOT NULL,
    size INT NOT NULL,
    is_public BOOLEAN DEFAULT FALSE,
    creator_id INT UNSIGNED NOT NULL,
    parent_id INT UNSIGNED,
    metadata JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT FK_SharedResources_Creator FOREIGN KEY (creator_id) 
        REFERENCES Users(id) ON DELETE CASCADE,
    CONSTRAINT FK_SharedResources_Parent FOREIGN KEY (parent_id) 
        REFERENCES SharedResources(id) ON DELETE CASCADE,
    INDEX idx_resource_type (resource_type),
    INDEX idx_creator_resources (creator_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE ResourceAccess (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    access_type VARCHAR(20) NOT NULL,
    granted_at TIMESTAMP NOT NULL,
    expires_at TIMESTAMP,
    resource_id INT UNSIGNED NOT NULL,
    user_id INT UNSIGNED NOT NULL,
    granted_by_id INT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT FK_ResourceAccess_Resource FOREIGN KEY (resource_id) 
        REFERENCES SharedResources(id) ON DELETE CASCADE,
    CONSTRAINT FK_ResourceAccess_User FOREIGN KEY (user_id) 
        REFERENCES Users(id) ON DELETE CASCADE,
    CONSTRAINT FK_ResourceAccess_Grantor FOREIGN KEY (granted_by_id) 
        REFERENCES Users(id) ON DELETE CASCADE,
    CONSTRAINT UC_ResourceAccess_ResourceUser UNIQUE (resource_id, user_id),
    INDEX idx_user_access (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE EventResources (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    event_id INT UNSIGNED NOT NULL,
    resource_id INT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT FK_EventResources_Event FOREIGN KEY (event_id) 
        REFERENCES Events(id) ON DELETE CASCADE,
    CONSTRAINT FK_EventResources_Resource FOREIGN KEY (resource_id) 
        REFERENCES SharedResources(id) ON DELETE CASCADE,
    CONSTRAINT UC_EventResources UNIQUE (event_id, resource_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE Notifications (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    type ENUM('message', 'friend_request', 'event_invite', 'group_invite', 'comment', 'like', 'share', 'mention', 'system') NOT NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    priority ENUM('low', 'medium', 'high') NOT NULL DEFAULT 'medium',
    `read` BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP NULL,
    expires_at TIMESTAMP NULL,
    action_url TEXT,
    recipient_id INT UNSIGNED NOT NULL,
    sender_id INT UNSIGNED,
    relation_id INT UNSIGNED,
    metadata JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT FK_Notifications_Recipient FOREIGN KEY (recipient_id) 
        REFERENCES Users(id) ON DELETE CASCADE,
    CONSTRAINT FK_Notifications_Sender FOREIGN KEY (sender_id) 
        REFERENCES Users(id) ON DELETE SET NULL,
    INDEX idx_user_notifications (recipient_id, `read`, created_at),
    INDEX idx_notification_type (type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;