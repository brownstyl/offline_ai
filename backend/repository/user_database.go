package repository

import (

)

type UserRepository struct {
	pool *pgxpool.Pool
}

func NewUserDatabase(pool *pgxpool.Pool)  