from django.contrib import admin

# Register your models here.
from .models import Booking

@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ['car', 'customer_name', 'customer_email', 'start_date', 'end_date', 'created_at', 'total_price']
    list_filter = ['start_date', 'end_date', 'created_at']
    search_fields = ['car__brand', 'car__model', 'customer_name', 'customer_email']
    ordering = ['-created_at']
    readonly_fields = ['total_price']