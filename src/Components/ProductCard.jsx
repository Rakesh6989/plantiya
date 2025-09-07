import StarBorderIcon from "@mui/icons-material/StarBorder";
const ProductCard = ({ product }) => {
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

  return (
    <div className="universal-bg border  border-[#2E3A2E]  rounded-lg p-6 max-w-sm mb-4 w-full mx-auto hover:border-gray-600 transition-colors">
      <div className="relative mb-6">
        <div className="bg-[#f5f7ee9c] rounded-lg p-8 flex items-center justify-center h-48">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-contain opacity-90"
          />
        </div>
      </div>

      <div className="mb-4">
        <StarRating rating={product.ratings} />
      </div>

      <h3 className="text-white text-xl font-bold mb-2">{product.name}</h3>

      <p className="text-gray-400 text-sm mb-6">{product.category}</p>

      <div className="mb-6">
        <div className="flex items-center gap-3">
          <span className="text-white text-2xl font-bold">
            ₹{product.price.toLocaleString()}
          </span>
          {product.old_price && (
            <span className="text-gray-500 text-lg line-through">
              ₹{product.old_price.toLocaleString()}
            </span>
          )}
        </div>
      </div>
      <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded transition-colors">
        Add to cart
      </button>
    </div>
  );
};
export default ProductCard;
