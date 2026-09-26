CREATE TYPE user_status_type AS ENUM(
    'active',
    'suspended', 
    'blocked'
);

CREATE TABLE users (
    user_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    phone_number VARCHAR(14) NOT NULL UNIQUE,
    
    free_messages_used INT DEFAULT 0,
    messages_today INT DEFAULT 0,

    is_premium BOOLEAN DEFAULT FALSE,
    user_status user_status_type DEFAULT 'active',  

    last_message_at TIMESTAMPTZ DEFAULT NULL, 
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP, 
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);