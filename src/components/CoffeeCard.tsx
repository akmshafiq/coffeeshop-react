import { Plus } from 'lucide-react';
import { formatTaka } from '../data/coffeeItems';
import { CoffeeItem } from '../types/coffee';
import { CoffeeImage } from './CoffeeImage';

interface CoffeeCardProps {
  item: CoffeeItem;
  quantityInCart: number;
  onAdd: (item: CoffeeItem) => void;
}

/**
 * Product card displaying a single CoffeeItem (CoffeItem / Item).
 * Follows strict visual hierarchy: 4:3 image, unboxed metadata, title, and price + Add action.
 */
export function CoffeeCard({ item, quantityInCart, onAdd }: CoffeeCardProps) {
  return (
    <article className="group flex flex-col bg-[#FFFDF9] dark:bg-[#221812] border border-[#E6DDD0] dark:border-[#3A2B22] rounded-2xl overflow-hidden shadow-[0_8px_24px_-12px_rgba(44,24,16,0.1)] hover:shadow-[0_14px_32px_-12px_rgba(44,24,16,0.16)] hover:-translate-y-0.5 transition-all duration-200">
      {/* 4:3 Product Image */}
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFE6D8] dark:bg-[#2B1F18]">
        <CoffeeImage
          src={item.imageUrl}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ease-out"
        />
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5">
        <p className="text-xs font-medium text-[#7A5C48] dark:text-[#C5AE9B] mb-1.5">
          {item.category}
          <span className="mx-1.5" aria-hidden="true">
            ·
          </span>
          <span>{item.originNote}</span>
        </p>

        <h3 className="font-display text-lg font-semibold text-[#2C1810] dark:text-[#F7EFE6] leading-snug mb-1.5">
          {item.name}
        </h3>

        <p className="text-sm text-[#6E5647] dark:text-[#C5AE9B] leading-relaxed mb-5 flex-1">
          {item.description}
        </p>

        {/* Price & Add Button Footer */}
        <div className="pt-4 border-t border-[#EFE7DC] dark:border-[#35271F] flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="text-lg font-semibold tabular-nums text-[#2C1810] dark:text-[#F7EFE6]">
              {formatTaka(item.price)}
            </span>
            {quantityInCart > 0 && (
              <span className="text-xs font-medium text-[#7C3F17] dark:text-[#D89158] tabular-nums">
                {quantityInCart} in cart
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onAdd(item)}
            aria-label={`Add ${item.name} to cart`}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-[#6F3814] hover:bg-[#5A2C0F] active:scale-[0.98] dark:bg-[#C67A3E] dark:hover:bg-[#B56B31] text-[#FFFDF9] dark:text-[#16100C] text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3F17]"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
