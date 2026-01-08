import { createReducer, on } from '@ngrx/store';
import * as ProductActions from '../actions/product.actions';
import { Product } from '../../models/product.model';

export interface ProductState {
  products: Product[];
}

export const initialState: ProductState = {
   products: [
    {
      id: 1,
      name: 'MacBook Pro',
      category: 'Apple Laptop',
      price: 2499,
      imageUrl: 'assets/images/macbook.jpg'
    },
    {
      id: 2,
      name: 'Dell XPS',
      category: 'Dell Laptop',
      price: 1999,
      imageUrl: 'assets/images/dell-xps.jpg'
    }
  ]
};

export const productReducer = createReducer(
  initialState,
  on(ProductActions.loadProductsSuccess, (state, { products }) => ({ ...state, products }))
);
