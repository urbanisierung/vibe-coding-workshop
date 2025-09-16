// Edit Mode Simple (Go)
// Instruction Target: "Improve error handling: wrap returned errors with fmt.Errorf using %w; add sentinel errors where appropriate."
// Current state: returns raw errors without wrapping.

package main

import (
	"errors"
	"fmt"
	"os"
)

func readFile(path string) ([]byte, error) { // to enhance error handling
	b, err := os.ReadFile(path)
	if err != nil { // returns raw error
		return nil, err
	}
	return b, nil
}

func main() {
	_, err := readFile("missing.txt")
	if err != nil {
		fmt.Println("error:", err)
	}
}
