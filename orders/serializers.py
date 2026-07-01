from rest_framework import serializers

from catalog.models import Product

from .models import Order, OrderItem


class OrderItemSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(source="product.name", read_only=True)
    line_total_minor_units = serializers.IntegerField(read_only=True)

    class Meta:
        model = OrderItem
        fields = (
            "id",
            "product",
            "product_name",
            "quantity",
            "unit_price_minor_units",
            "is_mystery_box",
            "line_total_minor_units",
        )
        # Price is snapshotted server-side; the client never sends it.
        read_only_fields = ("id", "unit_price_minor_units")


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    total_minor_units = serializers.IntegerField(read_only=True)

    class Meta:
        model = Order
        fields = (
            "id",
            "status",
            "fulfillment_method",
            "currency",
            "delivery_address",
            "pickup_location",
            "items",
            "total_minor_units",
            "created_at",
            "updated_at",
        )
        # Status transitions happen through dedicated actions, not free edits.
        read_only_fields = ("id", "status", "created_at", "updated_at")


class AddItemSerializer(serializers.Serializer):
    """Input for adding a product to the cart."""

    product = serializers.PrimaryKeyRelatedField(
        queryset=Product.objects.filter(is_active=True)
    )
    quantity = serializers.IntegerField(min_value=1, default=1)
    is_mystery_box = serializers.BooleanField(default=False)
