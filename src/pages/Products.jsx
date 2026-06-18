import { useState, useEffect } from "react";

function Products() {
  // 1. Initialize state as an empty array directly for your products
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://dummyjson.com/products/?limit=100")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }
        return res.json();
      })
      .then((responseData) => {
        // 2. Extract the products array directly from the API response object
        setProducts(responseData.products || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setError(error);
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <div className="flex h-60 items-center justify-center bg-[#f5f5f5]">
        <p className="text-lg font-medium text-gray-500">Loading products...</p>
      </div>
    );

  if (error)
    return (
      <div className="flex h-60 items-center justify-center">
        <p className="text-red-500">Error: {error.message}</p>
      </div>
    );

  return (
    <section className="bg-[#f5f5f5] px-4 py-8">
      {/* 3. Changed max-w-350 to max-w-[1200px] to match your Navigation layout */}
      <div className="mx-auto max-w-[1200px]">
        {/* Section Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Recommended For You
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Discover the latest deals and trending products
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {/* 4. Map directly over the products array safely */}
          {products.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden bg-white">
                {/* Discount Badge */}
                <div className="absolute left-2 top-2 z-10 rounded bg-red-500 px-2 py-1 text-xs font-bold text-white">
                  -{Math.round(product.discountPercentage)}%
                </div>

                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="h-56 w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>

              {/* Product Info */}
              <div className="space-y-2 p-3">
                <h2 className="line-clamp-2 min-h-12 text-sm text-gray-700">
                  {product.title}
                </h2>

                <div className="flex items-center gap-2 text-xs">
                  <span className="text-yellow-500">⭐ {product.rating}</span>
                  <span className="text-gray-400">Stock: {product.stock}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-red-500">
                    ${product.price}
                  </span>

                  <span className="text-sm text-gray-400 line-through">
                    $
                    {(
                      product.price +
                      product.price * (product.discountPercentage / 100)
                    ).toFixed(2)}
                  </span>
                </div>

                <p className="text-xs text-gray-500">Free Shipping</p>
                <p className="text-xs font-medium text-gray-400">
                  {product.brand}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;
