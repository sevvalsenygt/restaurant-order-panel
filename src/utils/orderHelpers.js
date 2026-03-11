export const addItemToCart = (cart, product) => {
  const existingItem = cart.find((item) => item.id === product.id);

  if (existingItem) {
    return cart.map((item) =>
      item.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
  }

  return [...cart, { ...product, quantity: 1 }];
};

export const increaseCartItemQuantity = (cart, id) => {
  return cart.map((item) =>
    item.id === id ? { ...item, quantity: item.quantity + 1 } : item
  );
};

export const decreaseCartItemQuantity = (cart, id) => {
  return cart
    .map((item) =>
      item.id === id ? { ...item, quantity: item.quantity - 1 } : item
    )
    .filter((item) => item.quantity > 0);
};

export const removeCartItem = (cart, id) => {
  return cart.filter((item) => item.id !== id);
};

export const getCartTotalAmount = (cart) => {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
};

export const getCartTotalItemCount = (cart) => {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
};