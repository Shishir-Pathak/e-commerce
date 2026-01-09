import React from "react";

const CustomersAlsoPurchased = () => {
  return (
    <div className="bg-white">
      <h1 className="  text-center font-semibold tracking-tight text-gray-900 sm:text-7xl">See Our Products</h1>
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
          Customers also purchased
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {[
            {
              img:
                "https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-01-related-product-01.jpg",
              alt: "Front of men's Basic Tee in black.",
              title: "Basic Tee",
              color: "Black",
              price: "$35",
            },
            {
              img:
                "https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-01-related-product-02.jpg",
              alt: "Front of men's Basic Tee in white.",
              title: "Basic Tee",
              color: "Aspen White",
              price: "$35",
            },
            {
              img:
                "https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-01-related-product-03.jpg",
              alt: "Front of men's Basic Tee in dark gray.",
              title: "Basic Tee",
              color: "Charcoal",
              price: "$35",
            },
            {
              img:
                "https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-01-related-product-04.jpg",
              alt: "Front of men's Artwork Tee in peach with white and brown dots forming an isometric cube.",
              title: "Artwork Tee",
              color: "Iso Dots",
              price: "$35",
            },
          ].map(({ img, alt, title, color, price }, idx) => (
            <div key={idx} className="group relative">
              <img
                src={img}
                alt={alt}
                className="aspect-square w-full rounded-md bg-gray-200 object-cover group-hover:opacity-75 lg:aspect-auto lg:h-80"
              />
              <div className="mt-4 flex justify-between">
                <div>
                  <h3 className="text-sm text-gray-700">
                    <a href="#" className="relative">
                      <span aria-hidden="true" className="absolute inset-0"></span>
                      {title}
                    </a>
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">{color}</p>
                </div>
                <p className="text-sm font-medium text-gray-900">{price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomersAlsoPurchased;
