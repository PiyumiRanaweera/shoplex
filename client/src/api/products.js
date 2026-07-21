import API from "./client";

export const getProducts = (params) => API.get("/products", { params }).then(r => r.data);
export const getProductBySlug = (slug) => API.get(`/products/${slug}`).then(r => r.data);
export const getRelatedProducts = (slug) => API.get(`/products/${slug}/related`).then(r => r.data);