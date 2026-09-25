package handlers

import (
	"fmt"
	"net/http"
	"os"
)

func HandleHome(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		//log errors if constraints are violated or not met
		http.Error(w, "Only Get Request Is Allowed", http.StatusNotFound)
		return
	}
	workingDir, err := os.Getwd()

	if err != nil {
		fmt.Println("Error:", err)
		return
	}

	fmt.Println("Go is running from:", workingDir)
	fmt.Println("HandleHome was called")
	//file := "../frontend/index.html"

	// _, err := os.Stat(file)

	// if err != nil {
	//     fmt.Println("File error:", err)
	//     http.Error(w, "File not found", http.StatusNotFound)
	//     return
	// }

	http.ServeFile(w, r, "frontend/index.html")

}
