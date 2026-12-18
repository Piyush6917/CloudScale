export interface Product {
  id: number;
  name: string;
  sku: string;
  description: string | null;
  price: number;
  stock_quantity: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProductCreate {
  name: string;
  sku: string;
  description?: string | null;
  price: number;
  stock_quantity: number;
}

export interface ProductUpdate {
  name?: string;
  sku?: string;
  description?: string | null;
  price?: number;
  stock_quantity?: number;
  is_active?: boolean;
}
