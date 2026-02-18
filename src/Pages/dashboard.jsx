import React from 'react';
import '../styles/dashboard.css';
import AccountDisplay from './accountDisplay';
import TransactionHistory from './transactionHistory';

const Dashboard = () => {
  return (
    <div className="dashboard-wrapper">
        <div className="dashboard-header">
          <h1 className="dashboard-title">ACCOUNT DASHBOARD</h1>
        
        </div>
      <AccountDisplay />
      <TransactionHistory />
    </div>
  );
};

export default Dashboard;
