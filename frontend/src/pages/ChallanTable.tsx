import Table from "../components/ui/Table";
import type { Challan } from "../types/challan";
import { FiTrash2, FiEye } from "react-icons/fi";

interface Props {
  challans: Challan[];
  onView: (id: string) => void;
  onCancel: (c: Challan) => void;
}

const ChallanTable = ({ challans, onView, onCancel }: Props) => {
  return (
    <Table headers={["Challan #", "Customer", "Qty", "Amount", "Date", "Status", "Actions"]}>
      {challans.map((c) => {
        const amount = c.items.reduce((s, it) => s + it.quantity * it.unitPrice, 0);

        return (
          <tr key={c.id} className="border-t hover:bg-slate-50">
            <td className="px-6 py-4">{c.challanNumber}</td>
            <td className="px-6 py-4">{c.customer?.name}</td>
            <td className="px-6 py-4">{c.totalQuantity}</td>
            <td className="px-6 py-4">{amount.toFixed(2)}</td>
            <td className="px-6 py-4">{new Date(c.createdAt).toLocaleString()}</td>
            <td className="px-6 py-4">{c.status}</td>
            <td className="px-6 py-4">
              <div className="flex gap-3">
                <button onClick={() => onView(c.id)} title="View" className="text-blue-600 hover:text-blue-800">
                  <FiEye size={18} />
                </button>

                {c.status !== "CANCELLED" && (
                  <button onClick={() => onCancel(c)} title="Cancel" className="text-red-600 hover:text-red-800">
                    <FiTrash2 size={18} />
                  </button>
                )}
              </div>
            </td>
          </tr>
        );
      })}
    </Table>
  );
};

export default ChallanTable;
