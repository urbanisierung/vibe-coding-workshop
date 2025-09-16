// Edit Mode Advanced (Java)
// Instruction Target:
// "Refactor this service: introduce a small immutable config record, replace manual thread management with CompletableFuture, and add a timeout path that returns a fallback value. Keep existing public method names."
// Current state: manual thread management, no config abstraction, no timeout fallback.

import java.util.concurrent.*;

public class EditModeAdvanced {
    private final ExecutorService executor = Executors.newFixedThreadPool(4); // to revisit

    public String fetchData(String id) { // to refactor with CompletableFuture
        try {
            Future<String> f = executor.submit(() -> simulateRemote(id));
            return f.get();
        } catch (Exception e) {
            return null; // simplistic
        }
    }

    private String simulateRemote(String id) throws InterruptedException {
        Thread.sleep(50);
        return "DATA:" + id;
    }
}
