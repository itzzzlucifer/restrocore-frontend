"use client";

import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";
import {
  DollarSign,
  Receipt,
  TrendingUp,
  TrendingDown,
  CreditCard,
  Building,
  Users,
  Package,
  Target,
  AlertTriangle,
  Calculator,
  Banknote,
  Wallet,
  ArrowUp,
  ArrowDown,
  Info,
  Briefcase,
  ShoppingCart,
  Zap,
  Coins,
  Scale,
  Percent,
} from "lucide-react";

// --- COMPREHENSIVE MOCK DATA ---
const financialData = {
  today: {
    // Income Statement
    totalRevenue: 45750,
    costOfGoodsSold: 17750,
    grossProfit: 28000,
    operatingExpenses: {
      salariesWages: 8500,
      rent: 2800,
      utilities: 1200,
      marketing: 1800,
      insurance: 950,
      depreciation: 1200,
      other: 1300,
      total: 17750,
    },
    ebitda: 11450,
    interestExpense: 550,
    taxes: 650,
    netIncome: 10250,

    // Balance Sheet
    assets: {
      currentAssets: {
        cash: 85000,
        accountsReceivable: 25000,
        inventory: 42000,
        prepaidExpenses: 8000,
        total: 160000,
      },
      fixedAssets: {
        equipment: 120000,
        realEstate: 350000,
        intangibleAssets: 45000,
        total: 515000,
      },
      totalAssets: 675000,
    },
    liabilities: {
      currentLiabilities: {
        accountsPayable: 15000,
        shortTermDebt: 25000,
        accruedExpenses: 12000,
        total: 52000,
      },
      longTermDebt: 180000,
      totalLiabilities: 232000,
    },
    equity: 443000,

    // Cash Flow
    cashFlow: {
      operatingCashFlow: 12500,
      investingCashFlow: -5500,
      financingCashFlow: -2800,
      netCashFlow: 4200,
      freeCashFlow: 7000,
    },

    // Key Metrics
    metrics: {
      grossMargin: 61.2,
      operatingMargin: 22.4,
      netMargin: 22.4,
      currentRatio: 3.08,
      quickRatio: 2.27,
      debtToEquity: 0.52,
      roe: 2.31,
      roa: 1.52,
      workingCapital: 108000,
    },

    // Trending data
    netIncomeTrend: [
      { name: "11am", income: 1000, revenue: 5200 },
      { name: "12pm", income: 1800, revenue: 6800 },
      { name: "1pm", income: 2500, revenue: 7200 },
      { name: "2pm", income: 1900, revenue: 5900 },
      { name: "3pm", income: 1100, revenue: 4800 },
      { name: "4pm", income: 1000, revenue: 4200 },
      { name: "5pm", income: 1500, revenue: 5800 },
      { name: "6pm", income: 2200, revenue: 6500 },
      { name: "7pm", income: 3500, revenue: 8500 },
    ],

    // Expense Breakdown
    expenseBreakdown: [
      { name: "Salaries", value: 8500, color: "#22d3ee" },
      { name: "Rent", value: 2800, color: "#8b5cf6" },
      { name: "Marketing", value: 1800, color: "#f59e0b" },
      { name: "Depreciation", value: 1200, color: "#ef4444" },
      { name: "Utilities", value: 1200, color: "#10b981" },
      { name: "Insurance", value: 950, color: "#f97316" },
      { name: "Other", value: 1300, color: "#6366f1" },
    ],

    // Revenue by Category
    revenueByCategory: [
      { name: "Product Sales", value: 28500, percentage: 62.3 },
      { name: "Services", value: 12800, percentage: 28.0 },
      { name: "Subscriptions", value: 4450, percentage: 9.7 },
    ],
    // Analysis
    analysis: `Today's performance is strong with a net income of रू ${10250}, driven by robust product sales. Operating expenses are well-managed, with salaries being the largest component. The gross margin of 61.2% indicates healthy pricing and cost of goods management.`,
  },

  week: {
    // Income Statement
    totalRevenue: 315600,
    costOfGoodsSold: 125600,
    grossProfit: 190000,
    operatingExpenses: {
      salariesWages: 59500,
      rent: 19600,
      utilities: 8400,
      marketing: 12600,
      insurance: 6650,
      depreciation: 8400,
      other: 9100,
      total: 124250,
    },
    ebitda: 74150,
    interestExpense: 3850,
    taxes: 4550,
    netIncome: 65750,

    // Balance Sheet (end of week)
    assets: {
      currentAssets: {
        cash: 89200,
        accountsReceivable: 28000,
        inventory: 45000,
        prepaidExpenses: 7800,
        total: 170000,
      },
      fixedAssets: {
        equipment: 118800,
        realEstate: 350000,
        intangibleAssets: 44200,
        total: 513000,
      },
      totalAssets: 683000,
    },
    liabilities: {
      currentLiabilities: {
        accountsPayable: 18000,
        shortTermDebt: 25000,
        accruedExpenses: 14000,
        total: 57000,
      },
      longTermDebt: 175000,
      totalLiabilities: 232000,
    },
    equity: 451000,

    // Cash Flow
    cashFlow: {
      operatingCashFlow: 72500,
      investingCashFlow: -15500,
      financingCashFlow: -12800,
      netCashFlow: 44200,
      freeCashFlow: 57000,
    },

    // Key Metrics
    metrics: {
      grossMargin: 60.2,
      operatingMargin: 20.8,
      netMargin: 20.8,
      currentRatio: 2.98,
      quickRatio: 2.19,
      debtToEquity: 0.51,
      roe: 14.6,
      roa: 9.6,
      workingCapital: 113000,
    },

    netIncomeTrend: [
      { name: "Sun", income: 8000, revenue: 38000 },
      { name: "Mon", income: 9500, revenue: 42000 },
      { name: "Tue", income: 10200, revenue: 48000 },
      { name: "Wed", income: 9800, revenue: 46000 },
      { name: "Thu", income: 10500, revenue: 50000 },
      { name: "Fri", income: 9200, revenue: 48500 },
      { name: "Sat", income: 8550, revenue: 43100 },
    ],

    expenseBreakdown: [
      { name: "Salaries", value: 59500, color: "#22d3ee" },
      { name: "Rent", value: 19600, color: "#8b5cf6" },
      { name: "Marketing", value: 12600, color: "#f59e0b" },
      { name: "Other", value: 9100, color: "#6366f1" },
      { name: "Utilities", value: 8400, color: "#10b981" },
      { name: "Depreciation", value: 8400, color: "#ef4444" },
      { name: "Insurance", value: 6650, color: "#f97316" },
    ],

    revenueByCategory: [
      { name: "Product Sales", value: 196500, percentage: 62.2 },
      { name: "Services", value: 88900, percentage: 28.2 },
      { name: "Subscriptions", value: 30200, percentage: 9.6 },
    ],
    // Analysis
    analysis: `This week shows a healthy net income trend, with a strong finish. Gross margin has remained consistent. The business maintains solid liquidity, with a current ratio just under 3, and a balanced debt-to-equity ratio.`,
  },

  month: {
    // Income Statement
    totalRevenue: 1350000,
    costOfGoodsSold: 540000,
    grossProfit: 810000,
    operatingExpenses: {
      salariesWages: 255000,
      rent: 84000,
      utilities: 36000,
      marketing: 54000,
      insurance: 28500,
      depreciation: 36000,
      other: 39000,
      total: 532500,
    },
    ebitda: 313500,
    interestExpense: 16500,
    taxes: 19500,
    netIncome: 277500,

    // Balance Sheet (end of month)
    assets: {
      currentAssets: {
        cash: 125000,
        accountsReceivable: 85000,
        inventory: 95000,
        prepaidExpenses: 15000,
        total: 320000,
      },
      fixedAssets: {
        equipment: 180000,
        realEstate: 450000,
        intangibleAssets: 75000,
        total: 705000,
      },
      totalAssets: 1025000,
    },
    liabilities: {
      currentLiabilities: {
        accountsPayable: 45000,
        shortTermDebt: 50000,
        accruedExpenses: 25000,
        total: 120000,
      },
      longTermDebt: 320000,
      totalLiabilities: 440000,
    },
    equity: 585000,

    // Cash Flow
    cashFlow: {
      operatingCashFlow: 285000,
      investingCashFlow: -85000,
      financingCashFlow: -45000,
      netCashFlow: 155000,
      freeCashFlow: 200000,
    },

    // Key Metrics
    metrics: {
      grossMargin: 60.0,
      operatingMargin: 20.6,
      netMargin: 20.6,
      currentRatio: 2.67,
      quickRatio: 1.88,
      debtToEquity: 0.75,
      roe: 47.4,
      roa: 27.1,
      workingCapital: 200000,
    },

    netIncomeTrend: [
      { name: "Week 1", income: 65000, revenue: 315000 },
      { name: "Week 2", income: 72000, revenue: 348000 },
      { name: "Week 3", income: 68500, revenue: 332000 },
      { name: "Week 4", income: 72000, revenue: 355000 },
    ],

    expenseBreakdown: [
      { name: "Salaries", value: 255000, color: "#22d3ee" },
      { name: "Rent", value: 84000, color: "#8b5cf6" },
      { name: "Marketing", value: 54000, color: "#f59e0b" },
      { name: "Other", value: 39000, color: "#6366f1" },
      { name: "Utilities", value: 36000, color: "#10b981" },
      { name: "Depreciation", value: 36000, color: "#ef4444" },
      { name: "Insurance", value: 28500, color: "#f97316" },
    ],

    revenueByCategory: [
      { name: "Product Sales", value: 837000, percentage: 62.0 },
      { name: "Services", value: 378000, percentage: 28.0 },
      { name: "Subscriptions", value: 135000, percentage: 10.0 },
    ],
    // Analysis
    analysis: `The business has demonstrated consistent financial health over the month. Key performance indicators like ROE and ROA are strong, indicating efficient use of assets and equity to generate profit. Cash flow from operations is a significant positive, suggesting the core business is highly profitable and sustainable.`,
  },
};

