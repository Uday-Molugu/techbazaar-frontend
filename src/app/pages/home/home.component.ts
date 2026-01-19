import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../shared/organisms/navbar/navbar.component';

import { loadProducts } from '../../core/store/actions/product.actions';
import { ProductListComponent } from '../../shared/organisms/product-list/product-list.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ProductListComponent, NavbarComponent],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  constructor(private store: Store) {}

  ngOnInit() {
    this.store.dispatch(loadProducts());
  }
}
