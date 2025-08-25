import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSimulation } from '../context/SimulationContext';
import { Play, Clock, Users, MapPin, Package, TrendingUp } from 'lucide-react';

const Simulation = () => {
  const { runSimulation, isLoading, error, simulationResults } = useSimulation();
  const [showResults, setShowResults] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    const simulationData = {
      ...data,
      startTime: new Date(data.startTime).toISOString(),
      maxHoursPerDay: parseInt(data.maxHoursPerDay),
      numberOfDrivers: parseInt(data.numberOfDrivers),
      numberOfOrders: parseInt(data.numberOfOrders),
    };

    await runSimulation(simulationData);
    setShowResults(true);
  };

  const handleReset = () => {
    reset();
    setShowResults(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Delivery Simulation</h1>
        <p className="text-gray-600 mt-2">
          Configure and run delivery simulations to optimize your logistics operations
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Simulation Form */}
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Simulation Parameters</h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Drivers
                </label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    {...register('numberOfDrivers', { 
                      required: 'Number of drivers is required',
                      min: { value: 1, message: 'Must have at least 1 driver' },
                      max: { value: 100, message: 'Maximum 100 drivers allowed' }
                    })}
                    className="input-field pl-10"
                    placeholder="Enter number of drivers"
                    min="1"
                    max="100"
                  />
                </div>
                {errors.numberOfDrivers && (
                  <p className="text-red-600 text-sm mt-1">{errors.numberOfDrivers.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Orders
                </label>
                <div className="relative">
                  <Package className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    {...register('numberOfOrders', { 
                      required: 'Number of orders is required',
                      min: { value: 1, message: 'Must have at least 1 order' },
                      max: { value: 1000, message: 'Maximum 1000 orders allowed' }
                    })}
                    className="input-field pl-10"
                    placeholder="Enter number of orders"
                    min="1"
                    max="1000"
                  />
                </div>
                {errors.numberOfOrders && (
                  <p className="text-red-600 text-sm mt-1">{errors.numberOfOrders.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Time
                </label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="datetime-local"
                    {...register('startTime', { required: 'Start time is required' })}
                    className="input-field pl-10"
                  />
                </div>
                {errors.startTime && (
                  <p className="text-red-600 text-sm mt-1">{errors.startTime.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Hours per Day
                </label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    {...register('maxHoursPerDay', { 
                      required: 'Max hours per day is required',
                      min: { value: 1, message: 'Minimum 1 hour' },
                      max: { value: 24, message: 'Maximum 24 hours' }
                    })}
                    className="input-field pl-10"
                    placeholder="Enter max hours per day"
                    min="1"
                    max="24"
                  />
                </div>
                {errors.maxHoursPerDay && (
                  <p className="text-red-600 text-sm mt-1">{errors.maxHoursPerDay.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Route Complexity
                </label>
                <select
                  {...register('routeComplexity', { required: 'Route complexity is required' })}
                  className="input-field"
                >
                  <option value="">Select complexity level</option>
                  <option value="low">Low - Simple urban routes</option>
                  <option value="medium">Medium - Mixed urban/suburban</option>
                  <option value="high">High - Complex multi-zone routes</option>
                </select>
                {errors.routeComplexity && (
                  <p className="text-red-600 text-sm mt-1">{errors.routeComplexity.message}</p>
                )}
              </div>

              <div className="flex space-x-4 pt-4">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Play className="w-4 h-4" />
                  <span>{isLoading ? 'Running...' : 'Run Simulation'}</span>
                </button>
                
                <button
                  type="button"
                  onClick={handleReset}
                  className="btn-secondary"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>

          {/* Simulation Tips */}
          <div className="card bg-blue-50 border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">💡 Simulation Tips</h3>
            <ul className="text-sm text-blue-800 space-y-2">
              <li>• Start with smaller numbers to test the system</li>
              <li>• Consider peak hours for more realistic results</li>
              <li>• Route complexity affects delivery times significantly</li>
              <li>• Monitor fuel costs based on vehicle types</li>
            </ul>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {error && (
            <div className="card bg-red-50 border-red-200">
              <h3 className="text-lg font-semibold text-red-900 mb-2">Simulation Error</h3>
              <p className="text-red-800">{error}</p>
            </div>
          )}

          {showResults && simulationResults && (
            <div className="space-y-6">
              <div className="card bg-green-50 border-green-200">
                <h3 className="text-lg font-semibold text-green-900 mb-2">Simulation Complete!</h3>
                <p className="text-green-800">
                  Your simulation has been processed successfully. Review the results below.
                </p>
              </div>

              {/* Simulation Summary */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Simulation Summary</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-2xl font-bold text-primary-600">
                      {simulationResults.kpis.efficiencyScore}%
                    </p>
                    <p className="text-sm text-gray-600">Efficiency Score</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-2xl font-bold text-primary-600">
                      ${simulationResults.kpis.totalProfit.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-600">Projected Profit</p>
                  </div>
                </div>
              </div>

              {/* Detailed Results */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Detailed Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600">Total Deliveries</span>
                    <span className="font-medium">{simulationResults.kpis.totalDeliveries}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600">On-time Deliveries</span>
                    <span className="font-medium text-green-600">{simulationResults.kpis.onTimeDeliveries}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600">Late Deliveries</span>
                    <span className="font-medium text-red-600">{simulationResults.kpis.lateDeliveries}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600">Fuel Cost</span>
                    <span className="font-medium">${simulationResults.kpis.fuelCost.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600">Average Delivery Time</span>
                    <span className="font-medium">2.3 hours</span>
                  </div>
                </div>
              </div>

              {/* Recommendations */}
              <div className="card bg-yellow-50 border-yellow-200">
                <h3 className="text-lg font-semibold text-yellow-900 mb-3">📊 Recommendations</h3>
                <ul className="text-sm text-yellow-800 space-y-2">
                  <li>• Consider adding 2 more drivers to improve delivery times</li>
                  <li>• Route optimization could reduce fuel costs by 15%</li>
                  <li>• Peak hour scheduling may improve efficiency score</li>
                </ul>
              </div>
            </div>
          )}

          {/* Placeholder when no results */}
          {!showResults && !isLoading && (
            <div className="card bg-gray-50 border-gray-200">
              <div className="text-center py-12">
                <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Ready to Simulate</h3>
                <p className="text-gray-600">
                  Configure your simulation parameters and click "Run Simulation" to see results
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Simulation;
