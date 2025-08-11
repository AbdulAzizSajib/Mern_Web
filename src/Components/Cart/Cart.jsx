import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  ClearCart,
  DecreaseQuantity,
  IncreaseQuantity,
  RemoveFromCart,
} from "../../redux/cartSlice";
import { AiFillDelete } from "react-icons/ai";

const Cart = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const handleIncrease = (id) => {
    dispatch(IncreaseQuantity(id));
  };

  const handleDecrease = (id) => {
    dispatch(DecreaseQuantity(id));
  };

  const handleRemove = (id) => {
    dispatch(RemoveFromCart(id));
  };

  const handleClearCart = () => {
    dispatch(ClearCart());
  };

  if (cart.items.length === 0) {
    return (
      <div className="flex justify-center items-center h-64 text-gray-500 text-lg">
        Your cart is empty
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-3xl font-semibold mb-6 border-b pb-2">
        Shopping Cart
      </h2>

      <div className="space-y-6">
        {cart.items.map((item) => (
          <div
            key={item._id}
            className="flex flex-col sm:flex-row items-center sm:items-start gap-4 border rounded-lg p-4 shadow-sm hover:shadow-md transition"
          >
            <img
              src={item.images?.[0]}
              alt={item.name}
              className="w-24 h-24 object-cover rounded-md"
            />

            <div className="flex-1 min-w-0">
              <h4 className="text-lg font-medium truncate">{item.name}</h4>
              <p className="text-gray-600 mt-1">
                Price:{" "}
                <span className="font-semibold">
                  {item.price.toFixed(2)} Taka{" "}
                </span>
              </p>
              <p className="text-gray-600">
                Category: {item.category || "N/A"}
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleDecrease(item._id)}
                className="px-3 py-1 rounded-md bg-gray-200 hover:bg-gray-300 transition cursor-pointer"
                aria-label={`Decrease quantity of ${item.name}`}
              >
                -
              </button>
              <span className="min-w-[40px] text-center font-medium">
                {item.quantity}
              </span>
              <button
                onClick={() => handleIncrease(item._id)}
                className="px-3 py-1 rounded-md bg-gray-200 hover:bg-gray-300 transition cursor-pointer"
                aria-label={`Increase quantity of ${item.name}`}
              >
                +
              </button>
            </div>

            <div className="flex flex-col items-end space-y-2 min-w-[110px]">
              <p className="text-gray-700 font-semibold">
                Total:{item.totalPrice.toFixed(2)} Taka
              </p>
              <button
                onClick={() => handleRemove(item._id)}
                className="text-red-600 hover:text-red-800 text-sm font-medium transition"
              >
                <AiFillDelete className="size-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 border-t pt-4 flex flex-col sm:flex-row sm:justify-between sm:items-center">
        <div className="mb-4 sm:mb-0">
          <h3 className="text-xl font-semibold">Cart Summary</h3>
          <p>
            Total Items:
            <span className="font-medium">{cart.totalQuantity}</span>
          </p>
          <p>
            Total Amount:
            <span className="font-medium">${cart.totalAmount.toFixed(2)}</span>
          </p>
        </div>

        <button
          onClick={handleClearCart}
          className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition"
        >
          Clear Cart
        </button>
      </div>
    </div>
  );
};

export default Cart;
