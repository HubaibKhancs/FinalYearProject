import React, { createContext, useContext, useMemo, useReducer } from 'react';

const CartContext = createContext(null);

const actionTypes = {
  ADD: 'ADD',
  REMOVE: 'REMOVE',
  CLEAR: 'CLEAR',
  INCREMENT: 'INCREMENT',
  DECREMENT: 'DECREMENT',
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case actionTypes.ADD: {
      const incoming = action.payload;
      const existing = state.items.find((item) => item.id === incoming.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === incoming.id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { ...incoming, quantity: 1 }],
      };
    }
    case actionTypes.INCREMENT: {
      const id = action.payload;
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        ),
      };
    }
    case actionTypes.DECREMENT: {
      const id = action.payload;
      return {
        ...state,
        items: state.items
          .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
          .filter((item) => item.quantity > 0),
      };
    }
    case actionTypes.REMOVE: {
      const id = action.payload;
      return { ...state, items: state.items.filter((item) => item.id !== id) };
    }
    case actionTypes.CLEAR:
      return { ...state, items: [] };
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  const addToCart = (product) => dispatch({ type: actionTypes.ADD, payload: product });
  const increment = (id) => dispatch({ type: actionTypes.INCREMENT, payload: id });
  const decrement = (id) => dispatch({ type: actionTypes.DECREMENT, payload: id });
  const remove = (id) => dispatch({ type: actionTypes.REMOVE, payload: id });
  const clear = () => dispatch({ type: actionTypes.CLEAR });

  const value = useMemo(() => {
    const itemCount = state.items.reduce((acc, item) => acc + item.quantity, 0);
    return {
      items: state.items,
      itemCount,
      addToCart,
      increment,
      decrement,
      remove,
      clear,
    };
  }, [state.items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
};

