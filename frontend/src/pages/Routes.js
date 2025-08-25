import React, { useState } from 'react';
import { Plus, Edit, Trash2, MapPin, Search, Filter, Users } from 'lucide-react';

const Routes = () => {
  const [routes, setRoutes] = useState([
    {
      id: 1,
      name: 'Downtown Express',
      description: 'Fast delivery route covering downtown business district',
      startLocation: 'Warehouse A',
      endLocation: 'Downtown Hub',
      complexity: 'low',
      estimatedTime: '2.5 hours',
      distance: '15.2 km',
      assignedDrivers: ['John Smith', 'Sarah Johnson'],
      status: 'active',
      maxOrders: 25,
      fuelEfficiency: 'high',
    },
    {
      id: 2,
      name: 'Suburban Circuit',
      description: 'Comprehensive route covering suburban residential areas',
      startLocation: 'Warehouse B',
      endLocation: 'Suburban Center',
      complexity: 'medium',
      estimatedTime: '4.0 hours',
      distance: '28.7 km',
      assignedDrivers: ['Mike Chen'],
      status: 'active',
      maxOrders: 35,
      fuelEfficiency: 'medium',
    },
    {
      id: 3,
      name: 'Industrial Zone',
      description: 'Heavy-duty route for industrial and commercial deliveries',
      startLocation: 'Main Warehouse',
      endLocation: 'Industrial Park',
      complexity: 'high',
      estimatedTime: '6.5 hours',
      distance: '42.1 km',
      assignedDrivers: [],
      status: 'inactive',
      maxOrders: 50,
      fuelEfficiency: 'low',
    },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingRoute, setEditingRoute] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [complexityFilter, setComplexityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredRoutes = routes.filter(route => {
    const matchesSearch = route.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         route.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesComplexity = complexityFilter === 'all' || route.complexity === complexityFilter;
    const matchesStatus = statusFilter === 'all' || route.status === statusFilter;
    return matchesSearch && matchesComplexity && matchesStatus;
  });

  const handleAddRoute = (routeData) => {
    const newRoute = {
      id: Date.now(),
      ...routeData,
      status: 'active',
      assignedDrivers: [],
    };
    setRoutes([...routes, newRoute]);
    setShowAddForm(false);
  };

  const handleEditRoute = (routeData) => {
    setRoutes(routes.map(route => 
      route.id === routeData.id ? { ...route, ...routeData } : route
    ));
    setEditingRoute(null);
  };

  const handleDeleteRoute = (id) => {
    if (window.confirm('Are you sure you want to delete this route?')) {
      setRoutes(routes.filter(route => route.id !== id));
    }
  };

  const toggleRouteStatus = (id) => {
    setRoutes(routes.map(route => 
      route.id === id ? { ...route, status: route.status === 'active' ? 'inactive' : 'active' } : route
    ));
  };

  const getComplexityColor = (complexity) => {
    switch (complexity) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getFuelEfficiencyColor = (efficiency) => {
    switch (efficiency) {
      case 'high': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Routes Management</h1>
          <p className="text-gray-600 mt-2">Manage delivery routes and optimize logistics operations</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Route</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search routes by name or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <select
                value={complexityFilter}
                onChange={(e) => setComplexityFilter(e.target.value)}
                className="input-field"
              >
                <option value="all">All Complexity</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      {/* Routes Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredRoutes.map((route) => (
          <div key={route.id} className="card hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{route.name}</h3>
                <p className="text-sm text-gray-600">{route.description}</p>
              </div>
              <span
                className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  route.status === 'active'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {route.status}
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{route.startLocation} → {route.endLocation}</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Distance:</span>
                  <span className="ml-2 font-medium">{route.distance}</span>
                </div>
                <div>
                  <span className="text-gray-500">Time:</span>
                  <span className="ml-2 font-medium">{route.estimatedTime}</span>
                </div>
                <div>
                  <span className="text-gray-500">Max Orders:</span>
                  <span className="ml-2 font-medium">{route.maxOrders}</span>
                </div>
                <div>
                  <span className="text-gray-500">Drivers:</span>
                  <span className="ml-2 font-medium">{route.assignedDrivers.length}</span>
                </div>
              </div>

              <div className="flex space-x-2">
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getComplexityColor(route.complexity)}`}>
                  {route.complexity} complexity
                </span>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getFuelEfficiencyColor(route.fuelEfficiency)}`}>
                  {route.fuelEfficiency} efficiency
                </span>
              </div>

              {route.assignedDrivers.length > 0 && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Users className="w-4 h-4" />
                  <span className="text-gray-500">Assigned:</span>
                  <span className="font-medium">{route.assignedDrivers.join(', ')}</span>
                </div>
              )}
            </div>

            <div className="flex space-x-2 pt-4 border-t border-gray-100">
              <button
                onClick={() => setEditingRoute(route)}
                className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
              >
                <Edit className="w-4 h-4 inline mr-1" />
                Edit
              </button>
              <button
                onClick={() => toggleRouteStatus(route.id)}
                className={`text-sm font-medium ${
                  route.status === 'active'
                    ? 'text-red-600 hover:text-red-900'
                    : 'text-green-600 hover:text-green-900'
                }`}
              >
                {route.status === 'active' ? 'Deactivate' : 'Activate'}
              </button>
              <button
                onClick={() => handleDeleteRoute(route.id)}
                className="text-red-600 hover:text-red-900 text-sm font-medium"
              >
                <Trash2 className="w-4 h-4 inline mr-1" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Route Modal */}
      {(showAddForm || editingRoute) && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {editingRoute ? 'Edit Route' : 'Add New Route'}
              </h3>
              
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                const routeData = {
                  name: formData.get('name'),
                  description: formData.get('description'),
                  startLocation: formData.get('startLocation'),
                  endLocation: formData.get('endLocation'),
                  complexity: formData.get('complexity'),
                  estimatedTime: formData.get('estimatedTime'),
                  distance: formData.get('distance'),
                  maxOrders: parseInt(formData.get('maxOrders')),
                  fuelEfficiency: formData.get('fuelEfficiency'),
                };
                
                if (editingRoute) {
                  handleEditRoute({ ...routeData, id: editingRoute.id });
                } else {
                  handleAddRoute(routeData);
                }
              }}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Route Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      defaultValue={editingRoute?.name || ''}
                      required
                      className="input-field"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <textarea
                      name="description"
                      defaultValue={editingRoute?.description || ''}
                      required
                      rows="3"
                      className="input-field"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Start Location
                      </label>
                      <input
                        type="text"
                        name="startLocation"
                        defaultValue={editingRoute?.startLocation || ''}
                        required
                        className="input-field"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        End Location
                      </label>
                      <input
                        type="text"
                        name="endLocation"
                        defaultValue={editingRoute?.endLocation || ''}
                        required
                        className="input-field"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Complexity
                      </label>
                      <select name="complexity" required className="input-field">
                        <option value="">Select complexity</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Fuel Efficiency
                      </label>
                      <select name="fuelEfficiency" required className="input-field">
                        <option value="">Select efficiency</option>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Distance (km)
                      </label>
                      <input
                        type="text"
                        name="distance"
                        defaultValue={editingRoute?.distance || ''}
                        required
                        className="input-field"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Max Orders
                      </label>
                      <input
                        type="number"
                        name="maxOrders"
                        defaultValue={editingRoute?.maxOrders || ''}
                        required
                        min="1"
                        className="input-field"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Estimated Time
                    </label>
                    <input
                      type="text"
                      name="estimatedTime"
                      defaultValue={editingRoute?.estimatedTime || ''}
                      placeholder="e.g., 2.5 hours"
                      required
                      className="input-field"
                    />
                  </div>
                </div>
                
                <div className="flex space-x-3 mt-6">
                  <button type="submit" className="btn-primary flex-1">
                    {editingRoute ? 'Update Route' : 'Add Route'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingRoute(null);
                    }}
                    className="btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Routes;
