'use client';

import { ArrowUpRight, DollarSign, Receipt, Users, Loader2, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import React, { useEffect, useState } from "react";

// Define Order type based on your backend
type OrderItem = {
  menuItemId: {
    _id: string;
    name: string;
    price: number;
  };
  quantity: number;
};

type Order = {
  _id: string;
  orderId: string;
  items: OrderItem[];
  total: number;
  status: 'Pending' | 'Processing' | 'Completed' | 'Cancelled';
  userId: {
    _id: string;
    username: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
};

// Helper component for stat cards
const StatCard = ({
  title,
  value,
  icon,
  change,
  loading = false,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
  change?: string;
  loading?: boolean;
}) => (
  <div className="bg-slate-800 p-6 rounded-lg">
    <div className="flex items-center justify-between">
      <p className="text-sm font-medium text-slate-400">{title}</p>
      {icon}
    </div>
    <div className="mt-2">
      {loading ? (
        <div className="h-9 bg-slate-700 animate-pulse rounded w-24"></div>
      ) : (
        <h3 className="text-3xl font-bold text-white">{value}</h3>
      )}
      {change && !loading && (
        <div className="flex items-center text-sm text-green-400 mt-1">
          <ArrowUpRight className="w-4 h-4 mr-1" />
          <span>{change}</span>
        </div>
      )}
    </div>
  </div>
);

// Status badge component
const StatusBadge = ({ status }: { status: string }) => {
  const statusConfig = {
    Pending: { color: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50', icon: Clock },
    Processing: { color: 'bg-blue-500/20 text-blue-300 border-blue-500/50', icon: AlertCircle },
    Completed: { color: 'bg-green-500/20 text-green-300 border-green-500/50', icon: CheckCircle },
    Cancelled: { color: 'bg-red-500/20 text-red-300 border-red-500/50', icon: XCircle },
  };

  const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.Pending;
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium border ${config.color}`}>
      <Icon size={12} />
      {status}
    </span>
  );
};

export default function DashboardPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch orders from API
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch('/api/orders');
        
        if (!response.ok) {
          throw new Error('Failed to fetch orders');
        }
        
        const data = await response.json();
        setOrders(data.data.orders || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        console.error('Error fetching orders:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
    
    // Optional: Poll for new orders every 30 seconds
    const interval = setInterval(fetchOrders, 30000);
    return () => clearInterval(interval);
  }, []);

  // Calculate today's statistics
  const todayStats = React.useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayOrders = orders.filter(order => {
      const orderDate = new Date(order.createdAt);
      orderDate.setHours(0, 0, 0, 0);
      return orderDate.getTime() === today.getTime();
    });

    const completedOrders = todayOrders.filter(o => o.status === 'Completed');
    const todayRevenue = completedOrders.reduce((sum, order) => sum + order.total, 0);
    
    // Calculate unique customers (by userId)
    const uniqueCustomers = new Set(todayOrders.map(o => o.userId._id)).size;

    // Calculate yesterday's stats for comparison
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    const yesterdayOrders = orders.filter(order => {
      const orderDate = new Date(order.createdAt);
      orderDate.setHours(0, 0, 0, 0);
      return orderDate.getTime() === yesterday.getTime();
    });

    const yesterdayCompletedOrders = yesterdayOrders.filter(o => o.status === 'Completed');
    const yesterdayRevenue = yesterdayCompletedOrders.reduce((sum, order) => sum + order.total, 0);
    const yesterdayCustomers = new Set(yesterdayOrders.map(o => o.userId._id)).size;

    // Calculate percentage changes
    const revenueChange = yesterdayRevenue > 0 
      ? ((todayRevenue - yesterdayRevenue) / yesterdayRevenue * 100).toFixed(1)
      : todayRevenue > 0 ? '+100' : '0';
    
    const ordersChange = yesterdayOrders.length > 0
      ? ((todayOrders.length - yesterdayOrders.length) / yesterdayOrders.length * 100).toFixed(1)
      : todayOrders.length > 0 ? '+100' : '0';
    
    const customersChange = yesterdayCustomers > 0
      ? ((uniqueCustomers - yesterdayCustomers) / yesterdayCustomers * 100).toFixed(1)
      : uniqueCustomers > 0 ? '+100' : '0';

    return {
      revenue: todayRevenue,
      ordersCount: todayOrders.length,
      customers: uniqueCustomers,
      revenueChange: `${parseFloat(revenueChange) >= 0 ? '+' : ''}${revenueChange}%`,
      ordersChange: `${parseFloat(ordersChange) >= 0 ? '+' : ''}${ordersChange}%`,
      customersChange: `${parseFloat(customersChange) >= 0 ? '+' : ''}${customersChange}%`,
    };
  }, [orders]);

  // Get recent orders (last 10)
  const recentOrders = React.useMemo(() => {
    return [...orders]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 10);
  }, [orders]);

  // Format time
  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / 60000);
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
      <p className="text-slate-400 mb-8">
        Welcome back! Here&apos;s an overview of your restaurant today.
      </p>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Today's Revenue"
          value={`रू ${todayStats.revenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
          icon={<DollarSign className="w-5 h-5 text-slate-500" />}
          change={`${todayStats.revenueChange} from yesterday`}
          loading={loading}
        />
        <StatCard
          title="Total Orders"
          value={todayStats.ordersCount.toString()}
          icon={<Receipt className="w-5 h-5 text-slate-500" />}
          change={`${todayStats.ordersChange} from yesterday`}
          loading={loading}
        />
        <StatCard
          title="Customers Served"
          value={todayStats.customers.toString()}
          icon={<Users className="w-5 h-5 text-slate-500" />}
          change={`${todayStats.customersChange} from yesterday`}
          loading={loading}
        />
      </div>

      {/* Recent Activity Section */}
      <div className="mt-10 bg-slate-800 p-6 rounded-lg">
        <h2 className="text-xl font-bold text-white mb-4">Recent Orders</h2>
        
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-8 h-8 text-cyan-500 animate-spin" />
          </div>
        ) : error ? (
          <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 text-center">
            <p className="text-red-400">{error}</p>
          </div>
        ) : recentOrders.length === 0 ? (
          <div className="text-center py-8 text-slate-400">
            <Receipt className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No orders yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-slate-400 border-b border-slate-700">
                  <th className="pb-3 font-medium">Order ID</th>
                  <th className="pb-3 font-medium">Customer</th>
                  <th className="pb-3 font-medium">Items</th>
                  <th className="pb-3 font-medium">Total</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {recentOrders.map((order) => (
                  <tr key={order._id} className="text-slate-300 hover:bg-slate-700/30 transition-colors">
                    <td className="py-3 font-mono text-sm">{order.orderId}</td>
                    <td className="py-3">
                      <div>
                        <p className="font-medium text-white">{order.userId.username}</p>
                        <p className="text-xs text-slate-500">{order.userId.email}</p>
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="max-w-xs">
                        <p className="text-sm truncate">
                          {order.items.slice(0, 2).map(item => item.menuItemId.name).join(', ')}
                          {order.items.length > 2 && ` +${order.items.length - 2} more`}
                        </p>
                        <p className="text-xs text-slate-500">
                          {order.items.reduce((sum, item) => sum + item.quantity, 0)} items
                        </p>
                      </div>
                    </td>
                    <td className="py-3 font-medium text-white">
                      रू {order.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td className="py-3">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="py-3 text-sm text-slate-400">
                      {formatTime(order.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}