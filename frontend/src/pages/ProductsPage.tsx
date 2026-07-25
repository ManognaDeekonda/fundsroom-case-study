import { useEffect, useState } from "react";
import Button from "../components/ui/Button";
import Modal from "../components/ui/Modal";
import Card from "../components/ui/Card";
import ProductTable from "./ProductTable";
import ProductForm from "./ProductForm";
import type { Product } from "../types/product";
import * as productService from "../services/product.service";

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [search, setSearch] = useState("");

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const data = await productService.getProducts();
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAdd = () => {
    setEditing(null);
    setIsOpen(true);
  };

  const handleEdit = (p: Product) => {
    setEditing(p);
    setIsOpen(true);
  };

  const handleDelete = async (p: Product) => {
    if (!confirm(`Delete product ${p.name}?`)) return;
    await productService.deleteProduct(p.id);
    fetchProducts();
  };

  const handleSubmit = async (data: any) => {
    try {
      if (editing) {
        await productService.updateProduct(editing.id, data);
      } else {
        await productService.createProduct(data);
      }

      setIsOpen(false);
      fetchProducts();
    } catch (err: any) {
      alert(err?.message || "Failed");
    }
  };

  const filtered = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || (p.sku || "").toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Products</h1>

        <div className="flex gap-3">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." className="border rounded-lg px-4 py-2" />

          <Button onClick={handleAdd}>Add Product</Button>
        </div>
      </div>

      <Card>
        {loading ? (
          <div>Loading...</div>
        ) : (
          <ProductTable products={filtered} onEdit={handleEdit} onDelete={handleDelete} />
        )}
      </Card>

      <Modal isOpen={isOpen} title={editing ? "Edit Product" : "Add Product"} onClose={() => setIsOpen(false)}>
        <ProductForm onSubmit={handleSubmit} onCancel={() => setIsOpen(false)} product={editing || undefined} />
      </Modal>
    </div>
  );
};

export default ProductsPage;
