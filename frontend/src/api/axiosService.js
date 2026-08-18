import axiosInstance from "./axiosInstance";

export const getProducts = () => {
    return axiosInstance.get('/products')
}

export const getOrders = () => {
    return axiosInstance.get('/orders')
}

export const getProductById = (id) => {
  return axiosInstance.get(`/products/${id}`)
}

export const getOrderById = (id) => {
  return axiosInstance.get(`/orders/${id}`)
}

export const deleteProduct = (id) => {
  return axiosInstance.delete(`/products/${id}`)
}

export const updateProduct = (id, product) => {
  return axiosInstance.put(`/products/${id}`, product)
}

export const addProduct = (product) => {
  return axiosInstance.post('/products', product)
}