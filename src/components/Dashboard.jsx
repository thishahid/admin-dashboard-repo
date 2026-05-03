import React from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, ArcElement, BarElement, Tooltip, Legend, Title } from 'chart.js';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import { TrendingUp, MessageSquare, Star, Users } from 'lucide-react';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, BarElement, Tooltip, Legend, Title);

// Global defaults for dark theme
ChartJS.defaults.color = '#a1a1aa';
ChartJS.defaults.borderColor = '#2a2a3a';

export default function Dashboard({ data }) {
  if (!data || data.length === 0) return <div className="text-center py-10 text-text-muted">No data available</div>;

  // 1. Calculate KPIs
  const totalFeedback = data.length;
  const avgRating = (data.reduce((acc, curr) => acc + curr.rating, 0) / totalFeedback).toFixed(1);
  const resolvedCount = data.filter(i => i.status === 'resolved').length;
  const urgentCount = data.filter(i => i.priority === 'urgent').length;

  // 2. Prepare Chart Data
  // Chart: Feedback over time (Last 7 days)
  const last7Days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().split('T')[0];
  });

  const feedbackCounts = last7Days.map(date => {
    return data.filter(item => item.created_at.startsWith(date)).length;
  });

  // Chart: Category Breakdown
  const categories = ['product', 'service', 'support', 'website', 'other'];
  const categoryCounts = categories.map(cat => data.filter(i => i.category === cat).length);

  // Chart: Rating Distribution
  const ratings = [1, 2, 3, 4, 5];
  const ratingCounts = ratings.map(r => data.filter(i => i.rating === r).length);

  // Chart Configurations
  const lineOptions = { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } };
  const doughnutOptions = { responsive: true, plugins: { legend: { position: 'bottom' } } };
  const barOptions = { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } };

  const lineData = { labels: last7Days.map(d => new Date(d).toLocaleDateString(undefined, { weekday: 'short' })), datasets: [{ label: 'Feedback', data: feedbackCounts, borderColor: '#f59e0b', backgroundColor: 'rgba(245, 158, 11, 0.2)', tension: 0.4, fill: true }] };
  
  const doughnutData = { labels: categories, datasets: [{ data: categoryCounts, backgroundColor: ['#f59e0b', '#3b82f6', '#10b981', '#8b5cf6', '#64748b'] }] };
  
  const barData = { labels: ratings, datasets: [{ label: 'Count', data: ratingCounts, backgroundColor: '#f59e0b' }] };

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface border border-surface-border p-4 rounded-xl">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-text-muted text-xs uppercase font-bold">Total Feedback</p>
              <h3 className="text-2xl font-bold mt-1">{totalFeedback}</h3>
            </div>
            <MessageSquare className="text-accent" />
          </div>
        </div>
        <div className="bg-surface border border-surface-border p-4 rounded-xl">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-text-muted text-xs uppercase font-bold">Avg Rating</p>
              <h3 className="text-2xl font-bold mt-1 flex items-center gap-1">
                {avgRating} <Star className="w-4 h-4 text-accent fill-accent" />
              </h3>
            </div>
            <TrendingUp className="text-green-500" />
          </div>
        </div>
        <div className="bg-surface border border-surface-border p-4 rounded-xl">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-text-muted text-xs uppercase font-bold">Resolved</p>
              <h3 className="text-2xl font-bold mt-1 text-green-500">{resolvedCount}</h3>
            </div>
            <Star className="text-green-500" />
          </div>
        </div>
        <div className="bg-surface border border-surface-border p-4 rounded-xl">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-text-muted text-xs uppercase font-bold">Urgent</p>
              <h3 className="text-2xl font-bold mt-1 text-red-500">{urgentCount}</h3>
            </div>
            <Users className="text-red-500" />
          </div>
        </div>
      </div>

      {/* Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line Chart (Full Width on Mobile) */}
        <div className="lg:col-span-2 bg-surface border border-surface-border p-6 rounded-xl">
          <h3 className="font-display text-lg font-bold mb-4">Feedback Trend (Last 7 Days)</h3>
          <div className="relative h-64 w-full">
            <Line data={lineData} options={lineOptions} />
          </div>
        </div>

        {/* Doughnut Chart */}
        <div className="bg-surface border border-surface-border p-6 rounded-xl">
          <h3 className="font-display text-lg font-bold mb-4">By Category</h3>
          <div className="relative h-64 w-full">
            <Doughnut data={doughnutData} options={doughnutOptions} />
          </div>
        </div>

        {/* Bar Chart */}
        <div className="lg:col-span-3 bg-surface border border-surface-border p-6 rounded-xl">
          <h3 className="font-display text-lg font-bold mb-4">Rating Distribution</h3>
          <div className="relative h-64 w-full max-w-2xl mx-auto">
            <Bar data={barData} options={barOptions} />
          </div>
        </div>
      </div>
    </div>
  );
}