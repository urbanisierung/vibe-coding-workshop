// Edit Mode Very Complex (Go)
// Instruction Target:
// "Refactor this package to remove global mutable state: inject dependencies via interfaces, add constructor functions, and provide a deterministic test seam via an in-memory implementation. Preserve exported function names."
// Current state: global vars and tight coupling.

package service

import (
	"fmt"
	"math/rand"
)

var dbConnection = &realDB{} // global mutable state to remove

// Simulated DB layer
 type realDB struct{}

func (r *realDB) Get(key string) (string, error) {
	if rand.Intn(10) == 0 {
		return "", fmt.Errorf("random failure")
	}
	return "value:" + key, nil
}

// Public API (to keep signatures):
func FetchValue(key string) (string, error) { // will need dependency injection path
	return dbConnection.Get(key)
}
