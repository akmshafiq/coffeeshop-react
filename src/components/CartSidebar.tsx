import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { VAT_RATE, formatTaka } from '../data/coffeeItems';
import { CartItem } from '../types/coffee';

interface CartPanelContentProps {
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onCheckout: () => void;
  onCloseMobile?: () => void;
}

/**
 * Shared cart content used inside both the desktop sticky sidebar
 * and the mobile slide-over drawer.
 */
function CartPanelContent({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onCheckout,
  onCloseMobile,
}: CartPanelContentProps) {
  const totalCount = cartItems.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );
  const tax = subtotal * VAT_RATE;
  const total = subtotal + tax;

  return (
    <div className="flex flex-col h-full">
      {/* Cart Header */}
      <div className="px-6 py-5 border-b border-[#EAE0D4] dark:border-[#3A2B22] flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#2C1810] dark:text-[#F7EFE6]">
            Current Order
          </h2>
          <p className="text-xs text-[#7A5C48] dark:text-[#C5AE9B] mt-0.5 tabular-nums">
            {totalCount === 0
              ? 'No items added yet'
              : `${totalCount} ${totalCount === 1 ? 'item' : 'items'} selected`}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {cartItems.length > 0 && (
            <button
              type="button"
              onClick={onClearCart}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#7A5C48] dark:text-[#C5AE9B] hover:text-[#8E2A1B] dark:hover:text-[#F5B4A8] hover:bg-[#F5ECE0] dark:hover:bg-[#2C2018] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3F17]"
            >
              Clear
            </button>
          )}
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close cart drawer"
              className="p-2 rounded-lg text-[#5C3D2E] dark:text-[#D8C5B4] hover:bg-[#F3ECE2] dark:hover:bg-[#2C2018] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3F17]"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Cart Items List */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        {cartItems.length === 0 ? (
          <div className="py-12 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#F3ECE2] dark:bg-[#2C2018] text-[#8C6D5A] dark:text-[#C5AE9B] flex items-center justify-center mx-auto mb-3">
              <ShoppingBag className="w-6 h-6" strokeWidth={1.6} />
            </div>
            <p className="text-sm font-medium text-[#3D2418] dark:text-[#EADFD4] mb-1">
              Your order tray is empty
            </p>
            <p className="text-xs text-[#7A5C48] dark:text-[#B49A86] max-w-[220px] mx-auto leading-relaxed">
              Select any drink from the menu to start building an order.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-[#EFE7DC] dark:divide-[#35271F]">
            {cartItems.map(({ item, quantity }) => (
              <li key={item.id} className="py-4 first:pt-1 last:pb-1">
                <div className="flex items-start justify-between gap-3 mb-2.5">
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-[#2C1810] dark:text-[#F7EFE6] truncate">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#7A5C48] dark:text-[#C5AE9B] tabular-nums">
                      {formatTaka(item.price)} each
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-[#2C1810] dark:text-[#F7EFE6] tabular-nums shrink-0">
                    {formatTaka(item.price * quantity)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  {/* Quantity Steppers */}
                  <div className="inline-flex items-center rounded-lg border border-[#E2D6C7] dark:border-[#3D2E25] bg-[#FAF6F0] dark:bg-[#17100C]">
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      aria-label={`Decrease ${item.name} quantity`}
                      className="w-9 h-9 flex items-center justify-center text-[#5C3D2E] dark:text-[#D8C5B4] hover:bg-[#EFE7DC] dark:hover:bg-[#2B1F18] rounded-l-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3F17]"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-9 text-center text-xs font-semibold tabular-nums text-[#2C1810] dark:text-[#F7EFE6]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      aria-label={`Increase ${item.name} quantity`}
                      className="w-9 h-9 flex items-center justify-center text-[#5C3D2E] dark:text-[#D8C5B4] hover:bg-[#EFE7DC] dark:hover:bg-[#2B1F18] rounded-r-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3F17]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label={`Remove ${item.name} from order`}
                    className="p-2 rounded-lg text-[#8C6D5A] dark:text-[#B49A86] hover:text-[#8E2A1B] dark:hover:text-[#F5B4A8] hover:bg-[#FDF1EE] dark:hover:bg-[#3A1E18] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3F17]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Totals & Checkout Footer */}
      <div className="px-6 py-5 bg-[#FAF6F0]/70 dark:bg-[#1B130E] border-t border-[#EAE0D4] dark:border-[#3A2B22] rounded-b-2xl space-y-4">
        <div className="space-y-1.5 text-sm">
          <div className="flex items-center justify-between text-[#6E5647] dark:text-[#C5AE9B]">
            <span>Subtotal</span>
            <span className="tabular-nums font-medium">{formatTaka(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between text-[#6E5647] dark:text-[#C5AE9B]">
            <span>VAT (5%)</span>
            <span className="tabular-nums font-medium">{formatTaka(tax)}</span>
          </div>
          <div className="pt-2 border-t border-[#E6DDD0] dark:border-[#3A2B22] flex items-center justify-between text-base font-semibold text-[#2C1810] dark:text-[#F7EFE6]">
            <span>Total Payable</span>
            <span className="tabular-nums text-lg">{formatTaka(total)}</span>
          </div>
        </div>

        <button
          type="button"
          disabled={cartItems.length === 0}
          onClick={onCheckout}
          className="w-full min-h-[46px] py-3 px-5 rounded-xl bg-[#6F3814] hover:bg-[#5A2C0F] disabled:bg-[#D5C9B9] dark:bg-[#C67A3E] dark:hover:bg-[#B56B31] dark:disabled:bg-[#3A2B22] text-[#FFFDF9] dark:text-[#16100C] disabled:text-[#8C7B6B] dark:disabled:text-[#7A6454] font-semibold text-sm transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3F17]"
        >
          Checkout
        </button>
      </div>
    </div>
  );
}

interface CartSidebarProps extends CartPanelContentProps {
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export function CartSidebar({
  isMobileOpen,
  onCloseMobile,
  ...panelProps
}: CartSidebarProps) {
  return (
    <>
      {/* Desktop Sticky Cart Panel */}
      <aside
        aria-label="Order Cart"
        className="hidden lg:flex flex-col bg-[#FFFDF9] dark:bg-[#221812] border border-[#E6DDD0] dark:border-[#3A2B22] rounded-2xl shadow-[0_10px_30px_-15px_rgba(44,24,16,0.12)] lg:sticky lg:top-8 max-h-[calc(100vh-4rem)]"
      >
        <CartPanelContent {...panelProps} />
      </aside>

      {/* Mobile & Tablet Slide-Over Cart Drawer */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Order Cart Drawer"
        >
          <div
            className="fixed inset-0 bg-[#1C0F0A]/55 backdrop-blur-[2px]"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 w-full max-w-md bg-[#FFFDF9] dark:bg-[#221812] h-full shadow-2xl flex flex-col">
            <CartPanelContent {...panelProps} onCloseMobile={onCloseMobile} />
          </div>
        </div>
      )}
    </>
  );
}
