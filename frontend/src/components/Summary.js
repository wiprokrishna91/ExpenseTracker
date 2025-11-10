import React from 'react';

const Summary = ({ summary }) => {
  const categoryEmojis = {
    food: '🍕',
    transport: '🚗',
    entertainment: '🎬',
    utilities: '💡',
    shopping: '🛍️',
    healthcare: '🏥',
    other: '📝'
  };

  const categoryColors = {
    food: '#ff6b6b',
    transport: '#4ecdc4',
    entertainment: '#45b7d1',
    utilities: '#f9ca24',
    shopping: '#f0932b',
    healthcare: '#eb4d4b',
    other: '#6c5ce7'
  };

  const totalAmount = summary.total_summary.total_amount || 0;
  const totalGst = totalAmount * 0.18;
  const grandTotal = totalAmount * 1.18;

  return (
    <div className="card summary-card">
      <h2 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        📊 Expense Summary
      </h2>
      
      <div style={{ marginBottom: '25px', padding: '20px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '10px' }}>
        <div style={{ fontSize: '14px', marginBottom: '5px' }}>Total Base Amount</div>
        <div style={{ fontSize: '24px', fontWeight: 'bold' }}>₹{totalAmount.toFixed(2)}</div>
        
        <div style={{ fontSize: '14px', marginTop: '10px', marginBottom: '5px' }}>Total GST (18%)</div>
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>₹{totalGst.toFixed(2)}</div>
        
        <div style={{ fontSize: '16px', marginTop: '15px', marginBottom: '5px', borderTop: '1px solid rgba(255,255,255,0.3)', paddingTop: '10px' }}>
          Grand Total
        </div>
        <div style={{ fontSize: '28px', fontWeight: 'bold' }}>₹{grandTotal.toFixed(2)}</div>
      </div>

      {Object.keys(summary.category_summary).length > 0 && (
        <div>
          <h3 style={{ marginBottom: '15px' }}>📈 Category Breakdown</h3>
          <div style={{ display: 'grid', gap: '10px' }}>
            {Object.entries(summary.category_summary).map(([category, data]) => (
              <div
                key={category}
                style={{
                  background: `linear-gradient(45deg, ${categoryColors[category]}, ${categoryColors[category]}dd)`,
                  padding: '15px',
                  borderRadius: '8px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <span style={{ fontSize: '20px', marginRight: '10px' }}>
                    {categoryEmojis[category]}
                  </span>
                  <div>
                    <div style={{ fontWeight: 'bold', textTransform: 'capitalize' }}>
                      {category}
                    </div>
                    <div style={{ fontSize: '12px', opacity: 0.9 }}>
                      Base: ₹{data.amount.toFixed(2)} + GST: ₹{data.gst.toFixed(2)}
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 'bold', fontSize: '16px' }}>
                    ₹{data.total.toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Summary;