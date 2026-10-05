package repository

import (
	"github.com/jackc/pgx/v5/pgxpool"
)

type UserRepository struct {
	pool *pgxpool.Pool
}


func NewUserDatabase(pool *pgxpool.Pool)  *UserRepository {
	return &UserRepository{
		pool: pool,
	}
}



