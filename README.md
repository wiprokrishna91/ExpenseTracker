# 💰 Colorful Expense Tracker

A beautiful and colorful expense tracking application built with Django (backend) and React (frontend). Automatically calculates 18% GST on all expenses.

## Features

- ✨ Colorful and modern UI design
- 📊 Real-time expense tracking with GST calculation
- 🏷️ Category-based expense organization with emojis
- 📈 Summary dashboard with category breakdown
- 🗑️ Easy expense deletion
- 📱 Responsive design

## Tech Stack

- **Backend**: Django + Django REST Framework
- **Frontend**: React.js with modern CSS
- **Database**: SQLite (easily configurable to MySQL)
- **Styling**: Custom CSS with gradients and animations

## Setup Instructions

### Backend Setup

1. Navigate to the project directory:
   ```bash
   cd /home/ubuntu/krishna/ExpenceTracker
   ```

2. Start the Django backend:
   ```bash
   ./start_backend.sh
   ```
   Or manually:
   ```bash
   python3 manage.py runserver 8000
   ```

### Frontend Setup

1. In a new terminal, start the React frontend:
   ```bash
   ./start_frontend.sh
   ```
   Or manually:
   ```bash
   cd frontend
   npm start
   ```

## Usage

1. **Backend**: Runs on `http://localhost:8000`
2. **Frontend**: Runs on `http://localhost:3000`
3. **API Endpoints**: 
   - `GET/POST /api/expenses/` - List/Create expenses
   - `GET/PUT/DELETE /api/expenses/{id}/` - Retrieve/Update/Delete expense
   - `GET /api/expenses/summary/` - Get expense summary

## Features Overview

### Expense Categories
- 🍕 Food
- 🚗 Transport  
- 🎬 Entertainment
- 💡 Utilities
- 🛍️ Shopping
- 🏥 Healthcare
- 📝 Other

### GST Calculation
- Automatically adds 18% GST to all expenses
- Shows base amount, GST amount, and total amount
- Summary includes category-wise GST breakdown

### Database Schema
```python
class Expense:
    - title: CharField
    - amount: DecimalField (base amount)
    - category: CharField (with choices)
    - description: TextField
    - date: DateField
    - gst_amount: Property (18% of amount)
    - total_amount: Property (amount + gst_amount)
```

## Customization

### To switch to MySQL:
1. Install mysqlclient: `pip install mysqlclient`
2. Update `DATABASES` in `expense_tracker_backend/settings.py`
3. Run migrations: `python3 manage.py migrate`

### To modify GST rate:
Update the GST calculation in:
- `expenses/models.py` (backend)
- `ExpenseForm.js` and `Summary.js` (frontend)

## Color Scheme

The application uses a vibrant color palette:
- Primary gradient: Purple to blue (`#667eea` to `#764ba2`)
- Category colors: Each category has its unique gradient
- Interactive elements: Smooth hover effects and transitions