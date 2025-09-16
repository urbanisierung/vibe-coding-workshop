// Edit Mode Simple (Java)
// Instruction Target: "Add nullability annotations (Jakarta or JetBrains) to public methods; no logic changes."
// Current state: missing annotations.

import java.util.Objects;

public class EditModeSimple {
    public String greet(String name) { // to annotate
        if (name == null) {
            return "Hello, world";
        }
        return "Hello, " + name;
    }

    public Integer add(Integer a, Integer b) { // to annotate
        return (a == null ? 0 : a) + (b == null ? 0 : b);
    }
}
