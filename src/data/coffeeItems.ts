import { CoffeeItem } from '../types/coffee';

/**
 * Standard Bangladesh cafe VAT rate (5%) and Taka formatter.
 */
export const VAT_RATE = 0.05;

export function formatTaka(amount: number): string {
  const hasFraction = Math.abs(amount % 1) > 0.001;
  const formatted = amount.toLocaleString('en-BD', {
    minimumFractionDigits: hasFraction ? 2 : 0,
    maximumFractionDigits: 2,
  });
  return `Tk ${formatted}`;
}

/**
 * Default menu items for the Coffeeshop app with Bangladeshi Taka (Tk) pricing.
 */
export const COFFEE_ITEMS: CoffeeItem[] = [
  {
    id: 'espresso',
    name: 'Double Espresso',
    category: 'Hot Espresso',
    price: 220,
    description: 'Rich double shot extracted under high pressure with thick hazelnut crema.',
    originNote: 'Single Origin · 60 ml',
    imageUrl: '/src/assets/images/coffee_espresso_cup_1797011091193.jpg',
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    category: 'Milk Coffee',
    price: 320,
    description: 'Equal parts rich espresso, steamed milk, and velvety microfoam dusted with cocoa.',
    originNote: 'House Blend · 180 ml',
    imageUrl: '/src/assets/images/coffee_cappuccino_art_1797011091207.jpg',
  },
  {
    id: 'caffe-latte',
    name: 'Caffè Latte',
    category: 'Milk Coffee',
    price: 340,
    description: 'Smooth double espresso balanced with silky steamed milk and light foam.',
    originNote: 'House Blend · 280 ml',
    imageUrl: '/src/assets/images/coffee_caffe_latte_1797011092398.jpg',
  },
  {
    id: 'iced-americano',
    name: 'Iced Americano',
    category: 'Iced Coffee',
    price: 280,
    description: 'Bold espresso poured over crystal-clear ice and chilled spring water.',
    originNote: 'Single Origin · 350 ml',
    imageUrl: '/src/assets/images/coffee_iced_americano_1797011091871.jpg',
  },
  {
    id: 'caffe-mocha',
    name: 'Caffè Mocha',
    category: 'Milk Coffee',
    price: 380,
    description: 'Dark artisan chocolate melted into fresh espresso and topped with steamed milk.',
    originNote: 'Dark Cocoa · 280 ml',
    imageUrl: '/src/assets/images/coffee_chocolate_mocha_1797011092424.jpg',
  },
  {
    id: 'caramel-macchiato',
    name: 'Iced Caramel Macchiato',
    category: 'Iced Coffee',
    price: 420,
    description: 'Cold milk layered over ice, marked with espresso and golden caramel drizzle.',
    originNote: 'House Caramel · 350 ml',
    imageUrl: '/src/assets/images/coffee_caramel_macchiato_1797011093723.jpg',
  },
];

/**
 * Valid demo credentials matching a classic WinForms hardcoded login check.
 * Any of these pairs will sign in; invalid entries show an inline error alert.
 */
export const DEMO_ACCOUNTS: Array<{ username: string; password: string; role: string }> = [
  { username: 'admin', password: '1234', role: 'Store Manager' },
  { username: 'barista', password: 'coffee', role: 'Lead Barista' },
];
