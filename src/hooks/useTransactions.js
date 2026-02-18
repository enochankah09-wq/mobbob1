import { useState, useCallback } from 'react';

const useTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    setError(null);
    

       const timeoutDuration = 5000; 
    
    try {
       const response = await Promise.race([
        fetch('api/transaction', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      }),
      
   
         new Promise((_, reject) => setTimeout(() => reject(new Error('Request timed out')), timeoutDuration))
    ]);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

      const apiData = await response.json();
      setTransactions(apiData);
      setError(null);
    } catch (err) {
      // If API fails, use mock data as fallback
      if (err.name !== 'AbortError') {
        console.warn('API fetch failed, using mock data:', err.message);
        
        const mockData = [
          {
            id: 1,
            type: 'debit',
            description: 'Grocery Store',
            amount: 45.50,
            currency: 'GHS',
            date: new Date(2026, 1, 8, 14, 25),
          },
          {
            id: 2,
            type: 'credit',
            description: 'Salary Deposit',
            amount: 2500.00,
            currency: 'GHS',
            date: new Date(2026, 1, 7, 9, 15),
          },
          {
            id: 3,
            type: 'debit',
            description: 'Electricity Bill',
            amount: 125.75,
            currency: 'GHS',
            date: new Date(2026, 1, 6, 11, 40),
          },
          {
            id: 4,
            type: 'credit',
            description: 'Refund',
            amount: 30.00,
            currency: 'GHS',
            date: new Date(2026, 1, 5, 16, 55),
          },
          {
            id: 5,
            type: 'debit',
            description: 'Internet Payment',
            amount: 65.25,
            currency: 'GHS',
            date: new Date(2026, 1, 4, 10, 12),
          },
        ];
        
        setTransactions(mockData);
        setError(null);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const retry = useCallback(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  return {
    transactions,
    loading,
    error,
    fetchTransactions,
    retry,
  };
};

export default useTransactions;
