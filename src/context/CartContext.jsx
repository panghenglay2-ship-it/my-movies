import { createContext, useContext, useReducer } from "react";

// Initial state
const initialState = {
  items: [],
};

// Reducer
function cartReducer(state, action) {
  switch (action.type) {

    case "ADD_ITEM": {
      const exists = state.items.find((i) => i.id === action.payload.id);
      if (exists) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.payload.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }],
      };
    }

    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((i) => i.id !== action.payload),
      };

    case "INCREASE":
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload ? { ...i, quantity: i.quantity + 1 } : i
        ),
      };

    case "DECREASE":
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload && i.quantity > 1
            ? { ...i, quantity: i.quantity - 1 }
            : i
        ),
      };

    case "CLEAR_CART":
      return initialState;

    default:
      return state;
  }
}

// Create context
const CartContext = createContext();

// Provider
export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addItem = (movie) => dispatch({ type: "ADD_ITEM", payload: movie });
  const removeItem = (id) => dispatch({ type: "REMOVE_ITEM", payload: id });
  const increase = (id) => dispatch({ type: "INCREASE", payload: id });
  const decrease = (id) => dispatch({ type: "DECREASE", payload: id });
  const clearCart = () => dispatch({ type: "CLEAR_CART" });

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = state.items.reduce(
    (sum, i) => sum + i.quantity * 9.99, 0
  );

  return (
    <CartContext.Provider
      value={{ items: state.items, addItem, removeItem, increase, decrease, clearCart, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Custom hook
export function useCart() {
  return useContext(CartContext);
}
