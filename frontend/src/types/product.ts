export interface Product {
  id: string;
  name: string;
  sku?: string;
  unitPrice: number;
  minimumStock: number;
  currentStock: number;
  description?: string;
}
