import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart, ShoppingCart, Sparkles, Check, ArrowRight } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { activityService } from '../../services/activityService';

interface ProductCardProps {
  product: Product;
  showExplanation?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  showExplanation = true,
}) => {
  const { addToCart, cart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const inCart = cart.some(i => i.product.id === product.id);
  const inWishlist = isInWishlist(product.id);

  const handleCardClick = () => {
    activityService.logActivity('PRODUCT_CLICK', {
      productId: product.id,
      categoryId: product.categoryId,
      productTitle: product.title,
    });
  };

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col hover:-translate-y-1">
      {/* Product Image Header */}
      <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
        <Link to={`/products/${product.id}`} onClick={handleCardClick}>
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </Link>

        {/* AI Match Score Pill */}
        {product.matchScore && (
          <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md border border-white/10">
            <Sparkles className="w-3.5 h-3.5 text-brand-400" />
            <span>{product.matchScore}% Match</span>
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={() => toggleWishlist(product)}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all ${
            inWishlist
              ? 'bg-rose-50 text-rose-600 shadow-md'
              : 'bg-white/80 text-slate-600 hover:bg-white hover:text-rose-500'
          }`}
          title={inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${inWishlist ? 'fill-rose-500' : ''}`} />
        </button>

        {/* Category Pill */}
        <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md text-[11px] font-semibold text-slate-700 px-2 py-0.5 rounded-md uppercase tracking-wider">
          {product.brand}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-1.5 text-xs text-slate-500">
            <div className="flex items-center text-amber-500 font-semibold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 mr-1" />
              <span>{product.rating}</span>
            </div>
            <span>•</span>
            <span>({product.reviewCount} reviews)</span>
          </div>

          {/* Title */}
          <Link
            to={`/products/${product.id}`}
            onClick={handleCardClick}
            className="font-bold text-slate-900 text-sm sm:text-base line-clamp-1 hover:text-brand-600 transition-colors"
          >
            {product.title}
          </Link>

          {/* AI Explanation Snippet */}
          {showExplanation && product.matchExplanation && (
            <div className="mt-2.5 bg-brand-50/70 border border-brand-100 rounded-lg p-2 text-xs text-brand-900 leading-snug">
              <div className="font-semibold text-brand-700 flex items-center gap-1 mb-0.5">
                <Sparkles className="w-3 h-3 text-brand-600 shrink-0" />
                <span>Why it matches:</span>
              </div>
              <p className="line-clamp-2 text-slate-600 text-[11px]">
                {product.matchExplanation.primaryReason}
              </p>
            </div>
          )}

          {/* Key Specs Pills */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {product.purpose.slice(0, 2).map((p, idx) => (
              <span
                key={idx}
                className="bg-slate-100 text-slate-600 text-[10px] font-medium px-2 py-0.5 rounded"
              >
                #{p}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing & Cart Action */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-extrabold text-base sm:text-lg text-slate-900">
                ${product.price}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-slate-400 line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => addToCart(product)}
              className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1 transition-all ${
                inCart
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-brand-600 hover:bg-brand-700 text-white shadow-sm active:scale-95'
              }`}
              title={inCart ? 'Added to Cart' : 'Add to Cart'}
            >
              {inCart ? (
                <>
                  <Check className="w-4 h-4" />
                  <span className="hidden sm:inline">Added</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4" />
                  <span className="hidden sm:inline">Add</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
