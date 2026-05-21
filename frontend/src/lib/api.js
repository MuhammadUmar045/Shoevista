import { requestJson } from './backend.js';

export const api = {
  getProducts: () => requestJson('/products'),
  getProduct: (id) => requestJson(`/product/${id}`),
  getCategory: (category) => requestJson(`/category/${encodeURIComponent(category)}`),
  getTopRated: () => requestJson('/filter/topRated'),
  getBestSellers: () => requestJson('/filter/bestSellers'),
  search: (query) => requestJson(`/products/search?q=${encodeURIComponent(query)}`),
  filter: ({ category, minPrice, maxPrice } = {}) => {
    const params = new URLSearchParams();

    if (category) {
      params.set('category', category);
    }

    if (minPrice !== undefined && minPrice !== null && minPrice !== '') {
      params.set('minPrice', String(minPrice));
    }

    if (maxPrice !== undefined && maxPrice !== null && maxPrice !== '') {
      params.set('maxPrice', String(maxPrice));
    }

    const query = params.toString();
    return requestJson(`/products/filterBy${query ? `?${query}` : ''}`);
  },
  list: (list) => requestJson(`/products/${encodeURIComponent(list)}`),
};