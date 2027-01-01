from django.db import models
from django.core.exceptions import ValidationError
from django.utils.translation import gettext_lazy as _
# Create your models here.
class Booking(models.Model):
    car = models.ForeignKey('cars.Car', on_delete=models.PROTECT)
    customer_name = models.CharField(max_length=100)
    customer_email = models.EmailField()
    start_date = models.DateField()
    end_date = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)
    total_price = models.DecimalField(null=True, blank=True, max_digits=10, decimal_places=2)

    def __str__(self):
        return f"Booking for {self.car} from {self.start_date} to {self.end_date} by {self.customer_name}"
    
    def clean(self):

        if not self.car_id or not self.start_date or not self.end_date:
            raise ValidationError(_("Car, start date, and end date must be set."))
        if self.end_date < self.start_date:
            raise ValidationError(_("End date cannot be before start date."))


        overlapping = Booking.objects.filter(
            car=self.car_id,
            start_date__lte=self.end_date,
            end_date__gte=self.start_date,
        ).exclude(pk=self.pk)

        if overlapping.exists():
            raise ValidationError(_("This car is already booked for these dates."))

    def save(self, *args, **kwargs):
        self.clean()

        days = (self.end_date - self.start_date).days + 1
        price_per_day = self.car.price_per_day
        self.total_price = days * price_per_day
        super().save(*args, **kwargs)