import axios from 'axios'

export interface ProductGetParams {
  search?: string
  category?: string
  sortBy?: 'price' | 'rating'
  sortOrder?: 'asc' | 'desc'
  page?: number
  limit?: number
}

export interface ProductListResponse {
  data: unknown[]
  total: number
}

export interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating?: { rate: number; count: number }
}

const BASE_URL = 'https://fakestoreapi.com'

export class ProductService {
  static async get(params: ProductGetParams = {}): Promise<ProductListResponse> {
    const { category } = params
    const maxItems = 100
    const url = category
      ? `${BASE_URL}/products/category/${encodeURIComponent(category)}`
      : `${BASE_URL}/products`
    const response = await axios.get(url)
    const body = response.data
    if (Array.isArray(body)) {
      const data = body.slice(0, maxItems)
      return { data, total: data.length }
    }
    if (body && typeof body === 'object' && Array.isArray(body.data) && typeof body.total === 'number') {
      return { data: body.data, total: body.total }
    }
    return { data: [], total: 0 }
  }

  static async getById(id: number): Promise<Product | null> {

      const response = await axios.get<Product>(`${BASE_URL}/products/${id}`)
      return response.data
  }

  static async getCategories() {
    const response = await axios.get<string[]>(`${BASE_URL}/products/categories`)
    return response.data
  }
}
