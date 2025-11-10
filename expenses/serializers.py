from rest_framework import serializers
from .models import Expense

class ExpenseSerializer(serializers.ModelSerializer):
    gst_amount = serializers.ReadOnlyField()
    total_amount = serializers.ReadOnlyField()
    
    class Meta:
        model = Expense
        fields = ['id', 'title', 'amount', 'category', 'description', 'date', 'gst_amount', 'total_amount', 'created_at']