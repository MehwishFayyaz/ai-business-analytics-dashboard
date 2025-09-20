'use client';

import { useState, useEffect } from 'react';

// Type definitions
interface RevenueData {
  month: string;
  value: number;
  growth: number;
}

interface CustomerData {
  segment: string;
  count: number;
  percentage: number;
}

interface ProductData {
  name: string;
  sales: number;
  revenue: number;
}

interface MetricCardProps {
  title: string;
  value: string;
  change?: number;
  icon: string;
}

interface ChartProps {
  data: RevenueData[];
  height?: number;
}

interface PieChartProps {
  data: CustomerData[];
}

interface DataTableProps {
  data: ProductData[];
  title: string;
}

// Mock data for the dashboard
const mockData = {
  revenue: [
    { month: 'Jan', value: 45000, growth: 12 },
    { month: 'Feb', value: 52000, growth: 15 },
    { month: 'Mar', value: 48000, growth: -8 },
    { month: 'Apr', value: 61000, growth: 27 },
    { month: 'May', value: 55000, growth: -10 },
    { month: 'Jun', value: 67000, growth: 22 },
  ],
  customers: [
    { segment: 'Enterprise', count: 245, percentage: 35 },
    { segment: 'SMB', count: 432, percentage: 45 },
    { segment: 'Startup', count: 156, percentage: 20 },
  ],
  products: [
    { name: 'AI Analytics Pro', sales: 1250, revenue: 125000 },
    { name: 'Business Intelligence', sales: 980, revenue: 98000 },
    { name: 'Data Visualization', sales: 756, revenue: 45360 },
    { name: 'Predictive Models', sales: 543, revenue: 81450 },
  ],
  metrics: {
    totalRevenue: 1250000,
    totalCustomers: 833,
    avgOrderValue: 1501,
    conversionRate: 3.2,
    churnRate: 2.1,
    ltv: 45600,
  }
};

// Simple chart components
const BarChart = ({ data, height = 200 }: ChartProps) => {
  const maxValue = Math.max(...data.map((d: RevenueData) => d.value));
  
  return (
    <div className="flex items-end justify-between h-48 p-4 bg-gray-50 rounded">
      {data.map((item: RevenueData, index: number) => (
        <div key={index} className="flex flex-col items-center space-y-2">
          <div 
            className="bg-blue-500 w-8 rounded-t transition-all hover:bg-blue-600"
            style={{ 
              height: `${(item.value / maxValue) * (height - 40)}px`,
              minHeight: '10px'
            }}
          />
          <span className="text-xs text-gray-600">{item.month}</span>
          <span className="text-xs font-semibold">${(item.value/1000).toFixed(0)}k</span>
        </div>
      ))}
    </div>
  );
};

