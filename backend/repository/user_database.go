package repository

import (
	"context"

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

func (r *UserRepository)  FindByPhone(ctx context.Context) (*User, error){
	

}



