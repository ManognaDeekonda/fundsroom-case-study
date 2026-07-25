import Table from "../components/ui/Table";
import type { Product } from "../types/product";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

interface Props {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

const ProductTable = ({ products, onEdit, onDelete }: Props) => {
  return (
    <Table headers={["Name", "SKU", "Price", "Stock", "Min Stock", "Actions"]}>
      {products.map((p) => (
        <tr key={p.id} className="border-t hover:bg-slate-50">
          <td className="px-6 py-4">{p.name}</td>
          <td className="px-6 py-4">{p.sku}</td>
          <td className="px-6 py-4">{p.unitPrice}</td>
          <td className="px-6 py-4">{p.currentStock}</td>
          <td className="px-6 py-4">{p.minimumStock}</td>
          <td className="px-6 py-4">
            <div className="flex gap-3">
              <button onClick={() => onEdit(p)} className="text-blue-600 hover:text-blue-800" title="Edit Product">
                <FiEdit2 size={18} />
              </button>

              <button onClick={() => onDelete(p)} className="text-red-600 hover:text-red-800" title="Delete Product">
                <FiTrash2 size={18} />
              </button>
            </div>
          </td>
        </tr>
      ))}
    </Table>
  );
};

export default ProductTable;
