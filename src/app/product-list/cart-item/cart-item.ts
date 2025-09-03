import { ChangeDetectionStrategy, Component, output, input } from '@angular/core';
import { Product } from '../products';

@Component({
  selector: 'cart-item',
  templateUrl: './cart-item.html',
  styleUrl: './cart-item.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CartItem {
  product = input.required<Product>();
  toggleCart = output<Product>();
}