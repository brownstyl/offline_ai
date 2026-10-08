package repository

import (
	"context"
	"fmt"

	"github.com/jackc/pgx/v5/pgxpool"
)

//pool collector and injector for users
type UserRepository struct {
	pool *pgxpool.Pool
}

//users info struct 
type User struct {
	UserId int
	PhoneNumber string
	FreeMessagesUsed int
	MessagesToday int 
	UserStatus string

}

func NewUserDatabase(pool *pgxpool.Pool)  *UserRepository {
	return &UserRepository{
		pool: pool,
	}
}

func (r *UserRepository)  FindByPhone(ctx context.Context, PhoneNumber string) (*User, error){
	user := &User{}

	query := `
		SELECT
		user_id,
		phone_number,
		free_messages_used,
		messages_today,
		user_status
		FROM users
		WHERE phone_number = $1
	`

	row := r.pool.QueryRow(ctx, query, PhoneNumber)

	err := row.Scan(
		&user.UserId,
		&user.PhoneNumber,
		&user.FreeMessagesUsed,
		&user.MessagesToday,
		&user.UserStatus,
	)

	if err != nil {
		return nil, fmt.Errorf("failed to find or create user %w", err)
	}
	return user, nil 
}



