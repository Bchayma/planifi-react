import React, { useState, useEffect } from "react";
import axios from "axios";
import AppBar from './AppBar';
import Sidebar from './Sidebar';
import { Bar, Pie } from 'react-chartjs-2'; // Importing chart components
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend } from 'chart.js'; // Import ArcElement for Pie charts
import "./styles/Dashboardprojet.css";

// Register chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend); // Add ArcElement here

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  // Fetch project statistics when the component mounts
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get('http://localhost:5000/project-statistics'); // Assuming your backend route is /api/project-stats
        setStats(response.data);
      } catch (error) {
        console.error("Error fetching project statistics:", error);
      }
    };

    fetchStats();
  }, []);

  // Chart data for the Bar chart
  const barChartData = {
    labels: ['Total Projects', 'Completed Projects', 'Ongoing Projects'],
    datasets: [
      {
        label: 'Project Statistics',
        data: [
          stats?.totalProjects || 0,
          stats?.completedProjects || 0,
          stats?.ongoingProjects || 0
        ],
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
        borderColor: ['#FF6384', '#36A2EB', '#FFCE56'],
        borderWidth: 1,
      },
    ],
  };

  // Chart data for the Pie chart (average progress)
  const pieChartData = {
    labels: ['Completed', 'Remaining'],
    datasets: [
      {
        data: [
          stats?.averageProgress || 0,
          100 - (stats?.averageProgress || 0)
        ],
        backgroundColor: ['#4CAF50', '#FF9800'],
      },
    ],
  };

  return (
    <div className="dashboard1">
      <div className="app-container1">
        {/* AppBar */}
        <AppBar />
      </div>
      <main className="dashboard-main1">
        <div className="app-content">
          {/* Sidebar */}
          <Sidebar />

          {/* Main Section */}
        </div>
        <section className="content3">
          {stats ? (
            <div className="project-stats">
              <h2>Project Statistics</h2>
              <div className="stat-item">
                <strong>Total Projects:</strong> {stats.totalProjects}
              </div>
              <div className="stat-item">
                <strong>Completed Projects:</strong> {stats.completedProjects}
              </div>
              <div className="stat-item">
                <strong>Ongoing Projects:</strong> {stats.ongoingProjects}
              </div>
              <div className="stat-item">
                <strong>Average Progress:</strong> {stats.averageProgress.toFixed(2)}%
              </div>
              
              <div className="charts-row">
                {/* Bar Chart for Projects */}
                <div className="chart-container">
                  <h3>Projects Overview</h3>
                  <Bar
                    data={barChartData}
                    options={{
                      responsive: true,
                      plugins: {
                        title: { display: true, text: 'Projects Statistics' },
                      },
                    }}
                  />
                </div>

                {/* Pie Chart for Progress */}
                <div className="chart-container">
                  <h3>Average Progress</h3>
                  <Pie
                    data={pieChartData}
                    options={{
                      responsive: true,
                      plugins: {
                        title: { display: true, text: 'Project Progress' },
                      },
                    }}
                  />
                </div>
              </div>


            </div>
          ) : (
            <p>Loading statistics...</p>
          )}
        </section>
      </main>
    </div>
  );
};

export default Dashboard;