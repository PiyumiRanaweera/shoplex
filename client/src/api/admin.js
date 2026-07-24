import API from "./client";

export const getAdminStats = () => API.get("/admin/stats").then(r => r.data);
export const getAllOrders = () => API.get("/admin/orders").then(r => r.data);
export const advanceOrder = (id) => API.patch(`/admin/orders/${id}/advance`).then(r => r.data);
export const getInventory = () => API.get("/admin/inventory").then(r => r.data);
export const updateVariantStock = (productId, variantId, stock) =>
  API.patch(`/admin/products/${productId}/variant/${variantId}`, { stock }).then(r => r.data);
export const updateProductPricing = (id, basePrice, discountPct) =>
  API.patch(`/admin/products/${id}/pricing`, { basePrice, discountPct }).then(r => r.data);
export const toggleProductActive = (id) =>
  API.patch(`/admin/products/${id}/toggle`).then(r => r.data);