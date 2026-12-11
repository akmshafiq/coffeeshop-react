import { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { formatTaka } from '../data/coffeeItems';
import { OrderRecord } from '../types/coffee';

interface OrderReceiptModalProps {
  order: OrderRecord | null;
  onClose: () => void;
}

/**
 * Displays a crisp receipt confirmation immediately after checkout.
 */
export function OrderReceiptModal({ order, onClose }: OrderReceiptModalProps) {
  useEffect(() => {
    if (!order) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [order, onClose]);

  if (!order) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Order Confirmation Receipt"
    >
      <div
        className="fixed inset-0 bg-[#1C0F0A]/55 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-md bg-[#FFFDF9] dark:bg-[#221812] border border-[#E6DDD0] dark:border-[#3A2B22] rounded-2xl shadow-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-[#EAE0D4] dark:border-[#3A2B22] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-[#2E6B3E] dark:text-[#78C48B]" />
            <h2 className="font-display text-xl font-semibold text-[#2C1810] dark:text-[#F7EFE6]">
              Order Confirmed
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close receipt"
            className="p-1.5 rounded-lg text-[#6E5647] dark:text-[#C5AE9B] hover:bg-[#F3ECE2] dark:hover:bg-[#2C2018] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3F17]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex items-center justify-between text-xs text-[#7A5C48] dark:text-[#C5AE9B]">
            <span className="font-semibold text-[#2C1810] dark:text-[#F7EFE6] tabular-nums">
              Receipt #{order.id}
            </span>
            <span>
              Cashier: {order.cashier} · {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>

          <ul className="divide-y divide-[#EFE7DC] dark:divide-[#35271F] border-y border-[#EFE7DC] dark:border-[#35271F] py-2">
            {order.items.map(({ item, quantity }) => (
              <li key={item.id} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                <span className="text-[#2C1810] dark:text-[#F7EFE6]">
                  <span className="font-semibold tabular-nums mr-2">{quantity}x</span>
                  {item.name}
                </span>
                <span className="tabular-nums font-medium text-[#2C1810] dark:text-[#F7EFE6]">
                  {formatTaka(item.price * quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="space-y-1.5 text-sm">
            <div className="flex items-center justify-between text-[#6E5647] dark:text-[#C5AE9B]">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatTaka(order.subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-[#6E5647] dark:text-[#C5AE9B]">
              <span>VAT (5%)</span>
              <span className="tabular-nums">{formatTaka(order.tax)}</span>
            </div>
            <div className="pt-2 border-t border-[#E6DDD0] dark:border-[#3A2B22] flex items-center justify-between font-semibold text-base text-[#2C1810] dark:text-[#F7EFE6]">
              <span>Total Paid</span>
              <span className="tabular-nums text-lg">{formatTaka(order.total)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[44px] py-2.5 px-5 rounded-xl bg-[#6F3814] hover:bg-[#5A2C0F] dark:bg-[#C67A3E] dark:hover:bg-[#B56B31] text-[#FFFDF9] dark:text-[#16100C] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3F17]"
          >
            Start New Order
          </button>
        </div>
      </div>
    </div>
  );
}
