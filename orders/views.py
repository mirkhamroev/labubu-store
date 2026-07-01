from django.db import transaction
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import ValidationError
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from payments.pricing import usd_cents_to_minor_units

from .models import Order, OrderItem
from .serializers import AddItemSerializer, OrderSerializer


class OrderViewSet(viewsets.ModelViewSet):
    """CRUD on the requesting user's orders, plus cart/checkout actions."""

    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return (
            Order.objects.filter(user=self.request.user)
            .prefetch_related("items__product")
        )

    def perform_create(self, serializer):
        serializer.save(user=self.request.user, status=Order.Status.CART)

    @action(detail=True, methods=["post"], url_path="add-item")
    def add_item(self, request, pk=None):
        """Add a product to this cart, snapshotting the converted price."""
        order = self.get_object()
        if order.status != Order.Status.CART:
            raise ValidationError("Items can only be added to a cart.")

        serializer = AddItemSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        product = serializer.validated_data["product"]
        quantity = serializer.validated_data["quantity"]
        is_mystery_box = serializer.validated_data["is_mystery_box"]

        if is_mystery_box and not product.is_mystery_eligible:
            raise ValidationError("This product is not eligible for a mystery box.")

        with transaction.atomic():
            existing = (
                OrderItem.objects.select_for_update()
                .filter(order=order, product=product, is_mystery_box=is_mystery_box)
                .first()
            )
            already = existing.quantity if existing else 0
            if product.stock < already + quantity:
                raise ValidationError(
                    f"Insufficient stock for {product.name}: "
                    f"{product.stock} available."
                )

            unit_price = usd_cents_to_minor_units(
                product.base_price_usd_cents, order.currency
            )
            if existing:
                # Keep the original snapshot price; only bump quantity.
                existing.quantity += quantity
                existing.save(update_fields=["quantity"])
            else:
                OrderItem.objects.create(
                    order=order,
                    product=product,
                    quantity=quantity,
                    unit_price_minor_units=unit_price,
                    is_mystery_box=is_mystery_box,
                )

        # Re-fetch so the freshly added item isn't masked by the prefetch
        # cache populated when the order was first loaded.
        order = self.get_queryset().get(pk=order.pk)
        return Response(self.get_serializer(order).data, status=status.HTTP_200_OK)

    @action(detail=True, methods=["post"])
    def checkout(self, request, pk=None):
        """Transition cart → pending_payment after validating stock."""
        order = self.get_object()
        if order.status != Order.Status.CART:
            raise ValidationError("Only a cart can be checked out.")

        items = list(order.items.select_related("product"))
        if not items:
            raise ValidationError("Cannot checkout an empty cart.")

        with transaction.atomic():
            for item in items:
                if item.product.stock < item.quantity:
                    raise ValidationError(
                        f"Insufficient stock for {item.product.name}: "
                        f"{item.product.stock} available, {item.quantity} requested."
                    )
            # Decrement stock and lock in the order.
            for item in items:
                product = item.product
                product.stock -= item.quantity
                product.save(update_fields=["stock"])
            order.status = Order.Status.PENDING_PAYMENT
            order.save(update_fields=["status", "updated_at"])

        return Response(self.get_serializer(order).data, status=status.HTTP_200_OK)
