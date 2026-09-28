--POSTGRESS DATA BASE MANAGEMENT...

CREATE TYPE user_status_type AS ENUM(
    'active',
    'suspended', 
    'blocked'
);

CREATE TABLE users (
    user_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    phone_number VARCHAR(20) NOT NULL UNIQUE,
    
    free_messages_used INT DEFAULT 0,
    messages_today INT DEFAULT 0,

    user_status user_status_type DEFAULT 'active',  

    last_message_at TIMESTAMPTZ DEFAULT NULL, 
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP, 
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);


--create uuid automatic
CREATE EXTENSION IF NOT EXISTS pgcrypto;
--state of conversation/message 
CREATE TYPE conversation_status_type AS ENUM(
    'queued', 
    'processing',
    'completed',
    'failed'
);
--users conversation table
CREATE TABLE conversations (
    conversation_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, 
    request_id UUID DEFAULT gen_random_uuid() UNIQUE,

    user_id INT NOT NULL, --users(user_id)connection bond.
    questions TEXT NOT NULL,
    ai_reply TEXT, 

    conversation_status conversation_status_type DEFAULT 'queued', 

    --sms conversation logics
    reply_budget INT NOT NULL,
    reply_length INT DEFAULT 0,
    sms_segments INT DEFAULT 1,
    was_truncated BOOLEAN DEFAULT FALSE,

    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    processing_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,

    --foreign key conversation referencing user id.
    CONSTRAINT fk_conversation_user_id
        FOREIGN KEY (user_id) REFERENCES users(user_id)
            ON DELETE RESTRICT
);





