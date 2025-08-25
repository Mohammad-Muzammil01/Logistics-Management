import React from 'react';
import { useSimulation } from '../context/SimulationContext';
import KPICard from '../components/KPICard';
import DeliveryChart from '../components/DeliveryChart';
import FuelCostChart from '../components/FuelCostChart';
import { DollarSign, TrendingUp, Clock, Fuel, Package, Users } from 'lucide-react';

const Dashboard = () => {
  const { kpis } = useSimulation();

  // Mock fuel cost data - will come from backend
  const fuelCosts = {
    electric: 1250,
    hybrid: 2100,
    biofuel: 1800,
    traditional: 3200,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Monitor your logistics performance and key metrics
        </p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <KPICard
          title="Total Profit"
          value={`$${kpis.totalProfit.toLocaleString()}`}
          icon={DollarSign}
          change="+12.5%"
          changeType="positive"
          subtitle="This month"
        />
        
        <KPICard
          title="Efficiency Score"
          value={`${kpis.efficiencyScore}%`}
          icon={TrendingUp}
          change="+5.2%"
          changeType="positive"
          subtitle="vs last month"
        />
        
        <KPICard
          title="Total Deliveries"
          value={kpis.totalDeliveries}
          icon={Package}
          change="+8.1%"
          changeType="positive"
          subtitle="This week"
        />
        
        <KPICard
          title="On-time Deliveries"
          value={kpis.onTimeDeliveries}
          icon={Clock}
          subtitle={`of ${kpis.totalDeliveries} total`}
        />
        
        <KPICard
          title="Late Deliveries"
          value={kpis.lateDeliveries}
          icon={Clock}
          change="-15.3%"
          changeType="negative"
          subtitle="vs last week"
        />
        
        <KPICard
          title="Fuel Cost"
          value={`$${kpis.fuelCost.toLocaleString()}`}
          icon={Fuel}
          change="+2.1%"
          changeType="negative"
          subtitle="This month"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DeliveryChart
          onTimeDeliveries={kpis.onTimeDeliveries}
          lateDeliveries={kpis.lateDeliveries}
        />
        
        <FuelCostChart fuelCosts={fuelCosts} />
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-gradient-to-r from-primary-50 to-primary-100">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-primary-600 rounded-lg">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-primary-700">Active Drivers</p>
              <p className="text-2xl font-bold text-primary-900">24</p>
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-r from-blue-50 to-blue-100">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-600 rounded-lg">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-blue-700">Pending Orders</p>
              <p className="text-2xl font-bold text-blue-900">156</p>
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-r from-green-50 to-green-100">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-600 rounded-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-green-700">Success Rate</p>
              <p className="text-2xl font-bold text-green-900">94.2%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Order #1234 delivered on time</span>
            <span className="text-xs text-gray-400 ml-auto">2 min ago</span>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-sm text-gray-600">New driver assigned to Route A</span>
            <span className="text-xs text-gray-400 ml-auto">15 min ago</span>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Simulation completed with 87% efficiency</span>
            <span className="text-xs text-gray-400 ml-auto">1 hour ago</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
