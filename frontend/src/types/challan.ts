export interface ChallanItem {
  id?: string;
  productId: string;
  productName?: string;
  sku?: string;
  quantity: number;
  unitPrice: number;
}

export interface Challan {
  id: string;
  challanNumber: string;
  status: string;
  totalQuantity: number;
  createdAt: string;
  customer: {
    id: string;
    name: string;
  };
  items: ChallanItem[];
}
