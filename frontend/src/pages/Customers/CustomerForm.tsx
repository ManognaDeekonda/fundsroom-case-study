import { useForm } from "react-hook-form";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import type { Customer } from "../../types/customer";

export interface CustomerFormData {
  name: string;
  mobile: string;
  email: string;
  businessName: string;
  gstNumber?: string;
  customerType: string;
  address: string;
  status: string;
  notes?: string;
}

interface Props {
  onSubmit: (data: CustomerFormData) => void;
  onCancel: () => void;
  customer?: Customer;
}

const CustomerForm = ({
  onSubmit,
  onCancel,
  customer,
}: Props) => {
  const { register, handleSubmit } = useForm<CustomerFormData>({
    defaultValues: {
  name: customer?.name || "",
  mobile: customer?.mobile || "",
  email: customer?.email || "",
  businessName: customer?.businessName || "",
  gstNumber: customer?.gstNumber || "",
  customerType: customer?.customerType || "RETAIL",
  address: customer?.address || "",
  status: customer?.status || "ACTIVE",
  notes: customer?.notes || "",
},
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid grid-cols-2 gap-4"
    >
      <Input
        placeholder="Name"
        {...register("name", { required: true })}
      />

      <Input
        placeholder="Mobile"
        {...register("mobile", { required: true })}
      />

      <Input
        placeholder="Email"
        type="email"
        {...register("email", { required: true })}
      />

      <Input
        placeholder="Business Name"
        {...register("businessName", { required: true })}
      />

      <Input
        placeholder="GST Number"
        {...register("gstNumber")}
      />

      <select
        className="w-full border rounded-lg px-4 py-3"
        {...register("customerType")}
      >
        <option value="RETAIL">Retail</option>
        <option value="WHOLESALE">Wholesale</option>
        <option value="DISTRIBUTOR">Distributor</option>
      </select>

      <Input
        placeholder="Address"
        {...register("address", { required: true })}
      />

      <select
        className="w-full border rounded-lg px-4 py-3"
        {...register("status")}
      >
        <option value="ACTIVE">Active</option>
        <option value="INACTIVE">Inactive</option>
      </select>

      <div className="col-span-2">
        <Input
          placeholder="Notes"
          {...register("notes")}
        />
      </div>

      <div className="col-span-2 flex justify-end gap-3 mt-2">
        <Button
          type="button"
          className="bg-gray-500 hover:bg-gray-600"
          onClick={onCancel}
        >
          Cancel
        </Button>

        <Button type="submit">
          Save Customer
        </Button>
      </div>
    </form>
  );
};

export default CustomerForm;