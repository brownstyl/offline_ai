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

// Postgres connection pool which creates the newuserdatabase and stores it in the pool and gives it main to evaluate.
func NewUserDatabase(pool *pgxpool.Pool) *UserRepository {
	return &UserRepository{
		pool: pool,
	}
}

// implimentation of the FindByPhone method to find or create a user by phone number.
func (r *UserRepository) FindByPhone(ctx context.Context, phoneNumber string) (*User, error) {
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
	//Execute the query and scan the result into the user struct
	row := r.pool.QueryRow(ctx, query, phoneNumber)

	err := row.Scan(
		&user.UserId,
		&user.PhoneNumber,
		&user.FreeMessagesUsed,
		&user.MessagesToday,
		&user.UserStatus,
	)

	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, errors.New("user not found")
		}
		return nil, fmt.Errorf("error scanning user row: %w", err)
	}
	return user, nil
}

func (r *UserRepository) CreateUser(ctx context.Context, phoneNumber string) (*User, error) {
	user := &User{}

	query := `
		INSERT INTO users (
			phone_number
			) 
		VALUES (
			$1)
		RETURNING 
			user_id,
			phone_number,
			free_messages_used,
			messages_today,
			user_status
	`
	row := r.pool.QueryRow(ctx, query, phoneNumber)

	err := row.Scan(
		&user.UserId,
		&user.PhoneNumber,
		&user.FreeMessagesUsed,
		&user.MessagesToday,
		&user.UserStatus,
	)

	if err != nil {
		return nil, fmt.Errorf("failed to create user: %w", err)
	}
	return user, nil

}
