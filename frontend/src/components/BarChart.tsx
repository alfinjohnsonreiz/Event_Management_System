import React, { useEffect, useState } from "react";
import { eventSummaryOne } from "../services/allApi";
import { BarChart as MuiBarChart } from "@mui/x-charts/BarChart";

interface Category {
  name: string;
  allocated: number;
  spent: number;
  totalBillAmount: number;
}

interface Props {
  eventId: number;
}

const BarChart: React.FC<Props>= ({ eventId }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [eventName, setEventName] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchEvent = async (eventId: number) => {
    setLoading(true);
    try {
      const response = await eventSummaryOne(eventId);
      if (response.data.success) {
        setCategories(response.data.categories);
        setEventName(response.data.event.name);
      } else {
        console.error("Failed to fetch event data");
        setCategories([]);
      }
    } catch (err) {
      console.error("Error fetching event data:", err);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (eventId) {
      fetchEvent(eventId);
    }
  }, [eventId]);

  if (loading) return <div>Loading...</div>;
  if (categories.length === 0) return <div>No categories found.</div>;

  // Prepare data for the BarChart
  const xAxisLabels = categories.map((cat) => cat.name);
  const allocatedData = categories.map((cat) => cat.allocated);
  const spentData = categories.map((cat) => cat.totalBillAmount);

  return (
    <>
      <h1>{eventName} Budget Summary</h1>
      <MuiBarChart
        xAxis={[{ data: xAxisLabels }]}
        series={[
          { label: "Allocated", data: allocatedData },
          { label: "Spent", data: spentData },
        ]}
        height={400}
        width={400}
      />
    </>
  );
};

export default BarChart;
