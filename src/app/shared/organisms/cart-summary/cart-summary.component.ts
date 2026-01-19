import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { Product } from '../../../core/models/product.model';
import { CartItemComponent } from '../../molecules/cart-items/cart-item.component';
import {
  selectCartItems,
  selectCartTotal
} from '../../../core/store/selectors/cart.selectors';
//import { removeFromCart } from '../../../core/store/actions/cart.actions';

@Component({
  selector: 'app-cart-summary',
  standalone: true,
  imports: [CommonModule, CartItemComponent],
  templateUrl: './cart-summary.component.html',
  styleUrls: ['./cart-summary.component.scss']
})
export class CartSummaryComponent {
  cartItems$: Observable<any[]> = this.store.select(selectCartItems);
  total$: Observable<number> = this.store.select(selectCartTotal);

  @Output() close = new EventEmitter<void>();

  constructor(private store: Store) {}

  /*remove(productId: number) {
    this.store.dispatch(removeFromCart({ productId }));
  }*/
}
