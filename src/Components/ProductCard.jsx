import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import StarBorderIcon from "@mui/icons-material/StarBorder";

const ProductCard = ({ product, index }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    // Animate with fromTo (so content always visible)
    gsap.fromTo(
      cardRef.current,
      { autoAlpha: 0, y: 50 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out",
        delay: index * 0.2, // stagger by index
      }
    );
  }, [index]);

  const StarRating = ({ rating }) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <StarBorderIcon key={i} className="w-4 h-4 fill-red-500 text-red-500" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <StarBorderIcon
          key="half"
          className="w-4 h-4 fill-red-500/50 text-red-500"
        />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <StarBorderIcon key={`empty-${i}`} className="w-4 h-4 text-gray-600" />
      );
    }

    return <div className="flex gap-1">{stars}</div>;
  };

  const handleMouseEnter = () => {
    gsap.to(cardRef.current, {
      scale: 1.02,
      boxShadow: "0px 10px 20px rgba(0,0,0,0.3)",
      duration: 0.3,
      ease: "power3.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, {
      scale: 1,
      boxShadow: "0px 0px 0px rgba(0,0,0,0)",
      duration: 0.3,
      ease: "power3.out",
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="universal-bg border cursor-pointer border-[#2E3A2E] rounded-lg p-6 max-w-sm mb-4 w-full mx-auto transition-colors opacity-0" // opacity-0 ensures no flash
    >
      {/* Product Image */}
      <div className="relative mb-6">
        <div className="bg-[#f5f7ee9c] rounded-lg p-8 flex items-center justify-center h-48">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-contain opacity-90"
          />
        </div>
      </div>

      {/* Ratings */}
      <div className="mb-4">
        <StarRating rating={product.ratings} />
      </div>

      {/* Name */}
      <h3 className="text-white text-xl font-bold mb-2">{product.name}</h3>

      {/* Category */}
      <p className="text-black text-sm mb-6">{product.category}</p>

      {/* Price */}
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <span className="text-white text-xl font-bold">
            ₹{product.price.toLocaleString()}
          </span>
          {product.old_price && (
            <span className="text-gray-700 text-lg font-bold line-through">
              ₹{product.old_price.toLocaleString()}
            </span>
          )}
        </div>
      </div>

      {/* Button */}
      <button className="w-full bg-[#e7be1b] hover:bg-[#EAB308] text-black font-bold py-3 px-4 cursor-pointer rounded transition-colors">
        Add to cart
      </button>
    </div>
  );
};

export default ProductCard;
