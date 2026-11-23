package repository

import (
	"context"
	"fmt"

	"github.com/jackc/pgx/v5/pgxpool"
)

type ConversationRepository struct {
	pool *pgxpool.Pool
}

func NewConversationRepository(pool *pgxpool.Pool) *ConversationRepository {
	return &ConversationRepository{
		pool: pool,
	}
}

func (r *ConversationRepository) SaveConversation(ctx context.Context, userID int, message string, aiReply string) error {
	query := `INSERT INTO conversations (user_id, question, ai_reply, reply_budget)
		VALUES ($1, $2, $3, $4)`

	_, err := r.pool.Exec(ctx, query, userID, message, aiReply, len(aiReply))
	if err != nil {
		return fmt.Errorf("failed to save conversation: %w", err)
	}

	return nil
}
