import { useState, useCallback } from 'react';

const useAccountData = () => {
  const [accountData, setAccountData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAccountData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    // Create AbortController for request cancellation
     const timeoutDuration = 5000; 
    
    try {
      // Mock data - replace with real API call when ready
       const response = await Promise.race([
        fetch('api/account', {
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
      const mockData = {
        accountHolderName: 'Philemon Gumah',
        accountNumber: '0234567891',
        currency: 'GHS',
        balance: 12
      };

      setAccountData(mockData);
      setError(null);
    } catch (err) {
      // Only set error if it's not an abort error
      if (err.name !== 'AbortError') {
        console.error('Error fetching account data:', err);
        setError(err.message || 'Failed to fetch account data. Please try again.');
        setAccountData(null);
      }
    } finally {
      setLoading(false);
    }

  }, []);

  const retry = useCallback(() => {
    fetchAccountData();
  }, [fetchAccountData]);

  return {
    accountData,
    loading,
    error,
    fetchAccountData,
    retry,
  };
};

export default useAccountData;
