import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Star,
  Heart,
  ShoppingCart,
  Zap,
  ArrowLeft,
  CheckCircle2,
  Shield,
  Cpu,
  Truck,
  RotateCcw,
  Sparkles,
  Share2
} from 'lucide-react';
import { Product } from '../types';
import { productService } from '../services/productService';
import { activityService } from '../services/activityService';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { MatchExplanationCard } from '../components/product/MatchExplanationCard';
import { ProductGrid } from '../components/product/ProductGrid';
import { Loader } from '../components/common/Loader';
import { Badge } from '../components/common/Badge';

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, cart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [product, setProduct] = useState<Product | null>(null);
  const [similarProducts, setSimilarProducts] = useState<Product[]>([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let startTime = Date.now();

    const loadData = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const p = await productService.getProductById(id);
        if (p) {
          setProduct(p);
          // Log product view activity
          activityService.logActivity('PRODUCT_VIEW', {
            productId: p.id,
            categoryId: p.categoryId,
            productTitle: p.title,
          });

          const similar = await productService.getSimilarProducts(p.id);
          setSimilarProducts(similar);
        }
      } catch (err) {
        console.error('Error fetching product details:', err);
      } finally {
        setLoading(false);
      }
    };

    loadData();

    // Log time spent on unmount
    return () => {
      const timeSpent = Math.round((Date.now() - startTime) / 1000);
      if (id && timeSpent >= 2) {
        activityService.logActivity('TIME_SPENT', {
          productId: id,
          timeSpentSeconds: timeSpent,
        });
      }
    };
  }, [id]);

  if (loading) {
    return <Loader message="Fetching product specifications and AI matching score..." size="lg" />;
  }

  if (!product) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8">
        <h2 className="text-lg font-bold text-slate-800">Product Not Found</h2>
        <p className="text-xs text-slate-500 mt-1 mb-4">The requested product could not be located in our catalog.</p>
        <Link to="/products" className="px-4 py-2 bg-brand-600 text-white rounded-xl text-xs font-semibold">
          Back to Catalog
        </Link>
      </div>
    );
  }

  const inCart = cart.some(i => i.product.id === product.id);
  const inWishlist = isInWishlist(product.id);

  const handleBuyNow = () => {
    addToCart(product, 1);
    navigate('/cart');
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to results</span>
      </button>

      {/* Main Product Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
        {/* Left: Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-100">
            <img
              src={product.images[selectedImageIndex] || product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            {product.matchScore && (
              <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                <Sparkles className="w-4 h-4 text-brand-400" />
                <span>{product.matchScore}% Match for you</span>
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImageIndex === idx
                      ? 'border-brand-600 scale-95 shadow-sm'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Info, Price & Actions */}
        <div className="flex flex-col justify-between space-y-6">
          <div>
            {/* Category & Brand Header */}
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-600 bg-brand-50 px-2.5 py-1 rounded-md">
                {product.brand}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="font-bold text-slate-800">{product.rating}</span>
                <span>({product.reviewCount} customer reviews)</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
              {product.title}
            </h1>

            {/* Price section */}
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                ${product.price}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-sm sm:text-base text-slate-400 line-through">
                    ${product.originalPrice}
                  </span>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    Save ${product.originalPrice - product.price}
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              {product.description}
            </p>

            {/* Optimized For Badges */}
            <div className="mt-4">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                Optimized For Workflows:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {product.purpose.map((p, idx) => (
                  <Badge key={idx} variant="purple" size="md">
                    #{p}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <button
                onClick={() => addToCart(product, 1)}
                className={`flex-1 py-3.5 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md ${
                  inCart
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                    : 'bg-slate-900 hover:bg-slate-800 text-white active:scale-[0.98]'
                }`}
              >
                <ShoppingCart className="w-4 h-4" />
                <span>{inCart ? 'Item in Cart (Add More)' : 'Add to Cart'}</span>
              </button>

              <button
                onClick={handleBuyNow}
                className="flex-1 py-3.5 px-5 rounded-xl font-bold text-sm bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-700 hover:to-purple-700 text-white flex items-center justify-center gap-2 transition-all shadow-md shadow-brand-500/20 active:scale-[0.98]"
              >
                <Zap className="w-4 h-4" />
                <span>Buy Now with 1-Click</span>
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className={`p-3.5 rounded-xl border transition-all ${
                  inWishlist
                    ? 'bg-rose-50 text-rose-600 border-rose-200'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                }`}
                title={inWishlist ? 'Remove from Wishlist' : 'Save to Wishlist'}
              >
                <Heart className={`w-5 h-5 ${inWishlist ? 'fill-rose-500' : ''}`} />
              </button>
            </div>

            {/* Perks bar */}
            <div className="grid grid-cols-3 gap-2 pt-3 text-[11px] text-slate-500 text-center">
              <div className="flex items-center justify-center gap-1">
                <Truck className="w-3.5 h-3.5 text-brand-600" />
                <span>Free 2-Day Delivery</span>
              </div>
              <div className="flex items-center justify-center gap-1">
                <RotateCcw className="w-3.5 h-3.5 text-brand-600" />
                <span>30-Day Free Return</span>
              </div>
              <div className="flex items-center justify-center gap-1">
                <Shield className="w-3.5 h-3.5 text-brand-600" />
                <span>2-Year Warranty</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Explainable AI Match Breakdown Section */}
      <MatchExplanationCard product={product} />

      {/* Detailed Technical Specifications Table */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <h3 className="font-extrabold text-slate-900 text-lg mb-4 flex items-center gap-2">
          <Cpu className="w-5 h-5 text-brand-600" />
          <span>Technical Specifications & Features</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-slate-100 rounded-xl overflow-hidden">
            <table className="w-full text-xs sm:text-sm">
              <tbody>
                {Object.entries(product.specs).map(([key, val], idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                    <td className="py-2.5 px-4 font-bold text-slate-700 capitalize w-1/3">
                      {key}
                    </td>
                    <td className="py-2.5 px-4 text-slate-600">{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border border-slate-100 rounded-xl p-5 bg-slate-50/50">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
              Key Capabilities & Highlights
            </h4>
            <div className="space-y-2">
              {product.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Similar Products Recommendation Rail */}
      {similarProducts.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Similar Alternatives</h3>
              <p className="text-xs text-slate-500">Products sharing comparable specs and use-case criteria</p>
            </div>
          </div>
          <ProductGrid products={similarProducts} showExplanation={false} />
        </section>
      )}
    </div>
  );
};
