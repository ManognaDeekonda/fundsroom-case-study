import { useEffect, useMemo, useState } from "react";
import Card from "../components/ui/Card";
import * as challanService from "../services/challan.service";
import type { Challan } from "../types/challan";

const SalesReportPage = () => {
  const [challans, setChallans] = useState<Challan[]>([]);
  const [from, setFrom] = useState<string>("");
  const [to, setTo] = useState<string>("");

  useEffect(() => {
    (async () => {
      const data = await challanService.getChallans();
      setChallans(data);
    })();
  }, []);

  const filtered = useMemo(() => {
    let rows = challans;
    if (from) {
      const f = new Date(from);
      rows = rows.filter((r) => new Date(r.createdAt) >= f);
    }
    if (to) {
      const t = new Date(to);
      rows = rows.filter((r) => new Date(r.createdAt) <= t);
    }
    return rows;
  }, [challans, from, to]);

  const totalRevenue = filtered.reduce((sum, c) => sum + c.items.reduce((s, it) => s + it.quantity * it.unitPrice, 0), 0);
  const totalChallans = filtered.length;

  const productMap = useMemo(() => {
    const map = new Map<string, { name: string; qty: number; amount: number }>();

    filtered.forEach((c) => {
      c.items.forEach((it) => {
        const existing = map.get(it.productId);
        if (existing) {
          existing.qty += it.quantity;
          existing.amount += it.quantity * it.unitPrice;
        } else {
          map.set(it.productId, { name: it.productName || "", qty: it.quantity, amount: it.quantity * it.unitPrice });
        }
      });
    });

    return Array.from(map.entries()).map(([id, v]) => ({ id, ...v })).sort((a, b) => b.qty - a.qty);
  }, [filtered]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Sales Report</h1>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card>
          <div>
            <div className="text-sm text-gray-500">Total Revenue</div>
            <div className="text-2xl font-bold">{totalRevenue.toFixed(2)}</div>
          </div>
        </Card>

        <Card>
          <div>
            <div className="text-sm text-gray-500">Total Challans</div>
            <div className="text-2xl font-bold">{totalChallans}</div>
          </div>
        </Card>

        <Card>
          <div>
            <div className="text-sm text-gray-500">Best Selling</div>
            <div className="text-lg font-semibold">{productMap[0]?.name || "-"}</div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex items-center gap-3 mb-4">
          <div>
            <label className="text-sm">From</label>
            <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="border rounded-lg p-2" />
          </div>

          <div>
            <label className="text-sm">To</label>
            <input type="date" value={to} onChange={(e) => setTo(e.target.value)} className="border rounded-lg p-2" />
          </div>
        </div>

        <table className="min-w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-6 py-3 text-left">Date</th>
              <th className="px-6 py-3 text-left">Challan #</th>
              <th className="px-6 py-3 text-left">Customer</th>
              <th className="px-6 py-3 text-left">Amount</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id} className="border-t hover:bg-slate-50">
                <td className="px-6 py-3">{new Date(c.createdAt).toLocaleDateString()}</td>
                <td className="px-6 py-3">{c.challanNumber}</td>
                <td className="px-6 py-3">{c.customer?.name}</td>
                <td className="px-6 py-3">{c.items.reduce((s, it) => s + it.quantity * it.unitPrice, 0).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="mt-6">
        <h2 className="text-lg font-semibold mb-2">Top Products</h2>
        <Card>
          <table className="min-w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-6 py-3 text-left">Product</th>
                <th className="px-6 py-3 text-left">Quantity</th>
                <th className="px-6 py-3 text-left">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {productMap.map((p) => (
                <tr key={p.id} className="border-t hover:bg-slate-50">
                  <td className="px-6 py-3">{p.name}</td>
                  <td className="px-6 py-3">{p.qty}</td>
                  <td className="px-6 py-3">{p.amount.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
};

export default SalesReportPage;
