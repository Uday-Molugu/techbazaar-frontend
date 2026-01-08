import { createReducer, on } from '@ngrx/store';
import * as CartActions from '../actions/cart.actions';
import { Product } from '../../models/product.model';

export interface CartState {
  items: Product[];
}

export const initialState: CartState = {
  items: []
};

export const cartReducer = createReducer(
  initialState,
  on(CartActions.addToCart, (state, { product }) => ({ ...state, items: [...state.items, product] })),
  on(CartActions.removeFromCart, (state, { productId }) => ({
    ...state,
    items: state.items.filter(p => p.id !== productId)
  }))
);
