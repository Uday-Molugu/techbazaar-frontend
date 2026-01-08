export interface ProductState {
  products: Product[];
}

const initialState = {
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
  on(loadProductsSuccess, (state, { products }) => ({ ...state, products }))
);