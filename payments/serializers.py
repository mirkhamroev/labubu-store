from rest_framework import serializers

from .models import ExchangeRate, PaymentTransaction


class ExchangeRateSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExchangeRate
        fields = ("currency", "rate_to_usd", "updated_at")


class PaymentTransactionSerializer(serializers.ModelSerializer):
    class Meta:
        model = PaymentTransaction
        fields = (
            "id",
            "order",
            "provider",
            "status",
            "provider_reference",
            "amount_minor_units",
            "currency",
            "created_at",
        )
        read_only_fields = ("id", "created_at")
