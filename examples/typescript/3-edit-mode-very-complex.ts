// Edit Mode Very Complex (TypeScript)
// Instruction Target:
// "Transform this Redux slice into a Zustand store: preserve action semantics; remove unused selectors; add a derived computed property for 'activeCount'. Update types accordingly but don't touch unrelated files."
// Current state: Simulated Redux-like slice with unused selector and missing derived computation.

interface Item {
  id: string;
  active: boolean;
}

interface State {
  items: Item[];
}

const initialState: State = { items: [] };

// Actions (Redux style currently)
export const actions = {
  add(item: Item) {
    return { type: "add", payload: item } as const;
  },
  toggle(id: string) {
    return { type: "toggle", payload: id } as const;
  },
  clearInactive() {
    return { type: "clearInactive" } as const;
  },
};

type Action =
  | ReturnType<typeof actions.add>
  | ReturnType<typeof actions.toggle>
  | ReturnType<typeof actions.clearInactive>;

export function reducer(state: State = initialState, action: Action): State {
  switch (action.type) {
    case "add":
      return { ...state, items: [...state.items, action.payload] };
    case "toggle":
      return {
        ...state,
        items: state.items.map((it) =>
          it.id === action.payload ? { ...it, active: !it.active } : it
        ),
      };
    case "clearInactive":
      return { ...state, items: state.items.filter((it) => it.active) };
    default:
      return state;
  }
}

// Unused selector (to be removed):
export const selectAllIds = (s: State) => s.items.map((i) => i.id);

// Placeholder for future derived property activeCount once converted.
