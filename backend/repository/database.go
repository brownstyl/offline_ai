package repository

import (
	"context"
	"fmt"
	"os"

	"github.com/jackc/pgx/v5/pgxpool"
)


func NewDatabase(cxt context.Context) (*pgxpool.Pool, error) {
	//get environment variable from /server .env which denote our databse connection with supabase
	databaseURL := os.Getenv("DATABASE_URL")
	//check for empty response
	if databaseURL == "" {
		return nil, fmt.Errorf("DatabaseURL coontains no connection in your environment.")
	}

	pool, err := pgxpool.New()
}
