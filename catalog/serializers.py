from rest_framework import serializers

from .models import Product, ProductImage, Series


class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = ("id", "image", "order")


class ProductListSerializer(serializers.ModelSerializer):
    series_name = serializers.CharField(source="series.name", read_only=True)

    class Meta:
        model = Product
        fields = (
            "id",
            "series",
            "series_name",
            "name",
            "slug",
            "rarity",
            "base_price_usd_cents",
            "stock",
            "is_mystery_eligible",
            "is_active",
        )


class ProductDetailSerializer(serializers.ModelSerializer):
    images = ProductImageSerializer(many=True, read_only=True)
    series_name = serializers.CharField(source="series.name", read_only=True)

    class Meta:
        model = Product
        fields = (
            "id",
            "series",
            "series_name",
            "name",
            "slug",
            "description",
            "rarity",
            "base_price_usd_cents",
            "stock",
            "is_mystery_eligible",
            "is_active",
            "images",
        )


class SeriesListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Series
        fields = (
            "id",
            "name",
            "slug",
            "description",
            "cover_image",
            "drop_at",
            "is_active",
        )


class SeriesDetailSerializer(serializers.ModelSerializer):
    products = serializers.SerializerMethodField()

    class Meta:
        model = Series
        fields = (
            "id",
            "name",
            "slug",
            "description",
            "cover_image",
            "drop_at",
            "is_active",
            "products",
        )

    def get_products(self, obj):
        active = obj.products.filter(is_active=True)
        return ProductListSerializer(active, many=True, context=self.context).data
