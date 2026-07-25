import Modal from "../components/ui/Modal";
import type { Challan } from "../types/challan";

interface Props {
  challan?: Challan | null;
  isOpen: boolean;
  onClose: () => void;
}

const ChallanView = ({ challan, isOpen, onClose }: Props) => {
  if (!challan) return null;

  const amount = challan.items.reduce((s, it) => s + it.quantity * it.unitPrice, 0);

  return (
    <Modal isOpen={isOpen} title={`Challan ${challan.challanNumber}`} onClose={onClose}>
      <div>
        <div className="mb-4">
          <strong>Customer:</strong> {challan.customer.name}
        </div>

        <div className="mb-4">
          <strong>Date:</strong> {new Date(challan.createdAt).toLocaleString()}
        </div>

        <div className="mb-4">
          <table className="min-w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-4 py-2 text-left">Product</th>
                <th className="px-4 py-2 text-left">Qty</th>
                <th className="px-4 py-2 text-left">Unit Price</th>
                <th className="px-4 py-2 text-left">Total</th>
              </tr>
            </thead>
            <tbody>
              {challan.items.map((it) => (
                <tr key={it.productId} className="border-t">
                  <td className="px-4 py-2">{it.productName}</td>
                  <td className="px-4 py-2">{it.quantity}</td>
                  <td className="px-4 py-2">{it.unitPrice}</td>
                  <td className="px-4 py-2">{(it.unitPrice * it.quantity).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="text-right">
          <strong>Amount: </strong> {amount.toFixed(2)}
        </div>
      </div>
    </Modal>
  );
};

export default ChallanView;
