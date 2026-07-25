import { useEffect, useState } from "react";
import { getDashboardStats } from "../../services/dashboard.service";
import type { DashboardStats } from "../../types/dashboard";

const DashboardPage = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchStats();
  }, []);

  if (!stats) {
    return <p>Loading...</p>;
  }

  const cards = [
    { title: "Customers", value: stats.customers },
    { title: "Products", value: stats.products },
    { title: "Challans", value: stats.challans },
    { title: "Low Stock", value: stats.lowStockProducts },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div
            key={card.title}
            className="bg-white rounded-xl shadow p-6"
          >
            <h2 className="text-gray-500 text-sm">{card.title}</h2>

            <p className="text-4xl font-bold mt-3">
              {card.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage;