from rest_framework import serializers
from .models import Booking
from django.core.exceptions import ValidationError as DjangoValidationError


class BookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Booking
        fields = ['id', 'car', 'customer_name', 'customer_email', 'start_date', 'end_date', 'total_price']
        read_only_fields = ['id', 'total_price']

    def validate(self, attrs):
        try:
            Booking(**attrs).clean()
        except DjangoValidationError as error:
            raise serializers.ValidationError(error.messages)
        return attrs