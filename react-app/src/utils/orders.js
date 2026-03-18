export function getOrders() {
  try {
    const raw = localStorage.getItem("orders");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function addOrder(order) {
  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem("orders", JSON.stringify(orders));
  return orders;
}

