import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { CartSummaryComponent } from '../cart-summary/cart-summary.component';
import {selectCartCount, selectCartTotal} from '../../../core/store/selectors/cart.selectors';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, CartSummaryComponent],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  open = false;

  totalItems$: Observable<number> =
    this.store.select(selectCartCount);

  constructor(private store: Store) {}

  toggle() {
    this.open = !this.open;
  }
  closeCart() {
    this.open = false;
  }
}
