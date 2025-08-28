import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { mockContacts } from '../constants';
import { ContactStage } from '../types';

const KPICard = ({ title, value, change, changeType }: { title: string; value: string; change: string, changeType: 'increase' | 'decrease' }) => (
  <div className="p-6 bg-white rounded-lg shadow-md dark:bg-gray-800 transition-shadow duration-300 hover:shadow-lg cursor-pointer">
    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</h3>
    <p className="mt-1 text-3xl font-semibold text-gray-900 dark:text-white">{value}</p>
    <p className={`mt-1 text-sm ${changeType === 'increase' ? 'text-green-600' : 'text-red-600'}`}>
      {change}
    </p>
  </div>
);

const DashboardPage: React.FC = () => {
  const dealsWonArray = mockContacts.filter(c => c.stage === ContactStage.Won);
  const dealsWon = dealsWonArray.length;
  const dealsLost = mockContacts.filter(c => c.stage === ContactStage.Lost).length;
  const totalDeals = mockContacts.length;

  const totalRevenueRaw = dealsWonArray.reduce((sum, c) => sum + c.value, 0);
  const totalRevenue = totalRevenueRaw.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  
  const averageDealValue = (dealsWon > 0 ? totalRevenueRaw / dealsWon : 0)
    .toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  
  const conversionRate = totalDeals > 0 
    ? `${((dealsWon / totalDeals) * 100).toFixed(1)}%` 
    : '0%';

  const pipelineData = [
    { name: 'Lead', value: mockContacts.filter(c => c.stage === ContactStage.Lead).length },
    { name: 'Contacted', value: mockContacts.filter(c => c.stage === ContactStage.Contacted).length },
    { name: 'Qualified', value: mockContacts.filter(c => c.stage === ContactStage.Qualified).length },
    { name: 'Proposal', value: mockContacts.filter(c => c.stage === ContactStage.Proposal).length },
  ];

  const dealStatusData = [
    { name: 'Won', value: dealsWon },
    { name: 'Lost', value: dealsLost },
  ];
  const COLORS = ['#10B981', '#EF4444'];

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
      
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <KPICard title="Total Revenue" value={totalRevenue} change="+12.5% this month" changeType="increase" />
        <KPICard title="New Contacts" value="12" change="+5 this week" changeType="increase" />
        <KPICard title="Deals Closed" value={`${dealsWon}`} change="-2 this month" changeType="decrease" />
        <KPICard title="Average Deal Value" value={averageDealValue} change="+3.2% this month" changeType="increase" />
        <KPICard title="Conversion Rate" value={conversionRate} change="-1.1% this month" changeType="decrease" />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="p-6 bg-white rounded-lg shadow-md lg:col-span-2 dark:bg-gray-800">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Sales Pipeline</h3>
          <div className="w-full h-80">
            <ResponsiveContainer>
              <BarChart data={pipelineData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#4f46e5" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="p-6 bg-white rounded-lg shadow-md dark:bg-gray-800">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Deal Status</h3>
          <div className="w-full h-80">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={dealStatusData} cx="50%" cy="50%" labelLine={false} outerRadius={100} fill="#8884d8" dataKey="value" nameKey="name" label>
                  {dealStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
