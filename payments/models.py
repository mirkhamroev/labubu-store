from django.db import models


class Currency(models.TextChoices):
    UZS = "UZS", "Uzbekistani som"
    KZT = "KZT", "Kazakhstani tenge"


class ExchangeRate(models.Model):
    """Cached conversion rate. Refreshed by a job, never computed live."""

    currency = models.CharField(max_length=3, choices=Currency.choices, unique=True)
    # How many minor units of `currency` one USD buys, high precision.
    rate_to_usd = models.DecimalField(max_digits=20, decimal_places=6)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.currency} @ {self.rate_to_usd}"


class PaymentTransaction(models.Model):
    class Provider(models.TextChoices):
        PAYME = "payme", "Payme"
        CLICK = "click", "Click"
        KASPI = "kaspi", "Kaspi"

    class Status(models.TextChoices):
        PENDING = "pending", "Pending"
        PAID = "paid", "Paid"
        FAILED = "failed", "Failed"
        REFUNDED = "refunded", "Refunded"

    order = models.ForeignKey(
        "orders.Order",
        on_delete=models.CASCADE,
        related_name="transactions",
    )
    provider = models.CharField(max_length=10, choices=Provider.choices)
    status = models.CharField(
        max_length=10,
        choices=Status.choices,
        default=Status.PENDING,
    )
    provider_reference = models.CharField(max_length=128, blank=True)
    amount_minor_units = models.PositiveBigIntegerField()
    currency = models.CharField(max_length=3, choices=Currency.choices)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.provider} {self.amount_minor_units} {self.currency} ({self.status})"