const PieChart = ({ data }: PieChartProps) => {
  const total = data.reduce((sum: number, item: CustomerData) => sum + item.count, 0);
  let cumulativePercentage = 0;
  
  return (
    <div className="flex items-center justify-center">
      <div className="relative w-32 h-32">
        <svg className="w-full h-full" viewBox="0 0 42 42">
          {data.map((item: CustomerData, index: number) => {
            const percentage = (item.count / total) * 100;
            const strokeDasharray = `${percentage} ${100 - percentage}`;
            const strokeDashoffset = -cumulativePercentage;
            const colors = ['#3B82F6', '#10B981', '#F59E0B'];
            
            cumulativePercentage += percentage;
            
            return (
              <circle
                key={index}
                cx="21"
                cy="21"
                r="15.915"
                fill="transparent"
                stroke={colors[index]}
                strokeWidth="3"
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                transform="rotate(-90 21 21)"
              />
            );
          })}
        </svg>
      </div>
      <div className="ml-4 space-y-1">
        {data.map((item: CustomerData, index: number) => (
          <div key={index} className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 rounded"
              style={{ backgroundColor: ['#3B82F6', '#10B981', '#F59E0B'][index] }}
            />
            <span className="text-sm">{item.segment}: {item.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const MetricCard = ({ title, value, change, icon }: MetricCardProps) => (
  <div className="bg-white p-6 rounded-lg shadow-sm border">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-600">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        {change && (
          <p className={`text-sm ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {change > 0 ? '↑' : '↓'} {Math.abs(change)}%
          </p>
        )}
      </div>
      <div className="text-3xl">{icon}</div>
    </div>
  </div>
);

const DataTable = ({ data, title }: DataTableProps) => (
  <div className="bg-white p-6 rounded-lg shadow-sm border">
    <h3 className="text-lg font-semibold mb-4">{title}</h3>
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-3 text-left">Product</th>
            <th className="p-3 text-left">Sales</th>
            <th className="p-3 text-left">Revenue</th>
            <th className="p-3 text-left">Performance</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item: ProductData, index: number) => (
            <tr key={index} className="border-t">
              <td className="p-3 font-medium">{item.name}</td>
              <td className="p-3">{item.sales}</td>
              <td className="p-3">${item.revenue.toLocaleString()}</td>
              <td className="p-3">
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${(item.sales / 1500) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-600">
                    {Math.round((item.sales / 1500) * 100)}%
                  </span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const AIInsights = () => {
  const [currentInsight, setCurrentInsight] = useState(0);
  const insights = [
    "Revenue increased 22% this month, driven by enterprise client acquisitions",
    "Customer churn rate decreased to 2.1%, the lowest in 6 months",
    "AI Analytics Pro showing strongest growth with 35% month-over-month increase",
    "Conversion rate improved by 0.3% after implementing new onboarding flow"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentInsight((prev) => (prev + 1) % insights.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [insights.length]);

  return (
    <div className="bg-gradient-to-r from-purple-500 to-blue-600 p-6 rounded-lg text-white">
      <div className="flex items-center space-x-3 mb-3">
        <div className="text-2xl">🤖</div>
        <h3 className="text-lg font-semibold">AI Insights</h3>
      </div>
      <p className="text-purple-100 mb-4">Real-time business intelligence powered by AI</p>
      <div className="bg-white/10 p-4 rounded transition-all duration-500">
        <p className="text-white">{insights[currentInsight]}</p>
      </div>
      <div className="flex space-x-1 mt-3">
        {insights.map((_, index) => (
          <div 
            key={index}
            className={`h-2 w-8 rounded ${index === currentInsight ? 'bg-white' : 'bg-white/30'} transition-all`}
          />
        ))}
      </div>
    </div>
  );
};

export default function Home() {
  const [activeTab, setActiveTab] = useState('overview');
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">📊</div>
              <h1 className="text-2xl font-bold text-gray-900">AI Business Analytics</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Export Report
              </button>
              <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
            </div>
          </div>
          
          {/* Navigation Tabs */}
          <nav className="mt-4">
            <div className="flex space-x-6">
              {['overview', 'revenue', 'customers', 'products'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2 px-1 capitalize ${
                    activeTab === tab
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-500 hover:text-gray-700'
                  } transition-colors`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* AI Insights */}
            <AIInsights />
            
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricCard 
                title="Total Revenue" 
                value={`$${(mockData.metrics.totalRevenue / 1000000).toFixed(1)}M`}
                change={15.2}
                icon="💰"
              />
              <MetricCard 
                title="Total Customers" 
                value={mockData.metrics.totalCustomers.toLocaleString()}
                change={8.7}
                icon="👥"
              />
              <MetricCard 
                title="Avg Order Value" 
                value={`$${mockData.metrics.avgOrderValue}`}
                change={-2.3}
                icon="📈"
              />
              <MetricCard 
                title="Conversion Rate" 
                value={`${mockData.metrics.conversionRate}%`}
                change={5.1}
                icon="🎯"
              />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold mb-4">Monthly Revenue</h3>
                <BarChart data={mockData.revenue} />
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold mb-4">Customer Segments</h3>
                <PieChart data={mockData.customers} />
              </div>
            </div>

            {/* Product Performance */}
            <DataTable data={mockData.products} title="Product Performance" />
          </div>
        )}

        {activeTab === 'revenue' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h2 className="text-xl font-semibold mb-6">Revenue Analytics</h2>
              <BarChart data={mockData.revenue} height={300} />
              
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                {mockData.revenue.map((item, index) => (
                  <div key={index} className="text-center p-4 bg-gray-50 rounded">
                    <div className="text-lg font-bold">{item.month}</div>
                    <div className="text-2xl font-bold text-blue-600">${(item.value/1000).toFixed(0)}k</div>
                    <div className={`text-sm ${item.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {item.growth > 0 ? '+' : ''}{item.growth}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'customers' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h2 className="text-xl font-semibold mb-6">Customer Analytics</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <PieChart data={mockData.customers} />
                <div className="space-y-4">
                  {mockData.customers.map((segment, index) => (
                    <div key={index} className="p-4 bg-gray-50 rounded">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{segment.segment}</span>
                        <span className="text-2xl font-bold">{segment.count}</span>
                      </div>
                      <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${segment.percentage}%` }}
                        />
                      </div>
                      <div className="text-sm text-gray-600 mt-1">{segment.percentage}% of total</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <MetricCard 
                title="Customer LTV" 
                value={`$${(mockData.metrics.ltv / 1000).toFixed(1)}k`}
                change={12.5}
                icon="💎"
              />
              <MetricCard 
                title="Churn Rate" 
                value={`${mockData.metrics.churnRate}%`}
                change={-15.3}
                icon="📉"
              />
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="space-y-6">
            <DataTable data={mockData.products} title="Product Performance Dashboard" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {mockData.products.map((product, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm border">
                  <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Sales:</span>
                      <span className="font-medium">{product.sales}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Revenue:</span>
                      <span className="font-medium">${product.revenue.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                      <div 
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: `${(product.sales / 1500) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              © 2025 AI Business Analytics Dashboard. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm text-gray-600">
              <a href="#" className="hover:text-gray-900">Privacy</a>
              <a href="#" className="hover:text-gray-900">Terms</a>
              <a href="#" className="hover:text-gray-900">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}