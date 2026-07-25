import Table from "../../components/ui/Table";
import type { Customer } from "../../types/customer";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

interface Props {
  customers: Customer[];
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}

const CustomerTable = ({
  customers,
  onEdit,
  onDelete,
}: Props) => {
  return (
    <Table
      headers={[
        "Name",
        "Business",
        "Mobile",
        "Email",
        "Type",
        "Status",
        "Actions",
      ]}
    >
      {customers.map((customer) => (
        <tr
          key={customer.id}
          className="border-t hover:bg-slate-50"
        >
          <td className="px-6 py-4">{customer.name}</td>

          <td className="px-6 py-4">
            {customer.businessName}
          </td>

          <td className="px-6 py-4">
            {customer.mobile}
          </td>

          <td className="px-6 py-4">
            {customer.email}
          </td>

          <td className="px-6 py-4">
            {customer.customerType}
          </td>

          <td className="px-6 py-4">
            {customer.status}
          </td>

          <td className="px-6 py-4">
            <div className="flex gap-3">
              <button
                onClick={() => onEdit(customer)}
                className="text-blue-600 hover:text-blue-800"
                title="Edit Customer"
              >
                <FiEdit2 size={18} />
              </button>

              <button
                onClick={() => onDelete(customer)}
                className="text-red-600 hover:text-red-800"
                title="Delete Customer"
              >
                <FiTrash2 size={18} />
              </button>
            </div>
          </td>
        </tr>
      ))}
    </Table>
  );
};

export default CustomerTable;