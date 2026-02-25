import { baseApi } from '../../shared/api/baseApi';
import type { Product, ProductsResponse, ProductsQueryParams } from '../../shared/types';

export const productApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<ProductsResponse, ProductsQueryParams>({
      query: ({ limit = 10, skip = 0, q }) => {
        if (q && q.trim()) {
          return {
            url: '/products/search',
            params: { q, limit, skip },
          };
        }
        return {
          url: '/products',
          params: { limit, skip },
        };
      },
      providesTags: ['Products'],
    }),
    getProductById: builder.query<Product, number>({
      query: (id) => `/products/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Products', id }],
    }),
  }),
});

export const { useGetProductsQuery, useGetProductByIdQuery } = productApi;
