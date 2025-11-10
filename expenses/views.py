from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Sum
from .models import Expense
from .serializers import ExpenseSerializer

class ExpenseViewSet(viewsets.ModelViewSet):
    queryset = Expense.objects.all()
    serializer_class = ExpenseSerializer
    
    @action(detail=False, methods=['get'])
    def summary(self, request):
        total_expenses = Expense.objects.aggregate(
            total_amount=Sum('amount'),
            total_gst=Sum('amount') * 0.18 if Expense.objects.exists() else 0
        )
        
        category_summary = {}
        for category, _ in Expense.CATEGORY_CHOICES:
            expenses = Expense.objects.filter(category=category)
            if expenses.exists():
                amount = expenses.aggregate(total=Sum('amount'))['total']
                category_summary[category] = {
                    'amount': amount,
                    'gst': amount * 0.18,
                    'total': amount * 1.18
                }
        
        return Response({
            'total_summary': total_expenses,
            'category_summary': category_summary
        })