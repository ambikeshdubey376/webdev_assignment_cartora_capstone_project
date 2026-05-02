import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/Cartslice";
import { addToWishlist, removeFromWishlist } from "../redux/Wishlistslice";

const CardItem = ({ product }) => {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlist.items);

  const isWishlisted = wishlist.some((item) => item.id === product.id);

  return (
    <div className="bg-card rounded-xl2 shadow-soft hover:shadow-xl transition duration-300 overflow-hidden group flex flex-col">

      {/* Image */}
      <Link to={`/product/${product.id}`}>
        <div className="h-52 flex items-center justify-center bg-gray-50 p-4">
          <img
            src={product.image}
            alt={product.title}
            className="h-full object-contain group-hover:scale-110 transition duration-300"
          />
        </div>
      </Link>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">

        {/* Title */}
        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm font-semibold text-textMain line-clamp-2 hover:text-primary transition">
            {product.title}
          </h3>
        </Link>

        {/* Category */}
        <p className="text-xs text-textSub capitalize mt-1">
          {product.category}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2">
          <span className="text-yellow-400">⭐</span>
          <span className="text-xs text-textSub">
            {product.rating?.rate} ({product.rating?.count})
          </span>
        </div>

        {/* Price */}
        <p className="text-primary font-bold text-lg mt-2">
          ₹{product.price}
        </p>

        {/* Buttons */}
        <div className="flex gap-2 mt-auto pt-3">

          {/* Add to Cart */}
          <button
            onClick={() => dispatch(addToCart(product))}
            className="flex-1 bg-primary hover:bg-blue-600 text-white text-sm font-semibold py-2 rounded-lg transition"
          >
            Add to Bag
          </button>

          {/* Wishlist */}
          <button
            onClick={() =>
              isWishlisted
                ? dispatch(removeFromWishlist(product.id))
                : dispatch(addToWishlist(product))
            }
            className={`px-3 py-2 rounded-lg text-lg transition ${
              isWishlisted
                ? "bg-red-100 text-red-500"
                : "bg-gray-100 text-gray-400 hover:text-red-400"
            }`}
          >
            {isWishlisted ? "🛍️" : "🤍"}
          </button>

        </div>
      </div>
    </div>
  );
};

export default CardItem;