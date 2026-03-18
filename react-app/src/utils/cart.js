export function getCart() {
  try {
    const raw = localStorage.getItem("cart");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function setCart(items) {
  localStorage.setItem("cart", JSON.stringify(items));
}

export function addToCart(item) {
  const cart = getCart();
  const idx = cart.findIndex((x) => x.id === item.id);
  if (idx >= 0) {
    cart[idx] = { ...cart[idx], ...item };
  } else {
    cart.unshift(item);
  }
  setCart(cart);
  return cart;
}

export function removeFromCart(id) {
  const cart = getCart().filter((x) => x.id !== id);
  setCart(cart);
  return cart;
}

export function updateCartItemDays(id, days) {
  const cart = getCart();
  const idx = cart.findIndex((x) => x.id === id);
  if (idx < 0) return cart;
  cart[idx] = { ...cart[idx], days };
  setCart(cart);
  return cart;
}

export function clearCart() {
  setCart([]);
  return [];
}

