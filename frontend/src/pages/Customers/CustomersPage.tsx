import { useEffect, useState } from "react";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import {
  getCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../../services/customer.service";
import type { Customer } from "../../types/customer";
import CustomerTable from "./CustomerTable";
import CustomerForm, { type CustomerFormData } from "./CustomerForm";

const CustomersPage = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] =
  useState<Customer | null>(null);

  const fetchCustomers = async () => {
    try {
      const data = await getCustomers();
      setCustomers(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleSaveCustomer = async (
  data: CustomerFormData
) => {
  try {
    if (selectedCustomer) {
      await updateCustomer(selectedCustomer.id, data);
    } else {
      await createCustomer(data);
    }

    setSelectedCustomer(null);
    setIsModalOpen(false);
    fetchCustomers();
  } catch (error) {
    console.error(error);
  }
};
  const handleEdit = (customer: Customer) => {
  setSelectedCustomer(customer);
  setIsModalOpen(true);
};

const handleDelete = async (customer: Customer) => {
  const confirmDelete = window.confirm(
    `Delete ${customer.name}?`
  );

  if (!confirmDelete) return;

  try {
    await deleteCustomer(customer.id);

    fetchCustomers();
  } catch (error) {
    console.error(error);
  }
};

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Customers</h1>

        <Button
        onClick={() => {
            setSelectedCustomer(null);
            setIsModalOpen(true);
        }}
        >
        Add Customer
        </Button>
      </div>

      <CustomerTable
        customers={customers}
        onEdit={handleEdit}
        onDelete={handleDelete}
        />

      <Modal
        isOpen={isModalOpen}
        title={
  selectedCustomer
    ? "Edit Customer"
    : "Add Customer"
}
        onClose={() => setIsModalOpen(false)}
      >
        <CustomerForm
  customer={selectedCustomer ?? undefined}
  onSubmit={handleSaveCustomer}
  onCancel={() => {
    setSelectedCustomer(null);
    setIsModalOpen(false);
  }}
/>
      </Modal>
    </div>
  );
};

export default CustomersPage;