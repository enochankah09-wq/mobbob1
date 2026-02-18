import React from 'react';
import '../../styles/transactionModal.css';

const TransactionModal = ({ isOpen, transaction, onClose, formatCurrency }) => {
  if (!isOpen || !transaction) return null;

  const formatDate = (date) => {
    const dateObj = new Date(date);
    return dateObj.toLocaleString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Transaction Details</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <div className="detail-row">
            <span className="detail-label">Transaction Type</span>
            <span className={`detail-value ${transaction.type}`}>
              {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
            </span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Description</span>
            <span className="detail-value">{transaction.description}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Amount</span>
            <span className={`detail-value amount ${transaction.type}`}>
              {transaction.type === 'debit' ? '-' : '+'}
              {formatCurrency(transaction.amount, transaction.currency)}
            </span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Date & Time</span>
            <span className="detail-value">{formatDate(transaction.date)}</span>
          </div>

          {/* <div className="detail-row">
            <span className="detail-label">Transaction ID</span>
            <span className="detail-value transaction-id">#{transaction.id}</span>
          </div> */}
        </div>

        <div className="modal-footer">
          {/* <button className="modal-btn-primary" onClick={onClose}>
            Close
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default TransactionModal;
