import React, { useState } from 'react';

const ExpenseForm = ({ onAddExpense }) => {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: 'food',
    description: '',
    date: new Date().toISOString().split('T')[0]
  });

  const categories = [
    { value: 'food', label: '🍕 Food', color: '#ff6b6b' },
    { value: 'transport', label: '🚗 Transport', color: '#4ecdc4' },
    { value: 'entertainment', label: '🎬 Entertainment', color: '#45b7d1' },
    { value: 'utilities', label: '💡 Utilities', color: '#f9ca24' },
    { value: 'shopping', label: '🛍️ Shopping', color: '#f0932b' },
    { value: 'healthcare', label: '🏥 Healthcare', color: '#eb4d4b' },
    { value: 'other', label: '📝 Other', color: '#6c5ce7' }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title && formData.amount) {
      onAddExpense(formData);
      setFormData({
        title: '',
        amount: '',
        category: 'food',
        description: '',
        date: new Date().toISOString().split('T')[0]
      });
    }
  };

  const gstAmount = formData.amount ? (parseFloat(formData.amount) * 0.18).toFixed(2) : '0.00';
  const totalAmount = formData.amount ? (parseFloat(formData.amount) * 1.18).toFixed(2) : '0.00';

  return (
    <div className="card">
      <h2 style={{ color: '#333', marginBottom: '20px' }}>➕ Add New Expense</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter expense title"
            required
          />
        </div>

        <div className="form-group">
          <label>Amount (₹)</label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            className="form-control"
            placeholder="0.00"
            step="0.01"
            min="0"
            required
          />
          {formData.amount && (
            <div style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
              <div>GST (18%): ₹{gstAmount}</div>
              <div style={{ fontWeight: 'bold', color: '#333' }}>Total: ₹{totalAmount}</div>
            </div>
          )}
        </div>

        <div className="form-group">
          <label>Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="form-control"
          >
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="form-control"
            placeholder="Optional description"
            rows="3"
          />
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
          Add Expense
        </button>
      </form>
    </div>
  );
};

export default ExpenseForm;