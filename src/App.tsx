import { useEffect, useMemo, useState } from 'react';
import { Moon, Search, ShoppingBag, Sun } from 'lucide-react';
import { CartSidebar } from './components/CartSidebar';
import { CoffeeCard } from './components/CoffeeCard';
import { LoginScreen } from './components/LoginScreen';
import { OrderHistoryModal } from './components/OrderHistoryModal';
import { OrderReceiptModal } from './components/OrderReceiptModal';
import { COFFEE_ITEMS, VAT_RATE, formatTaka } from './data/coffeeItems';
import { CartItem, CoffeeCategory, CoffeeItem, OrderRecord } from './types/coffee';

const CATEGORIES: CoffeeCategory[] = ['All', 'Hot Espresso', 'Milk Coffee', 'Iced Coffee'];

const STORAGE_KEYS = {
  user: 'coffeeshop_user',
  theme: 'coffeeshop_theme',
  orders: 'coffeeshop_orders_bdt_v1',
};

export default function App() {
  // Authentication state (mirrors WinForms LoginForm -> MainForm transition)
  const [currentUser, setCurrentUser] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.user);
    } catch {
      return null;
    }
  });

  // Theme state (Warm Cream light mode vs Dark Roast dark mode)
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.theme) === 'dark';
    } catch {
      return false;
    }
  });

  // Menu filtering state
  const [selectedCategory, setSelectedCategory] = useState<CoffeeCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Live shopping cart state
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isMobileCartOpen, setIsMobileCartOpen] = useState(false);

  // Order history & checkout receipt state
  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.orders);
      return saved ? (JSON.parse(saved) as OrderRecord[]) : [];
    } catch {
      return [];
    }
  });
  const [receiptOrder, setReceiptOrder] = useState<OrderRecord | null>(null);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [isDark]);

  // Persist order history
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }, [orders]);

  const handleLoginSuccess = (username: string) => {
    setCurrentUser(username);
    try {
      localStorage.setItem(STORAGE_KEYS.user, username);
    } catch {
      // Ignore storage errors
    }
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    setCartItems([]);
    setIsMobileCartOpen(false);
    setIsHistoryOpen(false);
    setReceiptOrder(null);
    try {
      localStorage.removeItem(STORAGE_KEYS.user);
    } catch {
      // Ignore storage errors
    }
  };

  // Cart handlers
  const handleAddToCart = (coffee: CoffeeItem) => {
    setCartItems((prev) => {
      const existing = prev.find((entry) => entry.item.id === coffee.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === coffee.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { item: coffee, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((entry) => entry.item.id !== itemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    const subtotal = cartItems.reduce(
      (sum, entry) => sum + entry.item.price * entry.quantity,
      0
    );
    const tax = subtotal * VAT_RATE;
    const total = subtotal + tax;

    const newOrder: OrderRecord = {
      id: String(1000 + orders.length + 1),
      cashier: currentUser || 'staff',
      items: cartItems,
      subtotal,
      tax,
      total,
      createdAt: new Date().toISOString(),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
    setIsMobileCartOpen(false);
    setReceiptOrder(newOrder);
  };

  // Filtered menu items
  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return COFFEE_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Derived cart totals for mobile summary bar
  const cartCount = cartItems.reduce((sum, entry) => sum + entry.quantity, 0);
  const cartSubtotal = cartItems.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );
  const cartTotal = cartSubtotal * (1 + VAT_RATE);

  const getQuantityInCart = (itemId: string) =>
    cartItems.find((entry) => entry.item.id === itemId)?.quantity ?? 0;

  // Show LoginScreen until signed in
  if (!currentUser) {
    return (
      <LoginScreen
        onLoginSuccess={handleLoginSuccess}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF6F0] dark:bg-[#16100C] text-[#2C1810] dark:text-[#F7EFE6] transition-colors duration-200 flex flex-col">
      {/* Three-Zone Top Bar */}
      <header className="border-b border-[#E6DDD0] dark:border-[#3A2B22] bg-[#FFFDF9]/90 dark:bg-[#1B130E]/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="font-display text-2xl font-bold tracking-tight text-[#2C1810] dark:text-[#F7EFE6] whitespace-nowrap shrink-0"
          >
            Coffeeshop
          </a>

          {/* Zone 2: Concise Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5C3D2E] dark:text-[#C5AE9B]"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`hover:text-[#2C1810] dark:hover:text-[#F7EFE6] hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedCategory === 'All'
                  ? 'text-[#2C1810] dark:text-[#F7EFE6] underline'
                  : ''
              }`}
            >
              All Menu
            </button>
            <button
              type="button"
              onClick={() => setSelectedCategory('Hot Espresso')}
              className={`hover:text-[#2C1810] dark:hover:text-[#F7EFE6] hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedCategory === 'Hot Espresso'
                  ? 'text-[#2C1810] dark:text-[#F7EFE6] underline'
                  : ''
              }`}
            >
              Espresso
            </button>
            <button
              type="button"
              onClick={() => setSelectedCategory('Iced Coffee')}
              className={`hover:text-[#2C1810] dark:hover:text-[#F7EFE6] hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedCategory === 'Iced Coffee'
                  ? 'text-[#2C1810] dark:text-[#F7EFE6] underline'
                  : ''
              }`}
            >
              Iced Drinks
            </button>
            <button
              type="button"
              onClick={() => setIsHistoryOpen(true)}
              className="hover:text-[#2C1810] dark:hover:text-[#F7EFE6] hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
            >
              Orders ({orders.length})
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleSignOut}
              className="px-4 py-2 rounded-xl bg-[#EFE6D8] hover:bg-[#E4D6C3] dark:bg-[#2C2018] dark:hover:bg-[#3A2B22] text-[#2C1810] dark:text-[#F7EFE6] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3F17]"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main id="menu" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-12">
        {/* Storefront Intro & Controls Toolbar */}
        <section className="mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-medium text-[#7A5C48] dark:text-[#C5AE9B] mb-1.5">
                Signed in as {currentUser}
                <span className="mx-1.5" aria-hidden="true">
                  ·
                </span>
                <span>Counter Register</span>
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-balance">
                Freshly Brewed Menu
              </h1>
            </div>

            {/* Workspace Toolbar Controls: Theme & Order History (mobile accessible) */}
            <div className="flex items-center gap-2.5 self-start md:self-auto">
              <button
                type="button"
                onClick={() => setIsHistoryOpen(true)}
                className="md:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E2D6C7] dark:border-[#3A2B22] bg-[#FFFDF9] dark:bg-[#221812] text-xs font-medium text-[#3D2418] dark:text-[#EADFD4] whitespace-nowrap shrink-0 tabular-nums"
              >
                Orders ({orders.length})
              </button>
              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#E2D6C7] dark:border-[#3A2B22] bg-[#FFFDF9] dark:bg-[#221812] hover:bg-[#F3ECE2] dark:hover:bg-[#2C2018] text-xs font-medium text-[#3D2418] dark:text-[#EADFD4] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3F17]"
              >
                {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                <span>{isDark ? 'Warm Cream' : 'Dark Roast'}</span>
              </button>
            </div>
          </div>

          {/* Search Bar & Category Filter Segmented Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Coffee categories"
              className="flex items-center gap-1 p-1 rounded-xl bg-[#EFE6D8] dark:bg-[#241A14] overflow-x-auto"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3F17] ${
                      isActive
                        ? 'bg-[#FFFDF9] dark:bg-[#3A2B22] text-[#2C1810] dark:text-[#F7EFE6] shadow-sm'
                        : 'text-[#6E5647] dark:text-[#C5AE9B] hover:text-[#2C1810] dark:hover:text-[#F7EFE6]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#8C6D5A] dark:text-[#B49A86] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search drinks..."
                aria-label="Search coffee menu"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FFFDF9] dark:bg-[#221812] border border-[#E2D6C7] dark:border-[#3A2B22] text-sm text-[#2C1810] dark:text-[#F7EFE6] placeholder:text-[#9D8372] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3F17]"
              />
            </div>
          </div>
        </section>

        {/* Two-Column POS Layout: Menu Grid (left) + Live Order Cart (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <section
            aria-label="Coffee Menu"
            className="lg:col-span-8"
          >
            {filteredItems.length === 0 ? (
              <div className="p-12 text-center bg-[#FFFDF9] dark:bg-[#221812] border border-[#E6DDD0] dark:border-[#3A2B22] rounded-2xl">
                <p className="font-display text-lg font-semibold mb-1">
                  No matching drinks found
                </p>
                <p className="text-sm text-[#6E5647] dark:text-[#C5AE9B] mb-4">
                  Try clearing your search or choosing another category.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 rounded-xl bg-[#6F3814] hover:bg-[#5A2C0F] dark:bg-[#C67A3E] dark:hover:bg-[#B56B31] text-[#FFFDF9] dark:text-[#16100C] text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredItems.map((item) => (
                  <CoffeeCard
                    key={item.id}
                    item={item}
                    quantityInCart={getQuantityInCart(item.id)}
                    onAdd={handleAddToCart}
                  />
                ))}
              </div>
            )}
          </section>

          <div className="lg:col-span-4">
            <CartSidebar
              cartItems={cartItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onClearCart={handleClearCart}
              onCheckout={handleCheckout}
              isMobileOpen={isMobileCartOpen}
              onCloseMobile={() => setIsMobileCartOpen(false)}
            />
          </div>
        </div>
      </main>

      {/* Mobile Compact Bottom Cart Bar (<= 15% mobile viewport height) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-[#E6DDD0] dark:border-[#3A2B22] bg-[#FFFDF9]/95 dark:bg-[#221812]/95 backdrop-blur-sm px-4 py-2.5">
        <div className="max-w-lg mx-auto flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-[#7A5C48] dark:text-[#C5AE9B] tabular-nums">
              {cartCount} {cartCount === 1 ? 'item' : 'items'} in order
            </p>
            <p className="text-base font-semibold text-[#2C1810] dark:text-[#F7EFE6] tabular-nums">
              {formatTaka(cartTotal)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsMobileCartOpen(true)}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#6F3814] hover:bg-[#5A2C0F] dark:bg-[#C67A3E] dark:hover:bg-[#B56B31] text-[#FFFDF9] dark:text-[#16100C] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3F17]"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>View Cart</span>
          </button>
        </div>
      </div>

      {/* Checkout Receipt Confirmation Modal */}
      <OrderReceiptModal
        order={receiptOrder}
        onClose={() => setReceiptOrder(null)}
      />

      {/* Order History Modal */}
      <OrderHistoryModal
        isOpen={isHistoryOpen}
        orders={orders}
        onClose={() => setIsHistoryOpen(false)}
        onClearHistory={() => setOrders([])}
      />
    </div>
  );
}
