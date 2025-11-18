'use client';

import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { DollarSign, ShoppingBag, Users, ArrowUp, ArrowDown, LucideIcon } from 'lucide-react';

// --- TYPE DEFINITIONS ---
// Defines the structure for a single report period's data
type ReportPeriodData = {
  totalSales: number;
  previousSales: number;
  totalOrders: number;
  previousOrders: number;
  totalCustomers: number;
  previousCustomers: number;
  avgOrderValue: number;
  previousAvgOrderValue: number;
  salesTrend: { name: string; sales: number }[];
  topItems: { name: string; sales: number; units: number }[];
};

// Defines the shape of the entire report data object
type ReportData = {
  today: ReportPeriodData;
  week: ReportPeriodData;
  month: ReportPeriodData;
};

// Defines the props for our StatCard component for type safety
type StatCardProps = {
  title: string;
  value: number;
  change: number;
  icon: LucideIcon;
  formatAsCurrency?: boolean;
};


// --- MOCK DATA (Updated for Recharts) ---
const reportData: ReportData = {
  today: {
    totalSales: 45750,
    previousSales: 42100,
    totalOrders: 112,
    previousOrders: 105,
    totalCustomers: 250,
    previousCustomers: 245,
    avgOrderValue: 408.48,
    previousAvgOrderValue: 400.95,
    salesTrend: [
      { name: '11am', sales: 2500 }, { name: '12pm', sales: 4800 }, { name: '1pm', sales: 7200 },
      { name: '2pm', sales: 5500 }, { name: '3pm', sales: 3100 }, { name: '4pm', sales: 2800 },
      { name: '5pm', sales: 4200 }, { name: '6pm', sales: 6100 }, { name: '7pm', sales: 9550 },
    ],
    topItems: [
      { name: 'Chicken Steam Momo', sales: 8800, units: 40 },
      { name: 'Newari Khaja Set', sales: 6750, units: 15 },
      { name: 'Chicken Chowmein', sales: 5000, units: 25 },
    ],
  },
  week: {
    totalSales: 315600,
    previousSales: 298000,
    totalOrders: 780,
    previousOrders: 750,
    totalCustomers: 1800,
    previousCustomers: 1750,
    avgOrderValue: 404.61,
    previousAvgOrderValue: 397.33,
    salesTrend: [
      { name: 'Sun', sales: 42000 }, { name: 'Mon', sales: 45000 }, { name: 'Tue', sales: 48000 },
      { name: 'Wed', sales: 46000 }, { name: 'Thu', sales: 49000 }, { name: 'Fri', sales: 52000 },
      { name: 'Sat', sales: 33600 },
    ],
    topItems: [
      { name: 'Chicken Steam Momo', sales: 61600, units: 280 },
      { name: 'Newari Khaja Set', sales: 45000, units: 100 },
      { name: 'Coke', sales: 24000, units: 300 },
    ],
  },
  month: {
    totalSales: 1250000,
    previousSales: 1150000,
    totalOrders: 3125,
    previousOrders: 2900,
    totalCustomers: 7500,
    previousCustomers: 7200,
    avgOrderValue: 400.00,
    previousAvgOrderValue: 396.55,
    salesTrend: [
      { name: 'Week 1', sales: 300000 }, { name: 'Week 2', sales: 320000 }, 
      { name: 'Week 3', sales: 310000 }, { name: 'Week 4', sales: 320000 },
    ],
    topItems: [
        { name: 'Chicken Steam Momo', sales: 220000, units: 1000 },
        { name: 'Newari Khaja Set', sales: 180000, units: 400 },
        { name: 'Coke', sales: 96000, units: 1200 },
    ],
  },
};

