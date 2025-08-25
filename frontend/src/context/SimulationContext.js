import React, { createContext, useContext, useReducer } from 'react';

const SimulationContext = createContext();

const initialState = {
  kpis: {
    totalProfit: 0,
    efficiencyScore: 0,
    onTimeDeliveries: 0,
    lateDeliveries: 0,
    fuelCost: 0,
    totalDeliveries: 0
  },
  simulationResults: null,
  isLoading: false,
  error: null
};

const simulationReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false };
    case 'SET_SIMULATION_RESULTS':
      return { 
        ...state, 
        simulationResults: action.payload,
        kpis: action.payload.kpis,
        isLoading: false,
        error: null
      };
    case 'UPDATE_KPIS':
      return { ...state, kpis: { ...state.kpis, ...action.payload } };
    case 'RESET_SIMULATION':
      return { ...initialState };
    default:
      return state;
  }
};

export const SimulationProvider = ({ children }) => {
  const [state, dispatch] = useReducer(simulationReducer, initialState);

  const runSimulation = async (simulationData) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      // TODO: Replace with actual API call to backend
      const response = await fetch('/api/simulate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(simulationData),
      });
      
      if (!response.ok) {
        throw new Error('Simulation failed');
      }
      
      const results = await response.json();
      dispatch({ type: 'SET_SIMULATION_RESULTS', payload: results });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  };

  const updateKPIs = (newKPIs) => {
    dispatch({ type: 'UPDATE_KPIS', payload: newKPIs });
  };

  const resetSimulation = () => {
    dispatch({ type: 'RESET_SIMULATION' });
  };

  const value = {
    ...state,
    runSimulation,
    updateKPIs,
    resetSimulation,
  };

  return (
    <SimulationContext.Provider value={value}>
      {children}
    </SimulationContext.Provider>
  );
};

export const useSimulation = () => {
  const context = useContext(SimulationContext);
  if (!context) {
    throw new Error('useSimulation must be used within a SimulationProvider');
  }
  return context;
};
