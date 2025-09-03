import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { CartItem } from './cart-item/cart-item';
import { Product, PRODUCTS } from './products';

@Component({
  selector: 'product-list',
  imports: [CartItem],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductList {
  products = signal<Product[]>(PRODUCTS);
  cart = signal<Product[]>([]);

  totalItems = computed(() => this.cart().length);
  totalCost = computed(() => this.cart().reduce((sum: number, p: Product) => sum + p.price, 0));

  handleToggleCart(product: Product) {
    this.products.update((currentProducts: Product[]) => {
      const productToUpdate = currentProducts.find((p: Product) => p.id === product.id);
      
      if (!productToUpdate) {
        return currentProducts;
      }

      productToUpdate.isAdded = !productToUpdate.isAdded;

      if (productToUpdate.isAdded) {
        this.cart.update((cart: Product[]) => [...cart, productToUpdate]);
      } else {
        this.cart.update((cart: Product[]) => cart.filter((item: Product) => item.id !== productToUpdate.id));
      }
      
      console.log('Cart updated:', this.cart());

      return [...currentProducts];
    });
  }
}