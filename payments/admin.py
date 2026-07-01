from django.contrib import admin

from .models import ExchangeRate, PaymentTransaction


@admin.register(ExchangeRate)
class ExchangeRateAdmin(admin.ModelAdmin):
    list_display = ("currency", "rate_to_usd", "updated_at")
    list_filter = ("currency",)


@admin.register(PaymentTransaction)
class PaymentTransactionAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "order",
        "provider",
        "status",
        "amount_minor_units",
        "currency",
        "created_at",
    )
    list_filter = ("provider", "status", "currency")
    search_fields = ("provider_reference",)
    raw_id_fields = ("order",)
