// Edit Mode Very Complex (Java)
// Instruction Target:
// "Split this 300-line class into cohesive smaller classes (Single Responsibility). Introduce an interface for the pluggable strategy portion. Maintain original public facade class with same methods delegating to new components."
// Current state: Monolithic placeholder simulating responsibilities.

import java.util.*;

public class EditModeVeryComplex {
    private final Map<String, Integer> counts = new HashMap<>(); // metrics + logic mixed

    // Strategy-like behavior inline (to extract)
    public String process(String input) {
        if (input == null || input.isBlank()) {
            track("blank");
            return "";
        }
        String cleaned = input.trim().toLowerCase(Locale.ROOT);
        if (cleaned.startsWith("x")) {
            track("prefixed");
            return cleaned + ":X";
        }
        track("normal");
        return cleaned;
    }

    public Map<String, Integer> metrics() { // to keep public API
        return counts;
    }

    private void track(String k) {
        counts.merge(k, 1, Integer::sum);
    }
}
