import React, { useState } from 'react';
import { Plus, Edit, Trash2, Package, Search, Filter, Clock, MapPin, User } from 'lucide-react';

const Orders = () => {
  const [orders, setOrders] = useState([
    {
      id: 1,
      orderNumber: 'ORD-001',
      customerName: 'Alice Johnson',
      customerEmail: 'alice.johnson@email.com',
      customerPhone: '+1 (555) 111-2222',
      deliveryAddress: '123 Main St, Downtown, City',
      orderDate: '2024-01-15',
      deliveryDate: '2024-01-16',
      status: 'pending',
      priority: 'high',
      items: [
        { name: 'Organic Vegetables', quantity: 2, weight: '5kg' },
        { name: 'Fresh Fruits', quantity: 1, weight: '3kg' }
      ],
      totalWeight: '8kg',
      assignedDriver: 'John Smith',
      route: 'Downtown Express',
      estimatedDeliveryTime: '2:00 PM',
      actualDeliveryTime: null,
      notes: 'Handle with care - fragile items',
    },
    {
      id: 2,
      orderNumber: 'ORD-002',
      customerName: 'Bob Smith',
      customerEmail: 'bob.smith@email.com',
      customerPhone: '+1 (555) 222-3333',
      deliveryAddress: '456 Oak Ave, Suburbs, City',
      orderDate: '2024-01-15',
      deliveryDate: '2024-01-17',
      status: 'in_transit',
      priority: 'medium',
      items: [
        { name: 'Bulk Grains', quantity: 3, weight: '15kg' },
        { name: 'Dairy Products', quantity: 2, weight: '4kg' }
      ],
      totalWeight: '19kg',
      assignedDriver: 'Sarah Johnson',
      route: 'Suburban Circuit',
      estimatedDeliveryTime: '3:30 PM',
      actualDeliveryTime: null,
      notes: 'Leave at front door if no answer',
    },
    {
      id: 3,
      orderNumber: 'ORD-003',
      customerName: 'Carol Davis',
      customerEmail: 'carol.davis@email.com',
      customerPhone: '+1 (555) 333-4444',
      deliveryAddress: '789 Industrial Blvd, Industrial Zone, City',
      orderDate: '2024-01-14',
      deliveryDate: '2024-01-15',
      status: 'delivered',
      priority: 'low',
      items: [
        { name: 'Heavy Machinery Parts', quantity: 1, weight: '50kg' }
      ],
      totalWeight: '50kg',
      assignedDriver: 'Mike Chen',
      route: 'Industrial Zone',
      estimatedDeliveryTime: '1:00 PM',
      actualDeliveryTime: '1:15 PM',
      notes: 'Requires forklift for unloading',
    },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerEmail.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || order.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleAddOrder = (orderData) => {
    const newOrder = {
      id: Date.now(),
      ...orderData,
      status: 'pending',
      actualDeliveryTime: null,
      items: orderData.items.split('\n').map(item => ({
        name: item.trim(),
        quantity: 1,
        weight: '1kg'
      })),
    };
    setOrders([...orders, newOrder]);
    setShowAddForm(false);
  };

  const handleEditOrder = (orderData) => {
    setOrders(orders.map(order => 
      order.id === orderData.id ? { ...order, ...orderData } : order
    ));
    setEditingOrder(null);
  };

  const handleDeleteOrder = (id) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      setOrders(orders.filter(order => order.id !== id));
    }
  };

  const updateOrderStatus = (id, newStatus) => {
    setOrders(orders.map(order => 
      order.id === id ? { ...order, status: newStatus } : order
    ));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'in_transit': return 'bg-blue-100 text-blue-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    return status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Orders Management</h1>
          <p className="text-gray-600 mt-2">Track and manage delivery orders and customer information</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Order</span>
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
                placeholder="Search orders by number, customer name, or email..."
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
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="input-field"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="in_transit">In Transit</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="input-field"
            >
              <option value="all">All Priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Order Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Delivery
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Priority
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{order.orderNumber}</div>
                      <div className="text-sm text-gray-500">{order.orderDate}</div>
                      <div className="text-sm text-gray-500">Weight: {order.totalWeight}</div>
                      <div className="text-sm text-gray-500">{order.items.length} items</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{order.customerName}</div>
                      <div className="text-sm text-gray-500">{order.customerEmail}</div>
                      <div className="text-sm text-gray-500">{order.customerPhone}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm text-gray-900">{order.deliveryAddress}</div>
                      <div className="text-sm text-gray-500">Date: {order.deliveryDate}</div>
                      <div className="text-sm text-gray-500">Time: {order.estimatedDeliveryTime}</div>
                      {order.assignedDriver && (
                        <div className="text-sm text-gray-500">Driver: {order.assignedDriver}</div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                      {getStatusText(order.status)}
                    </span>
                    {order.status === 'delivered' && order.actualDeliveryTime && (
                      <div className="text-xs text-gray-500 mt-1">
                        Delivered at {order.actualDeliveryTime}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(order.priority)}`}>
                      {order.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setEditingOrder(order)}
                        className="text-indigo-600 hover:text-indigo-900"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                        className="text-xs border border-gray-300 rounded px-2 py-1"
                      >
                        <option value="pending">Pending</option>
                        <option value="in_transit">In Transit</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                      <button
                        onClick={() => handleDeleteOrder(order.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Order Modal */}
      {(showAddForm || editingOrder) && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {editingOrder ? 'Edit Order' : 'Add New Order'}
              </h3>
              
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                const orderData = {
                  orderNumber: formData.get('orderNumber'),
                  customerName: formData.get('customerName'),
                  customerEmail: formData.get('customerEmail'),
                  customerPhone: formData.get('customerPhone'),
                  deliveryAddress: formData.get('deliveryAddress'),
                  orderDate: formData.get('orderDate'),
                  deliveryDate: formData.get('deliveryDate'),
                  priority: formData.get('priority'),
                  assignedDriver: formData.get('assignedDriver'),
                  route: formData.get('route'),
                  estimatedDeliveryTime: formData.get('estimatedDeliveryTime'),
                  notes: formData.get('notes'),
                  items: formData.get('items'),
                };
                
                if (editingOrder) {
                  handleEditOrder({ ...orderData, id: editingOrder.id });
                } else {
                  handleAddOrder(orderData);
                }
              }}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Order Number
                    </label>
                    <input
                      type="text"
                      name="orderNumber"
                      defaultValue={editingOrder?.orderNumber || ''}
                      required
                      className="input-field"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Customer Name
                      </label>
                      <input
                        type="text"
                        name="customerName"
                        defaultValue={editingOrder?.customerName || ''}
                        required
                        className="input-field"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Priority
                      </label>
                      <select name="priority" required className="input-field">
                        <option value="">Select priority</option>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Customer Email
                    </label>
                    <input
                      type="email"
                      name="customerEmail"
                      defaultValue={editingOrder?.customerEmail || ''}
                      required
                      className="input-field"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Customer Phone
                    </label>
                    <input
                      type="tel"
                      name="customerPhone"
                      defaultValue={editingOrder?.customerPhone || ''}
                      required
                      className="input-field"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Delivery Address
                    </label>
                    <textarea
                      name="deliveryAddress"
                      defaultValue={editingOrder?.deliveryAddress || ''}
                      required
                      rows="2"
                      className="input-field"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Order Date
                      </label>
                      <input
                        type="date"
                        name="orderDate"
                        defaultValue={editingOrder?.orderDate || ''}
                        required
                        className="input-field"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Delivery Date
                      </label>
                      <input
                        type="date"
                        name="deliveryDate"
                        defaultValue={editingOrder?.deliveryDate || ''}
                        required
                        className="input-field"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Assigned Driver
                      </label>
                      <input
                        type="text"
                        name="assignedDriver"
                        defaultValue={editingOrder?.assignedDriver || ''}
                        className="input-field"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Route
                      </label>
                      <input
                        type="text"
                        name="route"
                        defaultValue={editingOrder?.route || ''}
                        className="input-field"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Estimated Delivery Time
                    </label>
                    <input
                      type="time"
                      name="estimatedDeliveryTime"
                      defaultValue={editingOrder?.estimatedDeliveryTime || ''}
                      required
                      className="input-field"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Items (one per line)
                    </label>
                    <textarea
                      name="items"
                      defaultValue={editingOrder?.items?.map(item => item.name).join('\n') || ''}
                      required
                      rows="3"
                      className="input-field"
                      placeholder="Item 1&#10;Item 2&#10;Item 3"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Notes
                    </label>
                    <textarea
                      name="notes"
                      defaultValue={editingOrder?.notes || ''}
                      rows="2"
                      className="input-field"
                    />
                  </div>
                </div>
                
                <div className="flex space-x-3 mt-6">
                  <button type="submit" className="btn-primary flex-1">
                    {editingOrder ? 'Update Order' : 'Add Order'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingOrder(null);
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

export default Orders;
