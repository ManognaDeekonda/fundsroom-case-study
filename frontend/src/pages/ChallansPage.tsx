import { useEffect, useState } from "react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Modal from "../components/ui/Modal";
import ChallanForm from "./ChallanForm";
import ChallanTable from "./ChallanTable";
import ChallanView from "./ChallanView";
import * as challanService from "../services/challan.service";
import type { Challan } from "../types/challan";

const ChallansPage = () => {
  const [challans, setChallans] = useState<Challan[]>([]);
  const [loading, setLoading] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [viewing, setViewing] = useState<Challan | null>(null);
  const [viewOpen, setViewOpen] = useState(false);

  const fetchChallans = async () => {
    setLoading(true);
    try {
      const data = await challanService.getChallans();
      setChallans(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChallans();
  }, []);

  const handleCreate = async (payload: any) => {
    try {
      await challanService.createChallan(payload);
      setIsCreateOpen(false);
      fetchChallans();
    } catch (err: any) {
      alert(err?.message || "Failed to create challan");
    }
  };

  const handleView = async (id: string) => {
    const data = await challanService.getChallanById(id);
    setViewing(data);
    setViewOpen(true);
  };

  const handleCancel = async (c: Challan) => {
    if (!confirm(`Cancel challan ${c.challanNumber}?`)) return;
    await challanService.cancelChallan(c.id);
    fetchChallans();
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Challans</h1>
        <Button onClick={() => setIsCreateOpen(true)}>Create Challan</Button>
      </div>

      <Card>
        {loading ? <div>Loading...</div> : <ChallanTable challans={challans} onView={handleView} onCancel={handleCancel} />}
      </Card>

      <Modal isOpen={isCreateOpen} title="Create Challan" onClose={() => setIsCreateOpen(false)}>
        <ChallanForm onCancel={() => setIsCreateOpen(false)} onSubmit={handleCreate} />
      </Modal>

      <ChallanView challan={viewing} isOpen={viewOpen} onClose={() => setViewOpen(false)} />
    </div>
  );
};

export default ChallansPage;
