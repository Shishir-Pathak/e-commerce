import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext"; // Make sure the path is correct!

const products = [
  {
    id: 1,
    name: "Basic Tee",
    price: 35,
    image: "https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-01-related-product-01.jpg",
    description: "Comfortable cotton tee",
  },
  {
    id: 2,
    name: "Artwork Tee",
    price: 45,
    image: "https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-01-related-product-04.jpg",
    description: "Cool artwork printed tee",
  },
];

const Marketplace = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    // Add 1 quantity with default size and color - you can customize later
    addToCart({ ...product, quantity: 1, size: "M", color: "Black" });
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Marketplace</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="border rounded-lg p-4 flex flex-col">
            <img
              src={product.image}
              alt={product.name}
              className="h-48 w-full object-cover rounded-md cursor-pointer"
              onClick={() => navigate("/product")}
            />
            <h2 className="mt-4 font-semibold text-lg">{product.name}</h2>
            <p className="text-gray-600">{product.description}</p>
            <p className="mt-2 font-bold">${product.price}</p>
            <button
              onClick={() => handleAddToCart(product)}
              className="mt-auto bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marketplace;
