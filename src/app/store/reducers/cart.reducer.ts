export interface CartState {
  items: Product[];
}

const initialState: CartState = {
  items: []
};

export const cartReducer = createReducer(
  initialState,
  on(addToCart, (state, { product }) => ({
    ...state,
    items: [...state.items, product]
  })),
  on(removeFromCart, (state, { productId }) => ({
    ...state,
    items: state.items.filter(p => p.id !== productId)
  }))
);