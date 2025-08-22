import { useParams, useNavigate } from "react-router-dom";
import { statues, keychains, bedsheets, toys } from "./Home";
import { useCart } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const allProducts = [...statues, ...toys, ...bedsheets, ...keychains];
  const product = allProducts.find((p) => p.id === id); // since id is string ✅

  if (!product) {
    return <h2 className="text-center mt-10 text-xl font-bold">Product not found</h2>;
  }

  const handleAddToCart = () => {
    console.log("ProductDetails.js: Adding to cart:", product); // Debug
    addToCart(product);  // ✅ add to cart
    setTimeout(() => navigate("/cart"), 0); // ✅ redirect to cart for consistent flow
  };

  return (
    <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-lg p-5 mt-10">
      <img
        src={product.img}
        alt={product.title}
        className="w-full h-60 object-cover rounded-lg"
      />
      <h2 className="text-2xl font-bold mt-4">{product.title}</h2>
      <p className="text-lg font-semibold mt-2">₹{product.price}</p>

      <button
        onClick={handleAddToCart}
        className="mt-5 w-full bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-2 rounded-xl"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductDetails;