import { formatPriceKZT, formatPriceUSD } from '@/lib/utils';

interface PriceTagProps {
  priceKZT: number;
  priceUSD: number;
  oldPriceKZT?: number;
  variant?: 'coral' | 'kpop' | 'plain';
  size?: 'sm' | 'md' | 'lg';
}

export default function PriceTag({ priceKZT, priceUSD, oldPriceKZT, variant = 'coral', size = 'md' }: PriceTagProps) {
  const bgMap = { coral: 'bg-[#FF5E5B]', kpop: 'bg-[#E91E63]', plain: 'bg-[#14213D]' };
  const sizeMap = { sm: 'text-sm px-3 py-1', md: 'text-base px-4 py-2', lg: 'text-xl px-5 py-3' };

  return (
    <div className="flex flex-col gap-0.5">
      {oldPriceKZT && (
        <span className="text-gray-400 line-through text-sm">{formatPriceKZT(oldPriceKZT)}</span>
      )}
      <span className={`${bgMap[variant]} ${sizeMap[size]} text-white font-bold rounded-full inline-block w-fit`}>
        {formatPriceKZT(priceKZT)}
      </span>
      <span className="text-gray-400 text-xs">{formatPriceUSD(priceUSD)}</span>
    </div>
  );
}
