package repository

import (
	"context"
	"github.com/jackc/pgx/v5/pgxpool"
	
)

type ConversationRepository struct {
	pool *pgxpool.Pool
}

func NewConversationRepository(pool *pgxpool.Pool) *ConversationRepository {
	return &ConversationRepository {
		pool: pool,
	}
}

func (r *ConversationRepository) SaveConversation(ctx context.Context, userId int, message string, ai_reply string ) error {

}