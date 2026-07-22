import API from "./client";

export const getOrderById = (id) => API.get(`/checkout/order/${id}`).then(r => r.data);