import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  totalQuantity: 0,
  totalAmount: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    AddToCart: (state, action) => {
      const newItem = action.payload;
      const existingItem = state.items.find((item) => item._id === newItem._id);
      if (existingItem) {
        // If item already exists, increase quantity
        existingItem.quantity += 1;
        existingItem.totalPrice += newItem.price;
      } else {
        // If new item, add to cart with quantity 1
        state.items.push({
          _id: newItem._id,
          _type: newItem._type,
          name: newItem.name,
          price: newItem.price,
          discountedPercentage: newItem.discountedPercentage,
          category: newItem.category,
          brand: newItem.brand,
          badge: newItem.badge,
          isAvailable: newItem.isAvailable,
          offer: newItem.offer,
          description: newItem.description,
          images: newItem.images,
          tags: newItem.tags,
          quantity: 1,
          totalPrice: newItem.price,
        });
      }

      // Update totals
      state.totalQuantity += 1;
      state.totalAmount += newItem.price;
    },
    // Increase quantity
    IncreaseQuantity: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find((item) => item._id === id);

      if (existingItem) {
        existingItem.quantity += 1;
        existingItem.totalPrice += existingItem.price;
        state.totalQuantity += 1;
        state.totalAmount += existingItem.price;
      }
    },

    // Decrease quantity
    DecreaseQuantity: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find((item) => item._id === id);

      if (existingItem && existingItem.quantity > 1) {
        existingItem.quantity -= 1;
        existingItem.totalPrice -= existingItem.price;
        state.totalQuantity -= 1;
        state.totalAmount -= existingItem.price;
      }
    },

    // Remove item from cart
    RemoveFromCart: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find((item) => item._id === id);

      if (existingItem) {
        state.totalQuantity -= existingItem.quantity;
        state.totalAmount -= existingItem.totalPrice;
        state.items = state.items.filter((item) => item._id !== id);
      }
    },

    // Clear entire cart
    ClearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
    },
  },
});

export const {
  AddToCart,
  IncreaseQuantity,
  DecreaseQuantity,
  RemoveFromCart,
  ClearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
