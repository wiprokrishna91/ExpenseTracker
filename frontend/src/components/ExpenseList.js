import React from 'react';

const ExpenseList = ({ expenses, onDeleteExpense }) => {
  const categoryColors = {
    food: '#ff6b6b',
    transport: '#4ecdc4',
    entertainment: '#45b7d1',
    utilities: '#f9ca24',
    shopping: '#f0932b',
    healthcare: '#eb4d4b',
    other: '#6c5ce7'
  };

  const categoryEmojis = {
    food: '🍕',
    transport: '🚗',
    entertainment: '🎬',
    utilities: '💡',
    shopping: '🛍️',
    healthcare: '🏥',
    other: '📝'
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (expenses.length === 0) {
    return (
      <div className="card">
        <h2 style={{ color: '#333', marginBottom: '20px' }}>📋 Recent Expenses</h2>
        <div style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
          <div style={{ fontSize: '48px', marginBottom: '20px' }}>💸</div>
          <p>No expenses yet. Add your first expense!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 style={{ color: '#333', marginBottom: '20px' }}>📋 Recent Expenses</h2>
      <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
        {expenses.map(expense => (
          <div
            key={expense.id}
            className="expense-item"
            style={{
              background: `linear-gradient(45deg, ${categoryColors[expense.category]}, ${categoryColors[expense.category]}dd)`
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                  <span style={{ fontSize: '20px', marginRight: '10px' }}>
                    {categoryEmojis[expense.category]}
                  </span>
                  <h3 style={{ margin: 0, fontSize: '18px' }}>{expense.title}</h3>
                </div>
                
                <div className="category-badge">
                  {expense.category}
                </div>
                
                <div style={{ marginTop: '10px', fontSize: '14px', opacity: 0.9 }}>
                  <div>Base Amount: ₹{parseFloat(expense.amount).toFixed(2)}</div>
                  <div>GST (18%): ₹{parseFloat(expense.gst_amount).toFixed(2)}</div>
                  <div style={{ fontWeight: 'bold', fontSize: '16px' }}>
                    Total: ₹{parseFloat(expense.total_amount).toFixed(2)}
                  </div>
                </div>
                
                {expense.description && (
                  <p style={{ margin: '10px 0 0 0', fontSize: '14px', opacity: 0.9 }}>
                    {expense.description}
                  </p>
                )}
                
                <div style={{ marginTop: '10px', fontSize: '12px', opacity: 0.8 }}>
                  📅 {formatDate(expense.date)}
                </div>
              </div>
              
              <button
                onClick={() => onDeleteExpense(expense.id)}
                style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  border: 'none',
                  color: 'white',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  marginLeft: '15px'
                }}
                onMouseOver={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.3)'}
                onMouseOut={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpenseList;