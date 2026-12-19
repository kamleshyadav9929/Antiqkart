import React from "react";
import { useNavigate } from "react-router-dom";
import { Heart, Star, Zap, ArrowUpRight } from "lucide-react";
import { useCart } from "../hooks/useCart";
import { Product } from "../context/cart-context";
import { useUser } from "../hooks/useUser";

interface ProductCardProps {
  product: Product;
  tag?: string;
  onQuickView?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, tag }) => {
  const { addToCart, isItemInCart, removeFromCart } = useCart();
  const { user } = useUser();
  const navigate = useNavigate();

  if (!product) {
    return null;
  }

  const productId = product.id;
  const inWishlist = isItemInCart(productId);

  const handleWishlistClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      navigate("/auth");
      return;
    }

    if (inWishlist) {
      await removeFromCart(productId);
    } else {
      try {
        await addToCart(product);
      } catch (error) {
        console.error("Redirecting to login:", error);
        navigate("/auth");
      }
    }
  };

  const renderStars = () => {
    const rating = product.rating || 0;
    const totalStars = 5;
    const fullStars = Math.floor(rating);
    const partialStarFill = Math.round((rating - fullStars) * 100);
    const stars = [];
    const starSize = 14;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star
          key={`full-${i}`}
          size={starSize}
          className="text-[#D97706] fill-[#D97706]"
        />
      );
    }
    if (partialStarFill > 0 && fullStars < totalStars) {
      stars.push(
        <div key="partial" className="relative">
          <Star size={starSize} className="text-[#EDF1EA] fill-[#EDF1EA]" />
          <div
            className="absolute top-0 left-0 h-full overflow-hidden"
            style={{ width: `${partialStarFill}%` }}
          >
            <Star size={starSize} className="text-[#D97706] fill-[#D97706]" />
          </div>
        </div>
      );
    }
    const emptyStars = totalStars - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star
          key={`empty-${i}`}
          size={starSize}
          className="text-[#EDF1EA] fill-[#EDF1EA]"
        />
      );
    }
    return stars;
  };

  return (
    <div className="flex flex-col h-full w-full bg-white rounded-xl overflow-hidden shadow-[var(--shadow-card)] transition-all duration-200 hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)] active:scale-[0.99]">
      <div className="relative flex-shrink-0 w-full group overflow-hidden bg-[#EDF1EA] aspect-square">
        <a
          href={product.affiliate_link}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="block w-full h-full"
        >
          <img
            alt={product.name}
            src={product.image}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </a>

        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            onClick={handleWishlistClick}
            className={`w-12 h-12 rounded-full transition-all duration-200 flex items-center justify-center cursor-pointer shadow-[var(--shadow-card)] ${
              inWishlist && user
                ? "bg-[#DC2626] text-white hover:bg-[#B91C1C]"
                : "bg-white text-[#526058] hover:bg-[#DCFCE7] hover:text-[#15803D]"
            }`}
            aria-label={inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
          >
            <Heart
              size={18}
              className={inWishlist && user ? "fill-current" : ""}
              fill={inWishlist && user ? "currentColor" : "none"}
            />
          </button>
        </div>

        {tag && (
          <div className="absolute top-3 left-3 bg-[#FEF3C7] text-[#D97706] text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-x-1">
            {tag === "Trending" && <Zap size={13} />}
            <span>{tag}</span>
          </div>
        )}
      </div>

      <div className="flex flex-col flex-grow p-[18px]">
        <div className="flex-shrink-0">
          {product.collections?.name && (
            <span className="inline-block text-[11px] font-bold text-[#15803D] bg-[#DCFCE7] px-2.5 py-0.5 rounded-full truncate max-w-full">
              {product.collections.name}
            </span>
          )}
          <h3
            className="text-sm font-semibold text-[#0F172A] mt-2 min-h-[2.5rem] line-clamp-2 leading-snug"
            title={product.name}
          >
            {product.name}
          </h3>
        </div>
        <div className="flex-grow" />
        <div className="flex-shrink-0 pt-2">
          <div className="h-[18px]">
            {product.rating && product.rating > 0 && (
              <div className="flex items-center gap-1">
                {renderStars()}
                <span className="font-metric text-xs text-[#526058] font-bold ml-1">
                  {product.rating.toFixed(1)}
                </span>
              </div>
            )}
          </div>
          <div className="mt-2">
            {product.price && (
              <p className="font-metric text-lg sm:text-xl font-bold text-[#0F172A] flex items-baseline">
                ₹{product.price}
                <span className="font-sans ml-1.5 text-[10px] text-[#526058] font-normal whitespace-nowrap">
                  (price may vary)
                </span>
              </p>
            )}
          </div>
          <div className="mt-3">
            <a
              href={product.affiliate_link}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="flex items-center justify-center gap-1.5 w-full min-h-[48px] text-center text-xs font-display font-bold text-white bg-[#15803D] px-4 rounded-lg hover:bg-[#166534] transition-colors"
            >
              <span>View on Amazon</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
