from django.contrib import admin

from .models import Car


@admin.register(Car)
class CarAdmin(admin.ModelAdmin):
    list_display = ['brand', 'model', 'year', 'price_per_day', 'currency', 'fuel_type', 'is_available']
    list_filter = ['fuel_type', 'is_available']
    search_fields = ['brand', 'model']