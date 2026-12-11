import { useEffect } from 'react';
import { Receipt, Trash2, X } from 'lucide-react';
import { formatTaka } from '../data/coffeeItems';
import { OrderRecord } from '../types/coffee';

interface OrderHistoryModalProps {
  isOpen: boolean;
  orders: OrderRecord[];
  onClose: () => void;
  onClearHistory: () => void;
}

/**
 * Modal drawer displaying completed orders saved in localStorage.
 */
export function OrderHistoryModal({
  isOpen,
  orders,
  onClose,
  onClearHistory,
}: OrderHistoryModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Order History"
    >
      <div
        className="fixed inset-0 bg-[#1C0F0A]/55 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-xl max-h-[82vh] bg-[#FFFDF9] dark:bg-[#221812] border border-[#E6DDD0] dark:border-[#3A2B22] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-5 border-b border-[#EAE0D4] dark:border-[#3A2B22] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#2C1810] dark:text-[#F7EFE6]">
              Order History
            </h2>
            <p className="text-xs text-[#7A5C48] dark:text-[#C5AE9B] mt-0.5 tabular-nums">
              {orders.length} completed {orders.length === 1 ? 'order' : 'orders'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {orders.length > 0 && (
              <button
                type="button"
                onClick={onClearHistory}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#8E2A1B] dark:text-[#F5B4A8] hover:bg-[#FDF1EE] dark:hover:bg-[#3A1E18] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3F17]"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear History</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close order history"
              className="p-2 rounded-lg text-[#6E5647] dark:text-[#C5AE9B] hover:bg-[#F3ECE2] dark:hover:bg-[#2C2018] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3F17]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {orders.length === 0 ? (
            <div className="py-12 text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#F3ECE2] dark:bg-[#2C2018] text-[#8C6D5A] dark:text-[#C5AE9B] flex items-center justify-center mx-auto mb-3">
                <Receipt className="w-6 h-6" strokeWidth={1.6} />
              </div>
              <p className="text-sm font-medium text-[#3D2418] dark:text-[#EADFD4] mb-1">
                No completed orders yet
              </p>
              <p className="text-xs text-[#7A5C48] dark:text-[#B49A86]">
                Completed checkouts will appear here for quick reference.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="p-4 rounded-xl bg-[#FAF6F0] dark:bg-[#17100C] border border-[#E6DDD0] dark:border-[#3A2B22]"
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="text-sm font-semibold text-[#2C1810] dark:text-[#F7EFE6] tabular-nums">
                      Order #{order.id}
                    </span>
                    <span className="text-sm font-semibold text-[#6F3814] dark:text-[#D89158] tabular-nums">
                      {formatTaka(order.total)}
                    </span>
                  </div>
                  <p className="text-xs text-[#7A5C48] dark:text-[#C5AE9B] mb-2.5">
                    Cashier: {order.cashier} · {new Date(order.createdAt).toLocaleString([], {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                  <p className="text-xs text-[#4F3527] dark:text-[#D8C5B4] leading-relaxed">
                    {order.items
                      .map((entry) => `${entry.quantity}x ${entry.item.name}`)
                      .join(', ')}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
