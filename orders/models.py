from django.conf import settings
from django.db import models

from payments.models import Currency


class Order(models.Model):
    """Doubles as a cart (status='cart') and a finalized order."""

    class Status(models.TextChoices):
        CART = "cart", "Cart"
        PENDING_PAYMENT = "pending_payment", "Pending payment"
        PAID = "paid", "Paid"
        FULFILLED = "fulfilled", "Fulfilled"
        CANCELLED = "cancelled", "Cancelled"

    class Fulfillment(models.TextChoices):
        DELIVERY = "delivery", "Delivery"
        PICKUP = "pickup", "Pickup"

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="orders",
    )
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.CART,
    )
    fulfillment_method = models.CharField(
        max_length=10,
        choices=Fulfillment.choices,
        default=Fulfillment.DELIVERY,
    )
    currency = models.CharField(
        max_length=3,
        choices=Currency.choices,
        default=Currency.UZS,
    )
    delivery_address = models.TextField(blank=True)
    pickup_location = models.CharField(max_length=255, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ("-created_at",)

    def __str__(self):
        return f"Order #{self.pk} ({self.status}) — {self.user}"

    @property
    def total_minor_units(self):
        """Sum of line totals in the order's currency."""
        return sum(item.line_total_minor_units for item in self.items.all())


class OrderItem(models.Model):
    order = models.ForeignKey(
        Order,
        on_delete=models.CASCADE,
        related_name="items",
    )
    product = models.ForeignKey(
        "catalog.Product",
        on_delete=models.PROTECT,
        related_name="order_items",
    )
    quantity = models.PositiveIntegerField(default=1)
    # Snapshot of the price in the order's currency at time of add.
    unit_price_minor_units = models.PositiveBigIntegerField()
    is_mystery_box = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.quantity} × {self.product.name}"

    @property
    def line_total_minor_units(self):
        return self.quantity * self.unit_price_minor_units
