--POSTGRESS DATA BASE MANAGEMENT...

--create uuid automatic
CREATE EXTENSION IF NOT EXISTS pgcrypto;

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

    -- TODO:
    -- Add trigger later to auto-update updated_at.
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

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
    request_id UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,

    user_id INT NOT NULL, --users(user_id)connection bond.
    question TEXT NOT NULL,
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

CREATE TYPE event_type AS ENUM(
    'webhook_received',
    'user_created',
    'user_found',
    'queued',
    'processing_started',
    'reply_completed',
    'sms_sent',
    'cache_hit',
    'cache_miss'
);

CREATE TYPE event_status_type AS ENUM(
    'success',
    'failed'
);

CREATE TABLE events (
    event_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    request_id UUID NOT NULL,

    conversation_id INT NOT NULL,

    event_type event_type NOT NULL,
    event_status event_status_type DEFAULT 'success',

    messages TEXT,

    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_event_conversation_id
        FOREIGN KEY (conversation_id) REFERENCES conversations(conversation_id)
            ON DELETE RESTRICT
);



CREATE TABLE cache (
    cache_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    normalized_question TEXT NOT NULL UNIQUE,

    cache_reply TEXT NOT NULL, 
    hit_count INT DEFAULT 0,

    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP, 
    last_used_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP

);