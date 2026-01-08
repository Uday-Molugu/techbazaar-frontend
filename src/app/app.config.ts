import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { routes } from './app.routes';
import { productReducer } from './core/store/reducers/product.reducer';
import { cartReducer } from './core/store/reducers/cart.reducer';
import { ProductEffects } from './core/store/effects/product.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),

    provideStore({
      products: productReducer,
      cart: cartReducer
    }),

    provideEffects([ProductEffects]),

    provideStoreDevtools({
      maxAge: 25,
      logOnly: false
    })
  ]
};
