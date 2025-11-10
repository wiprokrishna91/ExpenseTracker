from django.db import models
from decimal import Decimal

class Expense(models.Model):
    CATEGORY_CHOICES = [
        ('food', 'Food'),
        ('transport', 'Transport'),
        ('entertainment', 'Entertainment'),
        ('utilities', 'Utilities'),
        ('shopping', 'Shopping'),
        ('healthcare', 'Healthcare'),
        ('other', 'Other'),
    ]
    
    title = models.CharField(max_length=200)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    description = models.TextField(blank=True)
    date = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    @property
    def gst_amount(self):
        return self.amount * Decimal('0.18')
    
    @property
    def total_amount(self):
        return self.amount + self.gst_amount
    
    def __str__(self):
        return f"{self.title} - ${self.total_amount}"
    
    class Meta:
        ordering = ['-date']