/**
 * Core domain types for the Coffeeshop application.
 * Mirrors the original WinForms CoffeItem / Item model with web-friendly fields.
 */

export type CoffeeCategory = 'All' | 'Hot Espresso' | 'Milk Coffee' | 'Iced Coffee';

export interface CoffeeItem {
  id: string;
  name: string;
  category: Exclude<CoffeeCategory, 'All'>;
  price: number;
  description: string;
  imageUrl: string;
  originNote: string;
}

export interface CartItem {
  item: CoffeeItem;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  cashier: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  createdAt: string;
}
