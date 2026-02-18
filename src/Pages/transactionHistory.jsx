import React, { useState, useEffect } from 'react';
import '../styles/transactionHistory.css';
import useTransactions from '../hooks/useTransactions';
import TransactionModal from '../components/modals/TransactionModal';

const TransactionHistory = () => {
  const { transactions, loading, error, fetchTransactions, retry } = useTransactions();
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const formatDate = (date) => {
    const dateObj = new Date(date);
    return dateObj.toLocaleString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const formatCurrency = (amount, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const handleTransactionClick = (transaction) => {
    setSelectedTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTransaction(null);
  };

  return (
    <div className="transaction-container">
      <div className="transaction-header">
        <h2 className="transaction-title">Recent Transactions</h2>
        <button
          className="refresh-btn-tx"
          onClick={fetchTransactions}
          disabled={loading}
          aria-label="Refresh transactions"
        >
          🔄 Refresh
        </button>
      </div>

      {/* Loader */}
      {loading && (
        <div className="loader-container-tx">
          <div className="loader-tx"></div>
          <p>Loading transactions...</p>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="error-container-tx">
          <div className="error-message-tx">
            <span className="error-icon-tx">⚠️</span>
            <p>{error}</p>
          </div>
          <button className="retry-btn-tx" onClick={retry}>
            Retry
          </button>
        </div>
      )}

      {/* Transactions List */}
      {transactions && !loading && !error && transactions.length > 0 && (
        <div className="transactions-list">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="transaction-item"
              onClick={() => handleTransactionClick(transaction)}
            >
              <div className="transaction-info">
                <div className="transaction-description">
                  <p className="description-text">{transaction.description}</p>
                  <p className="transaction-date">{formatDate(transaction.date)}</p>
                </div>
              </div>

              <div className={`transaction-amount ${transaction.type}`}>
                <span>{transaction.type === 'debit' ? '-' : '+'}</span>
                <span className="amount-value">
                  {formatCurrency(transaction.amount, transaction.currency)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* No Transactions */}
      {transactions && !loading && !error && transactions.length === 0 && (
        <div className="empty-state">
          <p>No transaction history available</p>
        </div>
      )}

      {/* Transaction Modal */}
      <TransactionModal
        isOpen={isModalOpen}
        transaction={selectedTransaction}
        onClose={handleCloseModal}
        formatCurrency={formatCurrency}
      />
    </div>
  );
};

export default TransactionHistory;