// --- COMPONENTS ---

type StatCardProps = {
  title: string;
  value: number;
  change?: number;
  icon: React.ComponentType<{ className?: string; size?: number }>;
  formatAsCurrency?: boolean;
  formatAsPercentage?: boolean;
  subtitle?: string;
};

const StatCard = ({
  title,
  value,
  change,
  icon: Icon,
  formatAsCurrency = true,
  formatAsPercentage = false,
  subtitle,
}: StatCardProps) => {
  const isPositive = change !== undefined ? change >= 0 : false;
  const changeValue = change !== undefined ? Math.abs(change) : 0;

  const formatValue = () => {
    if (formatAsPercentage) return `${value.toFixed(2)}%`;
    if (formatAsCurrency) return `रू ${value.toLocaleString()}`;
    return value.toLocaleString();
  };

  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
      <div className="flex items-center justify-between mb-2">
        <div>
          <p className="text-sm font-medium text-slate-400">{title}</p>
          {subtitle && (
            <p className="text-xs text-slate-500 mt-1">{subtitle}</p>
          )}
        </div>
        <Icon className="w-5 h-5 text-slate-500" />
      </div>
      <p className="text-3xl font-bold text-white mb-1">{formatValue()}</p>
      {change !== undefined && (
        <div
          className={`flex items-center text-sm ${
            isPositive ? "text-green-400" : "text-red-400"
          }`}
        >
          {isPositive ? (
            <ArrowUp size={14} className="mr-1" />
          ) : (
            <ArrowDown size={14} className="mr-1" />
          )}
          <span>{changeValue.toFixed(2)}% vs previous period</span>
        </div>
      )}
    </div>
  );
};

