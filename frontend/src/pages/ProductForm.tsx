import { useForm } from "react-hook-form";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import type { Product } from "../types/product";

export interface ProductFormData {
  name: string;
  sku?: string;
  unitPrice: number;
  minimumStock: number;
  currentStock: number;
  description?: string;
}

interface Props {
  onSubmit: (data: ProductFormData) => void;
  onCancel: () => void;
  product?: Product;
}

const ProductForm = ({ onSubmit, onCancel, product }: Props) => {
  const { register, handleSubmit } = useForm<ProductFormData>({
    defaultValues: {
      name: product?.name || "",
      sku: product?.sku || "",
      unitPrice: product?.unitPrice || 0,
      minimumStock: product?.minimumStock || 0,
      currentStock: product?.currentStock || 0,
      description: product?.description || "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-2 gap-4">
      <Input placeholder="Name" {...register("name", { required: true })} />

      <Input placeholder="SKU" {...register("sku")} />

      <Input
        placeholder="Unit Price"
        type="number"
        step="0.01"
        {...register("unitPrice", { valueAsNumber: true })}
      />

      <Input
        placeholder="Current Stock"
        type="number"
        {...register("currentStock", { valueAsNumber: true })}
      />

      <Input
        placeholder="Minimum Stock"
        type="number"
        {...register("minimumStock", { valueAsNumber: true })}
      />

      <div className="col-span-2">
        <Input placeholder="Description" {...register("description")} />
      </div>

      <div className="col-span-2 flex justify-end gap-3 mt-2">
        <Button type="button" className="bg-gray-500 hover:bg-gray-600" onClick={onCancel}>
          Cancel
        </Button>

        <Button type="submit">Save Product</Button>
      </div>
    </form>
  );
};

export default ProductForm;
