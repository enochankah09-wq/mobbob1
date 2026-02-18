import React, { useEffect } from 'react';
import '../styles/dashboard.css';
import useAccountData from '../hooks/useAccountData';

const AccountDisplay = () => {
  const { accountData, loading, error, fetchAccountData, retry } = useAccountData();

  useEffect(() => {
    fetchAccountData();
  }, [fetchAccountData]);

  // Mask account number - show only last 4 digits
  const maskAccountNumber = (accountNumber) => {
    if (!accountNumber) return '';
    const lastFour = accountNumber.slice(-4);
    return `****-****-****-${lastFour}`;
  };

  // Format currency with thousand separators
  const formatCurrency = (amount, currency = 'GHS') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        {/* Header with title and refresh button */}
        <div className="welcome-header">
          <p className="welcome-title">welcome back Mr Philemon, </p>
       
        </div>

        {/* Loader */}
        {loading && (
          <div className="loader-container">
            <div className="loader"></div>
            <p>Loading account information...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="error-container">
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              <p>{error}</p>
            </div>
            <button className="retry-btn" onClick={retry}>
              Retry
            </button>
          </div>
        )}

        {/* Account Data */}
        {accountData && !loading && !error && (
          <div className="account-details">
            <div className="detail-section">
              <div className="detail-content">
                <label className="detail-label">Account Holder Name</label>
                <p className="detail-value">{accountData.accountHolderName}</p>
              </div>
              <button
                className="detail-refresh-btn"
                onClick={fetchAccountData}
                disabled={loading}
                aria-label="Refresh account holder name"
              >
                🔄
              </button>
            </div>

            <div className="detail-section">
              <div className="detail-content">
                <label className="detail-label">Account Number</label>
                <p className="detail-value account-number">
                  {maskAccountNumber(accountData.accountNumber)}
                </p>
              </div>
              <button
                className="detail-refresh-btn"
                onClick={fetchAccountData}
                disabled={loading}
                aria-label="Refresh account number"
              >
                🔄
              </button>
            </div>

            <div className="detail-section">
              <div className="detail-content">
                <label className="detail-label">Account Balance</label>
                <p className="detail-value balance">
                  {formatCurrency(accountData.balance, accountData.currency)}
                </p>
              </div>
              <button
                className="detail-refresh-btn"
                onClick={fetchAccountData}
                disabled={loading}
                aria-label="Refresh account balance"
              >
                🔄
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AccountDisplay;
