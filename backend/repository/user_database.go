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

//implimentation of the FindByPhone method to find or create a user by phone number.
func (r *UserRepository)  FindByPhone(ctx context.Context, phoneNumber string) (*User, error){
	user := &User{}

	query := `
		INSERT INTO users (phone_number)
		VALUES ($1)
		ON CONFLICT (phone_number)
		DO UPDATE SET
			messages_today = user.messages_today + 1,
			last_message_at = CURRENT_TIMESTAMP
	`

	row := r.pool.QueryRow(ctx, query, phoneNumber)

	err := row.Scan(
		&user.UserId,
		&user.PhoneNumber,
		&user.FreeMessagesUsed,
		&user.MessagesToday,
		&user.UserStatus,
	)

	//log error if user not found or created.
	if err != nil {
		return nil, fmt.Errorf("failed to find or create user %w", err)
	}
	
	return user, nil 
}



