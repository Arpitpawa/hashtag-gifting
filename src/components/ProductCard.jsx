import { Heart } from "lucide-react";

function ProductCard({ product }) {

  const discount = Math.round(
    ((product.original - product.price) / product.original) * 100
  );

  return (
    <div className="group">

      {/* Image */}
      <div className="relative rounded-xl overflow-hidden">

        <img
          src={product.image}
          className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
        />

        {/* Best Seller Badge */}
        {product.best && (
          <span className="absolute top-3 left-3 bg-black text-white text-xs px-3 py-1 rounded-full">
            Best Seller
          </span>
        )}

        {/* Wishlist */}
        <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow">
          <Heart size={16} />
        </button>

      </div>

      {/* Info */}
      <div className="mt-3">

        <h3 className="text-gray-800 font-medium">
          {product.name}
        </h3>

        <div className="flex items-center gap-2 mt-1">

          <span className="font-semibold text-gray-900">
            Rs. {product.price}
          </span>

          <span className="text-gray-400 line-through text-sm">
            Rs. {product.original}
          </span>

          <span className="text-red-500 text-sm">
            Save {discount}%
          </span>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;