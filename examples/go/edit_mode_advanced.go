// Edit Mode Advanced (Go)
// Instruction Target:
// "Replace manual goroutine + channel worker supervision with a context-aware worker pool; include cancellation on first error while draining remaining tasks gracefully."
// Current state: naive goroutine launch without proper cancellation.

package main

import (
	"fmt"
	"math/rand"
	"time"
)

func process(n int) error {
	time.Sleep(time.Duration(rand.Intn(40)) * time.Millisecond)
	if n%13 == 0 {
		return fmt.Errorf("failed on %d", n)
	}
	return nil
}

func main() {
	errs := make(chan error)
	for i := 0; i < 50; i++ { // naive fan-out
		go func(v int) {
			errs <- process(v)
		}(i)
	}
	failures := 0
	for i := 0; i < 50; i++ {
		if err := <-errs; err != nil {
			failures++ // no cancellation logic yet
		}
	}
	fmt.Println("failures", failures)
}
