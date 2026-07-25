import { useEffect, useState } from "react";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import type { Customer } from "../types/customer";
import type { Product } from "../types/product";
import * as customerService from "../services/customer.service";
import * as productService from "../services/product.service";

interface Item {
  productId: string;
  productName?: string;
  sku?: string;
  quantity: number;
  unitPrice: number;
  maxQty?: number;
}

interface Props {
  onCancel: () => void;
  onSubmit: (payload: { customerId: string; items: { productId: string; quantity: number }[] }) => void;
}

const ChallanForm = ({ onCancel, onSubmit }: Props) => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<string>("");
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    (async () => {
      const c = await customerService.getCustomers();
      setCustomers(c);
      const p = await productService.getProducts();
      setProducts(p);
    })();
  }, []);

  const addItem = () => {
    setItems((s) => [...s, { productId: "", quantity: 1, unitPrice: 0 }]);
  };

  const removeItem = (idx: number) => {
    setItems((s) => s.filter((_, i) => i !== idx));
  };

  const updateItem = (idx: number, partial: Partial<Item>) => {
    setItems((s) => s.map((it, i) => (i === idx ? { ...it, ...partial } : it)));
  };

  const handleProductChange = (idx: number, productId: string) => {
    const p = products.find((x) => x.id === productId);
    if (p) {
      updateItem(idx, { productId: p.id, productName: p.name, sku: p.sku, unitPrice: p.unitPrice, maxQty: p.currentStock });
    } else {
      updateItem(idx, { productId: "", productName: undefined, sku: undefined, unitPrice: 0, maxQty: undefined });
    }
  };

  const total = items.reduce((sum, it) => sum + (it.unitPrice || 0) * (it.quantity || 0), 0);

  const handleSubmit = () => {
    // validation
    if (!selectedCustomer) return alert("Select customer");
    if (items.length === 0) return alert("Add at least one product");

    for (const it of items) {
      if (!it.productId) return alert("Select product for all items");
      if (!it.quantity || it.quantity <= 0) return alert("Enter valid quantity");
      if (it.maxQty !== undefined && it.quantity > it.maxQty) return alert(`Insufficient stock for ${it.productName}`);
    }

    onSubmit({ customerId: selectedCustomer, items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })) });
  };

  return (
    <div>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <select className="border rounded-lg p-3" value={selectedCustomer} onChange={(e) => setSelectedCustomer(e.target.value)}>
          <option value="">Select Customer</option>
          {customers.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <div className="text-right">
          <strong>Total: </strong> {total.toFixed(2)}
        </div>
      </div>

      <div className="space-y-3">
        {items.map((it, idx) => (
          <div key={idx} className="grid grid-cols-6 gap-2 items-center">
            <select className="col-span-2 border rounded-lg p-2" value={it.productId} onChange={(e) => handleProductChange(idx, e.target.value)}>
              <option value="">Select Product</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} (Stock: {p.currentStock})
                </option>
              ))}
            </select>

            <div className="col-span-1">
              <Input type="number" min={1} value={it.quantity} onChange={(e) => updateItem(idx, { quantity: Number(e.target.value) })} />
            </div>

            <div className="col-span-1">{it.unitPrice}</div>
            <div className="col-span-1">{it.maxQty ?? "-"}</div>

            <div className="col-span-1 flex gap-2">
              <Button type="button" className="bg-red-500 hover:bg-red-600" onClick={() => removeItem(idx)}>
                Remove
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex justify-between">
        <Button onClick={addItem}>Add Item</Button>

        <div className="flex gap-3">
          <Button className="bg-gray-500 hover:bg-gray-600" onClick={onCancel} type="button">
            Cancel
          </Button>

          <Button onClick={handleSubmit}>Create Challan</Button>
        </div>
      </div>
    </div>
  );
};

export default ChallanForm;
