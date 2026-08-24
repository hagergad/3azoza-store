import api from "./api";

const MAX_PAGE_SIZE = 100;

function mapProduct(product) {
  if (!product) return product;

  return {
    ...product,
    id: product._id,
  };
}

export async function getProducts() {
  const response = await api.get("/api/products", {
    params: { limit: MAX_PAGE_SIZE },
  });

  const products = response.data?.data || [];
  return products.map(mapProduct);
}

export async function getProductById(id) {
  const response = await api.get(`/api/products/${id}`);

  return mapProduct(response.data?.data);
}