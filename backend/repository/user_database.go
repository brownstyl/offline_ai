package repository

import (
	"context"
	"errors"
	"fmt"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

// pool collector and injector for users
type UserRepository struct {
	pool *pgxpool.Pool
}

// users info struct
type User struct {
	UserId           int
	PhoneNumber      string
	FreeMessagesUsed int
	MessagesToday    int
	UserStatus       string
}

func NewUserDatabase(pool *pgxpool.Pool) *UserRepository {
	return &UserRepository{
		pool: pool,
	}
}

// implimentation of the FindByPhone method to find or create a user by phone number.
func (r *UserRepository) FindByPhone(ctx context.Context, phoneNumber string) (*User, error) {
	users := &User{}

	query := `
		INSERT INTO users (phone_number)
		VALUES ($1)
		ON CONFLICT (phone_number)
		DO UPDATE SET
			messages_today = users.messages_today + 1,
			last_message_at = CURRENT_TIMESTAMP
		RETURNING
			user_id,
			phone_number,
			free_messages_used,
			messages_today,
			user_status
	`

	row := r.pool.QueryRow(ctx, query, phoneNumber)

	err := row.Scan(
		&users.UserId,
		&users.PhoneNumber,
		&users.FreeMessagesUsed,
		&users.MessagesToday,
		&users.UserStatus,
	)

	//log error if user not found or created.
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, nil // User not found, return nil without error
		}
		return nil, fmt.Errorf("failed to find or create user %w", err)
	}
	return users, nil
}