const SectionHeader = ({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) => (
  <div className="mb-6">
    <h2 className="text-2xl font-bold text-white">{title}</h2>
    {subtitle && <p className="text-slate-400 mt-1">{subtitle}</p>}
  </div>
);

const InfoCard = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
    <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
    {children}
  </div>
);

export default function FinancialsPage() {
  const [timePeriod, setTimePeriod] =
    useState<keyof typeof financialData>("today");
  const [activeTab, setActiveTab] = useState<
    "overview" | "statements" | "ratios" | "analysis"
  >("overview");
  const currentData = financialData[timePeriod];

  const renderCustomTooltip = (
    active: any,
    payload: any,
    label: any,
    currency = true
  ) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-700 p-3 rounded-lg shadow-lg border border-slate-600">
          <p className="text-slate-300">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p
              key={index}
              style={{ color: entry.color }}
              className="font-semibold"
            >
              {entry.name}:{" "}
              {currency ? `रू ${entry.value.toLocaleString()}` : entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">
            Financial Dashboard
          </h1>
          <p className="text-slate-400 mt-1">
            Comprehensive business financial overview
          </p>
        </div>

        {/* Time Period Selector */}
        <div className="flex items-center bg-slate-800 rounded-lg p-1 space-x-1">
          {(["today", "week", "month"] as const).map((period) => (
            <button
              key={period}
              onClick={() => setTimePeriod(period)}
              className={`px-4 py-2 rounded-md transition capitalize ${
                timePeriod === period
                  ? "bg-cyan-500 text-white font-semibold"
                  : "text-slate-300 hover:bg-slate-700"
              }`}
            >
              {period === "today" ? "Today" : `This ${period}`}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-slate-800 rounded-lg p-1">
        {[
          { key: "overview", label: "Overview" },
          { key: "statements", label: "Financial Statements" },
          { key: "ratios", label: "Key Ratios" },
          { key: "analysis", label: "Analysis" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`px-4 py-2 rounded-md transition flex-1 ${
              activeTab === tab.key
                ? "bg-cyan-500 text-white font-semibold"
                : "text-slate-300 hover:bg-slate-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <div className="space-y-8">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Total Revenue"
              value={currentData.totalRevenue}
              icon={DollarSign}
            />
            <StatCard
              title="Gross Profit"
              value={currentData.grossProfit}
              icon={TrendingUp}
            />
            <StatCard
              title="Net Income"
              value={currentData.netIncome}
              icon={Receipt}
            />
            <StatCard
              title="EBITDA"
              value={currentData.ebitda}
              icon={Calculator}
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue & Income Trend */}
            <InfoCard title="Revenue & Net Income Trend">
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={currentData.netIncomeTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" tick={{ fill: "#9ca3af" }} fontSize={12} />
                    <YAxis
                      tick={{ fill: "#9ca3af" }}
                      fontSize={12}
                      tickFormatter={(value) => `रू${Number(value) / 1000}k`}
                    />
                    <Tooltip
                      content={(props) =>
                        renderCustomTooltip(
                          props.active,
                          props.payload,
                          props.label
                        )
                      }
                    />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#8b5cf6"
                      strokeWidth={2}
                      dot={{ r: 4 }}
                      name="Revenue"
                    />
                    <Line
                      type="monotone"
                      dataKey="income"
                      stroke="#22d3ee"
                      strokeWidth={2}
                      dot={{ r: 4 }}
                      name="Net Income"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </InfoCard>

            {/* Expense Breakdown */}
            <InfoCard title="Operating Expenses Breakdown">
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={currentData.expenseBreakdown}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      dataKey="value"
                      label={({ name, value }) =>
                        `${name}: ${(
                          (value / currentData.operatingExpenses.total) *
                          100
                        ).toFixed(1)}%`
                      }
                      labelLine={false}
                    >
                      {currentData.expenseBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => [
                        `रू ${Number(value).toLocaleString()}`,
                        "Amount",
                      ]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </InfoCard>
          </div>

          {/* Revenue by Category */}
          <InfoCard title="Revenue by Category">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {currentData.revenueByCategory.map((category) => (
                <div key={category.name} className="text-center">
                  <p className="text-2xl font-bold text-white">
                    रू {category.value.toLocaleString()}
                  </p>
                  <p className="text-slate-400">{category.name}</p>
                  <p className="text-cyan-400 font-semibold">
                    {category.percentage}%
                  </p>
                </div>
              ))}
            </div>
          </InfoCard>
        </div>
      )}

      {/* Financial Statements Tab */}
      {activeTab === "statements" && (
        <div className="space-y-8">
          {/* Income Statement */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <InfoCard title="Income Statement">
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-slate-300">Revenue</span>
                  <span className="text-white font-semibold">
                    रू {currentData.totalRevenue.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Cost of Goods Sold</span>
                  <span className="text-red-400">
                    -रू {currentData.costOfGoodsSold.toLocaleString()}
                  </span>
                </div>
                <hr className="border-slate-600" />
                <div className="flex justify-between font-semibold">
                  <span className="text-slate-200">Gross Profit</span>
                  <span className="text-green-400">
                    रू {currentData.grossProfit.toLocaleString()}
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <p className="text-slate-400 font-medium">
                    Operating Expenses:
                  </p>
                  {Object.entries(currentData.operatingExpenses)
                    .filter(([key]) => key !== "total")
                    .map(([key, value]) => (
                      <div key={key} className="flex justify-between ml-4">
                        <span className="text-slate-300 capitalize">
                          {key.replace(/([A-Z])/g, " $1").trim()}
                        </span>
                        <span className="text-slate-300">
                          रू {value.toLocaleString()}
                        </span>
                      </div>
                    ))}
                </div>

                <hr className="border-slate-600" />
                <div className="flex justify-between">
                  <span className="text-slate-300">
                    Total Operating Expenses
                  </span>
                  <span className="text-red-400">
                    -रू {currentData.operatingExpenses.total.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span className="text-slate-200">EBITDA</span>
                  <span className="text-blue-400">
                    रू {currentData.ebitda.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Interest Expense</span>
                  <span className="text-red-400">
                    -रू {currentData.interestExpense.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Taxes</span>
                  <span className="text-red-400">
                    -रू {currentData.taxes.toLocaleString()}
                  </span>
                </div>
                <hr className="border-slate-600" />
                <div className="flex justify-between font-bold text-lg">
                  <span className="text-white">Net Income</span>
                  <span className="text-green-400">
                    रू {currentData.netIncome.toLocaleString()}
                  </span>
                </div>
              </div>
            </InfoCard>

            {/* Balance Sheet */}
            <InfoCard title="Balance Sheet">
              <div className="space-y-4">
                <div>
                  <p className="text-cyan-400 font-semibold mb-2">Assets</p>
                  <div className="space-y-2">
                    <p className="text-slate-400 ml-2">Current Assets:</p>
                    {Object.entries(currentData.assets.currentAssets)
                      .filter(([key]) => key !== "total")
                      .map(([key, value]) => (
                        <div key={key} className="flex justify-between ml-4">
                          <span className="text-slate-300 capitalize">
                            {key.replace(/([A-Z])/g, " $1").trim()}
                          </span>
                          <span className="text-slate-300">
                            रू {value.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    <div className="flex justify-between ml-2 font-semibold">
                      <span className="text-slate-200">
                        Total Current Assets
                      </span>
                      <span className="text-green-400">
                        रू {currentData.assets.currentAssets.total.toLocaleString()}
                      </span>
                    </div>

                    <p className="text-slate-400 ml-2 mt-3">Fixed Assets:</p>
                    {Object.entries(currentData.assets.fixedAssets)
                      .filter(([key]) => key !== "total")
                      .map(([key, value]) => (
                        <div key={key} className="flex justify-between ml-4">
                          <span className="text-slate-300 capitalize">
                            {key.replace(/([A-Z])/g, " $1").trim()}
                          </span>
                          <span className="text-slate-300">
                            रू {value.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    <div className="flex justify-between ml-2 font-semibold">
                      <span className="text-slate-200">
                        Total Fixed Assets
                      </span>
                      <span className="text-green-400">
                        रू {currentData.assets.fixedAssets.total.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <hr className="border-slate-600 my-3" />
                  <div className="flex justify-between font-bold">
                    <span className="text-white">Total Assets</span>
                    <span className="text-cyan-400">
                      रू {currentData.assets.totalAssets.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-orange-400 font-semibold mb-2">
                    Liabilities & Equity
                  </p>
                  <div className="space-y-2">
                    <p className="text-slate-400 ml-2">Current Liabilities:</p>
                    {Object.entries(currentData.liabilities.currentLiabilities)
                      .filter(([key]) => key !== "total")
                      .map(([key, value]) => (
                        <div key={key} className="flex justify-between ml-4">
                          <span className="text-slate-300 capitalize">
                            {key.replace(/([A-Z])/g, " $1").trim()}
                          </span>
                          <span className="text-slate-300">
                            रू {value.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    <div className="flex justify-between ml-2 font-semibold">
                      <span className="text-slate-200">
                        Total Current Liabilities
                      </span>
                      <span className="text-red-400">
                        रू {currentData.liabilities.currentLiabilities.total.toLocaleString()}
                      </span>
                    </div>

                    <div className="flex justify-between ml-2">
                      <span className="text-slate-300">Long-term Debt</span>
                      <span className="text-slate-300">
                        रू {currentData.liabilities.longTermDebt.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span className="text-slate-200">Total Liabilities</span>
                      <span className="text-red-400">
                        रू {currentData.liabilities.totalLiabilities.toLocaleString()}
                      </span>
                    </div>

                    <div className="flex justify-between font-semibold mt-3">
                      <span className="text-slate-200">Owner's Equity</span>
                      <span className="text-green-400">
                        रू {currentData.equity.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </InfoCard>
          </div>

          {/* Cash Flow Statement */}
          <InfoCard title="Cash Flow Statement">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <h4 className="text-lg font-semibold text-blue-400 mb-3">
                  Operating Activities
                </h4>
                <p className="text-3xl font-bold text-green-400">
                  रू {currentData.cashFlow.operatingCashFlow.toLocaleString()}
                </p>
                <p className="text-slate-400 mt-1">Cash from operations</p>
              </div>
              <div className="text-center">
                <h4 className="text-lg font-semibold text-red-400 mb-3">
                  Investing Activities
                </h4>
                <p className="text-3xl font-bold text-red-400">
                  -रू {Math.abs(currentData.cashFlow.investingCashFlow).toLocaleString()}
                </p>
                <p className="text-slate-400 mt-1">
                  Cash used in investments
                </p>
              </div>
              <div className="text-center">
                <h4 className="text-lg font-semibold text-orange-400 mb-3">
                  Financing Activities
                </h4>
                <p className="text-3xl font-bold text-orange-400">
                  -रू {Math.abs(currentData.cashFlow.financingCashFlow).toLocaleString()}
                </p>
                <p className="text-slate-400 mt-1">
                  Cash from/used in financing
                </p>
              </div>
            </div>
            <div className="mt-8">
              <div className="flex justify-between items-center text-lg font-bold">
                <span className="text-white">Net Cash Flow</span>
                <span className={`${currentData.cashFlow.netCashFlow >= 0 ? "text-green-400" : "text-red-400"}`}>
                  {currentData.cashFlow.netCashFlow >= 0 ? '' : '-'}रू {Math.abs(currentData.cashFlow.netCashFlow).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center text-lg font-semibold mt-2">
                <span className="text-slate-200">Free Cash Flow</span>
                <span className="text-cyan-400">
                  रू {currentData.cashFlow.freeCashFlow.toLocaleString()}
                </span>
              </div>
            </div>
          </InfoCard>
        </div>
      )}

      {/* Key Ratios Tab */}
      {activeTab === "ratios" && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Gross Margin"
              value={currentData.metrics.grossMargin}
              icon={Percent}
              formatAsCurrency={false}
              formatAsPercentage={true}
              subtitle="The percentage of revenue that exceeds the cost of goods sold."
            />
            <StatCard
              title="Operating Margin"
              value={currentData.metrics.operatingMargin}
              icon={Percent}
              formatAsCurrency={false}
              formatAsPercentage={true}
              subtitle="Profitability before interest and taxes."
            />
            <StatCard
              title="Net Margin"
              value={currentData.metrics.netMargin}
              icon={Percent}
              formatAsCurrency={false}
              formatAsPercentage={true}
              subtitle="The percentage of revenue left after all expenses."
            />
            <StatCard
              title="Current Ratio"
              value={currentData.metrics.currentRatio}
              icon={Scale}
              formatAsCurrency={false}
              subtitle="Measures a company's ability to pay short-term obligations."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Quick Ratio"
              value={currentData.metrics.quickRatio}
              icon={Zap}
              formatAsCurrency={false}
              subtitle="Measures short-term liquidity, excluding inventory."
            />
            <StatCard
              title="Debt-to-Equity Ratio"
              value={currentData.metrics.debtToEquity}
              icon={Briefcase}
              formatAsCurrency={false}
              subtitle="Measures a company's financial leverage."
            />
            <StatCard
              title="Return on Equity (ROE)"
              value={currentData.metrics.roe}
              icon={Coins}
              formatAsCurrency={false}
              formatAsPercentage={true}
              subtitle="Measures profitability in relation to shareholder equity."
            />
            <StatCard
              title="Return on Assets (ROA)"
              value={currentData.metrics.roa}
              icon={Target}
              formatAsCurrency={false}
              formatAsPercentage={true}
              subtitle="Measures how well assets are used to generate profit."
            />
          </div>
        </div>
      )}

      {/* Analysis Tab */}
      {activeTab === "analysis" && (
        <div className="space-y-8">
          <InfoCard title="Financial Analysis Summary">
            <p className="text-slate-300 leading-relaxed">{currentData.analysis}</p>
          </InfoCard>
          
          <InfoCard title="Key Areas to Watch">
            <ul className="list-disc list-inside space-y-2 text-slate-300">
              <li>**Revenue Diversification:** Continue to grow the services and subscriptions segments to reduce reliance on product sales.</li>
              <li>**Cost of Goods:** Monitor COGS closely to maintain a healthy gross margin as sales volume increases.</li>
              <li>**Cash Flow from Investing:** The negative cash flow from investing is expected due to new equipment, but it should be monitored to ensure it leads to future growth.</li>
            </ul>
          </InfoCard>
        </div>
      )}
    </div>
  );
}
