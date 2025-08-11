import React from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { AddToCart } from "../../redux/cartSlice.js";

export default function AddToCartButton({ item }) {
  const dispatch = useDispatch();
  const handleAddToCart = () => {
    dispatch(AddToCart(item));

    toast.success(`${item?.name} added succefully`);
  };

  return (
    <div>
      <button
        onClick={handleAddToCart}
        disabled={!item.isAvailable}
        className={!item.isAvailable ? "disabled" : ""}
      >
        {item.isAvailable ? "Add to Cart" : "Out of Stock"}
      </button>
    </div>
  );
}
