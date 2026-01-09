import React, { useState } from "react";

const ProductDetails = () => {
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("Black");
  const [quantity, setQuantity] = useState(1);

  const sizes = ["S", "M", "L", "XL"];
  const colors = ["Black", "White", "Charcoal", "Blue"];

  const handleQuantityChange = (amount) => {
    setQuantity((prev) => {
      const newQty = prev + amount;
      if (newQty < 1) return 1;
      return newQty;
    });
  };

  return (
    <div className="bg-white">
      <div className="pt-6 max-w-7xl mx-auto px-4">

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li>Men</li>
            <li>&gt;</li>
            <li>Clothing</li>
            <li>&gt;</li>
            <li className="font-semibold text-gray-900">Basic Tee 6-Pack</li>
          </ol>
        </nav>

        {/* Images */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <img
            src="https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-featured-product-shot.jpg"
            alt="Basic Tee 6-Pack"
            className="rounded-lg object-cover w-full h-100"
          />
        </div>

        {/* Product Info */}
        <div className="mt-10 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h1 className="text-3xl font-bold text-gray-900">Basic Tee 6-Pack</h1>
            <p className="mt-4 text-gray-600">
              Ultra-soft cotton tees for everyday comfort. Perfect for casual wear.
            </p>

            {/* Size Selector */}
            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-900 mb-2">Size</h3>
              <div className="flex gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-md font-semibold ${
                      selectedSize === size
                        ? "border-indigo-600 bg-indigo-100 text-indigo-700"
                        : "border-gray-300 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selector */}
            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-900 mb-2">Color</h3>
              <div className="flex gap-3">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 border rounded-md font-semibold ${
                      selectedColor === color
                        ? "border-indigo-600 bg-indigo-100 text-indigo-700"
                        : "border-gray-300 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="mt-6 flex items-center gap-4">
              <h3 className="text-sm font-medium text-gray-900">Quantity</h3>
              <div className="flex items-center border rounded-md overflow-hidden w-30">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  className="px-3 py-2 hover:bg-gray-200"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="px-6 text-center">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  className="px-3 py-2 hover:bg-gray-200"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            {/* Description or More Info */}
            <div className="mt-10">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-700">
                This pack of six basic tees is designed for maximum comfort with ultra-soft cotton fabric, durable stitching, and a versatile fit.
              </p>
            </div>
          </div>

          {/* Purchase Info */}
          <div>
            <p className="text-3xl font-bold text-gray-900">$192</p>

            <button
              className="mt-6 w-full rounded-md bg-indigo-600 px-4 py-3 text-white font-semibold hover:bg-indigo-700"
              onClick={() =>
                alert(
                  `Added ${quantity} x Basic Tee (${selectedSize}, ${selectedColor}) to your bag!`
                )
              }
            >
              Add to bag
            </button>

            <button
              className="mt-4 w-full rounded-md border border-indigo-600 px-4 py-3 text-indigo-600 font-semibold hover:bg-indigo-50"
              onClick={() => alert("Added to wishlist!")}
            >
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
