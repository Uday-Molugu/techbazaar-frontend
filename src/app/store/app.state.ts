import { ProductState } from './reducers/product.reducer';
import { CartState } from './reducers/cart.reducer';

export interface AppState {
  products: ProductState;
  cart: CartState;
}