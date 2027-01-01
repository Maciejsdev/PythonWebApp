from django.db import models
from django.core.exceptions import ValidationError
from django.utils.translation import gettext_lazy as _


class FuelType(models.TextChoices):
    PETROL = 'petrol', 'Benzyna'
    DIESEL = 'diesel', 'Diesel'
    HYBRID = 'hybrid', 'Hybryda'
    ELECTRIC = 'electric', 'Elektryczny'
    LPG = 'lpg', 'LPG'


class Currency(models.TextChoices):
    PLN = 'PLN', 'Złoty'
    EUR = 'EUR', 'Euro'
    USD = 'USD', 'Dolar'


class Car(models.Model):
    brand = models.CharField(max_length=100)
    model = models.CharField(max_length=100)
    year = models.IntegerField()

    price_per_day = models.DecimalField(max_digits=10, decimal_places=2)
    currency = models.CharField(max_length=3, choices=Currency.choices, default=Currency.PLN)
    is_available = models.BooleanField(default=True)

    engine_capacity = models.DecimalField(max_digits=4, decimal_places=1, null=True, blank=True)
    fuel_type = models.CharField(max_length=20, choices=FuelType.choices, default=FuelType.PETROL)

    def __str__(self):
        return f"{self.brand} {self.model} ({self.year})"

class CarImage(models.Model):
    car = models.ForeignKey(Car, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='car_images/')

    def __str__(self):
        return f"Image for {self.car}"

    def clean(self):
        super().clean()
        if self.image:
            size = self.image.size
            if size > 5 * 1024 * 1024:  # 5MB limit
                raise ValidationError({'image': _('Image file too large ( > 5MB )')})