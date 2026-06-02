import { useEffect, useState, useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { Bar } from "react-chartjs-2";
import "./Dashboard.css";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale);

const Dashboard = () => {
  const { role } = useContext(AuthContext);
  console.log(role)
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get("/dashboard/").then(res => setData(res.data));
  }, []);

  if (!data) return <p className="loading">Loading...</p>;

  const chartData = {
    labels: data.categoryWise.map(c => c._id),
    datasets: [
      {
        label: "Category Totals",
        data: data.categoryWise.map(c => c.total)
      }
    ]
  };

  return (
    <div className="dashboard-container">

      <h2 className="dashboard-title">Dashboard ({role})</h2>

      {/* Summary Cards */}
      <div className="cards">
        <div className="card income">
          <h4>Total Income</h4>
          <p>₹{data.totalIncome}</p>
        </div>

        <div className="card expense">
          <h4>Total Expense</h4>
          <p>₹{data.totalExpense}</p>
        </div>

        <div className="card balance">
          <h4>Balance</h4>
          <p>₹{data.balance}</p>
        </div>
      </div>

      {/* Chart */}
      {(role === "analyst" || role === "admin") && (
        <div className="chart-container">
          <Bar data={chartData} />
        </div>
      )}

      {/* Viewer message */}
      {role === "viewer" && (
        <p className="viewer-msg">
          Detailed analytics available for Analysts/Admins only
        </p>
      )}
    </div>
  );
};

export default Dashboard;