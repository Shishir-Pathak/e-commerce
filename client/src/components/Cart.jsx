import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


const Cart = () => {

      const navigate = useNavigate();
    
  // Dummy cart items data
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Basic Tee",
      color: "Black",
      price: 35,
      quantity: 1,
      image:
        "https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-01-related-product-01.jpg",
    },
    {
      id: 2,
      name: "Artwork Tee",
      color: "Iso Dots",
      price: 35,
      quantity: 2,
      image:
        "https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-01-related-product-04.jpg",
    },
  ]);

  // Increase quantity handler
  const increaseQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity handler
  const decreaseQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white min-h-screen">
      <h1 className="text-3xl font-bold mb-8">Your Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="space-y-8">
          {cartItems.map(({ id, name, color, price, quantity, image }) => (
            <div
              key={id}
              className="flex items-center gap-6 border-b pb-6"
            >
              <img
                src={image}
                alt={name}
                className="w-24 h-24 rounded-md object-cover"
              />
              <div className="flex-1">
                <h2 className="font-semibold text-lg">{name}</h2>
                <p className="text-gray-500">{color}</p>
                <p className="mt-1 text-gray-900 font-semibold">
                  ${price} each
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => decreaseQuantity(id)}
                  className="border rounded px-2 py-1 hover:bg-gray-100"
                >
                  -
                </button>
                <span className="w-6 text-center">{quantity}</span>
                <button
                  onClick={() => increaseQuantity(id)}
                  className="border rounded px-2 py-1 hover:bg-gray-100"
                >
                  +
                </button>
              </div>

              <div className="w-28 text-right font-semibold">
                ${(price * quantity).toFixed(2)}
              </div>
            </div>
          ))}

          <div className="text-right text-2xl font-bold">
            Total: ${totalPrice.toFixed(2)}
          </div>

          <button
          onClick={() => navigate("/CheckOut")}
           className="w-full bg-indigo-600 text-white py-3 rounded-md hover:bg-indigo-700">
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
