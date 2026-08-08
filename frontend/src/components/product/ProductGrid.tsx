import React from 'react';
import { Product } from '../../types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  showExplanation?: boolean;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  showExplanation = true,
}) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-8">
        <p className="text-slate-500 font-medium">No products match the selected criteria.</p>
        <p className="text-xs text-slate-400 mt-1">Try broadening your search or adjusting filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          showExplanation={showExplanation}
        />
      ))}
    </div>
  );
};