// --- Reusable StatCard Component (No changes) ---
const StatCard = ({ title, value, change, icon: Icon, formatAsCurrency = false }: StatCardProps) => {
    // ... same as before
    const isPositive = change >= 0;
    const changeValue = Math.abs(change);
  
    return (
      <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-slate-400">{title}</p>
          <Icon className="w-5 h-5 text-slate-500" />
        </div>
        <p className="text-3xl font-bold text-white">
          {formatAsCurrency ? `रू ${value.toLocaleString()}` : value.toLocaleString()}
        </p>
        <div className={`flex items-center text-sm mt-1 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {isPositive ? <ArrowUp size={14} className="mr-1" /> : <ArrowDown size={14} className="mr-1" />}
          <span>{changeValue.toFixed(2)}% vs previous period</span>
        </div>
      </div>
    );
};

// --- Main Reports Page ---
export default function ReportsPage() {
  const [timePeriod, setTimePeriod] = useState<keyof ReportData>('today');

  const currentData = reportData[timePeriod];
  const salesChange = ((currentData.totalSales - currentData.previousSales) / currentData.previousSales) * 100;
  const ordersChange = ((currentData.totalOrders - currentData.previousOrders) / currentData.previousOrders) * 100;
  const customersChange = ((currentData.totalCustomers - currentData.previousCustomers) / currentData.previousCustomers) * 100;

  return (
    <div className="space-y-8">
      {/* Header and Time Period Selector */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-3xl font-bold text-white">Reports</h1>
        <div className="flex items-center bg-slate-800 rounded-lg p-1 space-x-1">
          <button onClick={() => setTimePeriod('today')} className={`px-4 py-2 rounded-md transition ${timePeriod === 'today' ? 'bg-cyan-500 text-white font-semibold' : 'text-slate-300 hover:bg-slate-700'}`}>Today</button>
          <button onClick={() => setTimePeriod('week')} className={`px-4 py-2 rounded-md transition ${timePeriod === 'week' ? 'bg-cyan-500 text-white font-semibold' : 'text-slate-300 hover:bg-slate-700'}`}>This Week</button>
          <button onClick={() => setTimePeriod('month')} className={`px-4 py-2 rounded-md transition ${timePeriod === 'month' ? 'bg-cyan-500 text-white font-semibold' : 'text-slate-300 hover:bg-slate-700'}`}>This Month</button>
        </div>
      </div>

      {/* Key Performance Indicators (KPIs) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard title="Total Sales" value={currentData.totalSales} change={salesChange} icon={DollarSign} formatAsCurrency={true} />
        <StatCard title="Total Orders" value={currentData.totalOrders} change={ordersChange} icon={ShoppingBag} />
        <StatCard title="Total Customers" value={currentData.totalCustomers} change={customersChange} icon={Users} />
      </div>

      {/* Charts and Top Items */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Trend Chart using Recharts */}
        <div className="lg:col-span-2 bg-slate-800 p-6 rounded-lg">
          <h2 className="text-xl font-semibold text-white mb-4">Sales Trend</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={currentData.salesTrend}
                margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" tick={{ fill: '#9ca3af' }} fontSize={12} />
                <YAxis tick={{ fill: '#9ca3af' }} fontSize={12} tickFormatter={(value) => `रू${Number(value)/1000}k`} />
                <Tooltip
                  cursor={{ fill: 'rgba(107, 114, 128, 0.2)' }}
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    borderColor: '#374151',
                    color: '#e5e7eb'
                  }}
                  formatter={(value) => [`रू ${Number(value).toLocaleString()}`, 'Sales']}
                />
                <Bar dataKey="sales" fill="#22d3ee" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Selling Items */}
        <div className="bg-slate-800 p-6 rounded-lg">
          <h2 className="text-xl font-semibold text-white mb-4">Top Selling Items</h2>
          <ul className="space-y-4">
            {currentData.topItems.map((item, index) => (
              <li key={index} className="flex justify-between items-center">
                <div>
                  <p className="font-medium text-white">{item.name}</p>
                  <p className="text-sm text-slate-400">{item.units} units sold</p>
                </div>
                <p className="font-semibold text-white">रू {item.sales.toLocaleString()}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

