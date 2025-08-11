import React, { useEffect, useState } from "react";
import { apiBase } from "../../../config";
import axios from "axios";
import AddToCartButton from "../../Components/AddToCartButton/AddToCartButton";

export default function Product() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const getProducts = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${apiBase}/products/list`);
      setProducts(res.data.products);
      console.table(res.data.products);
    } catch (error) {
      console.log(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  if (loading) {
    return <div className="text-center py-10">Loading...</div>;
  }

  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-5">Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((item) => (
          <div
            key={item._id}
            className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
          >
            <img
              src={item.images[0]}
              alt={item.name}
              className="w-full h-48 object-cover"
            />
            <div className=" h-full">
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <p className="text-gray-500 text-sm">{item.category}</p>

              <div className="flex items-center gap-2 mt-2">
                <span className="text-lg font-bold text-green-600">
                  {item.price} Taka
                </span>
                {item.discountedPercentage > 0 && (
                  <span className="text-sm line-through text-gray-400">
                    {(
                      item.price /
                      (1 - item.discountedPercentage / 100)
                    ).toFixed(2)}{" "}
                    Taka
                  </span>
                )}
              </div>

              {/* <button
                onClick={() => handleAddToCart(item)}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors"
              >
                Add to Cart
              </button> */}
              <AddToCartButton item={item} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
