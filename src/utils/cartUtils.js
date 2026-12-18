export const PROMO_CODES = {
  SHOP10: 0.1,
  KR5: 0.15
};

export function normalizePromoCode(code) {
  return String(code || '').trim().toUpperCase();
}

export function getPromoDiscountRate(code) {
  const normalizedCode = normalizePromoCode(code);
  return PROMO_CODES[normalizedCode] ?? 0;
}

export function getCartItemCount(cart) {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

export function getCartSubtotal(cart) {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

export function calculateCartTotals(cart, discountRate = 0) {
  const subtotal = getCartSubtotal(cart);
  const discount = Math.round(subtotal * discountRate);
  return {
    subtotal,
    discount,
    total: subtotal - discount
  };
}

export function addProductToCart(cart, product) {
  const existingItem = cart.find((item) => item.productId === product.id);

  if (existingItem) {
    return cart.map((item) =>
      item.productId === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
  }

  return [
    ...cart,
    {
      productId: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: 1
    }
  ];
}

export function changeCartItemQuantity(cart, productId, delta) {
  return cart.map((item) =>
    item.productId === productId
      ? { ...item, quantity: Math.max(1, item.quantity + delta) }
      : item
  );
}

export function removeProductFromCart(cart, productId) {
  return cart.filter((item) => item.productId !== productId);
}
