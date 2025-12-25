import React, { useEffect, useMemo, useState } from 'react';
import ProductCard from './ProductCard';
import { flashSaleProducts } from '../../data/taxonomy';

const SALE_DURATION_MS = 1000 * 60 * 60 * 6; // 6 hours

function FlashSale() {
  const [deadline] = useState(() => Date.now() + SALE_DURATION_MS);
  const [timeLeft, setTimeLeft] = useState(deadline - Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(Math.max(0, deadline - Date.now()));
    }, 1000);
    return () => clearInterval(timer);
  }, [deadline]);

  const { hours, minutes, seconds } = useMemo(() => {
    const totalSeconds = Math.max(0, Math.floor(timeLeft / 1000));
    const h = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
    const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
    const s = String(totalSeconds % 60).padStart(2, '0');
    return { hours: h, minutes: m, seconds: s };
  }, [timeLeft]);

  return (
    <section className="py-6 sm:py-8 md:py-10 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <p className="text-xs uppercase font-semibold tracking-wide text-[#E63946]">Flash Sale</p>
            <h2 className="text-2xl font-bold text-[#333333]">Deals ending soon</h2>
          </div>
          <div className="flex items-center gap-2 text-[#333333]">
            <span className="text-sm font-semibold text-[#6B7280]">Ends in</span>
            <div className="flex items-center gap-2">
              {[hours, minutes, seconds].map((time, idx) => (
                <div
                  key={idx}
                  className="px-3 py-2 rounded-lg bg-[#232F3E] text-white font-semibold text-sm min-w-[52px] text-center"
                >
                  {time}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {flashSaleProducts.map((product) => (
            <ProductCard key={product.id} product={product} disableNavigation={true} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FlashSale;

