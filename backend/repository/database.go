package repository

import (
	"context"
	"fmt"
	"os"

	"github.com/jackc/pgx/v5/pgxpool"
)

func NewDatabase(ctx context.Context) (*pgxpool.Pool, error) {
	//get environment variable from /server .env which denote our databse connection with supabase
	databaseURL := os.Getenv("DATABASE_URL")

	//check for empty response that was loaded from the environment
	if databaseURL == "" {
		return nil, fmt.Errorf("DatabaseURL is not set in the environment.")
	}

	//create the connection pool
	pool, err := pgxpool.New(ctx, databaseURL)
	if err != nil {
		return nil, fmt.Errorf("failed to establish a new pool request: %w", err)
	}

	//ensure the connection inside the pool are still active and valid
	if err := pool.Ping(ctx); err != nil {
		//close the pool if an error ever occured,
		pool.Close()
		return nil, fmt.Errorf("Database ping failed!: %w", err)
	}
	return pool, nil
}
