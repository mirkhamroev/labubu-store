from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from .models import Product, Series
from .serializers import (
    ProductDetailSerializer,
    ProductListSerializer,
    SeriesDetailSerializer,
    SeriesListSerializer,
)


class SeriesViewSet(viewsets.ReadOnlyModelViewSet):
    """Public, read-only access to active drops."""

    queryset = Series.objects.filter(is_active=True)
    permission_classes = [AllowAny]
    lookup_field = "slug"

    def get_serializer_class(self):
        if self.action == "retrieve":
            return SeriesDetailSerializer
        return SeriesListSerializer


class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    """Public, read-only product browsing with search and ordering."""

    queryset = Product.objects.filter(is_active=True).select_related("series")
    permission_classes = [AllowAny]
    lookup_field = "slug"
    search_fields = ("name", "description", "series__name")
    ordering_fields = ("base_price_usd_cents", "name")
    ordering = ("name",)

    def get_serializer_class(self):
        if self.action == "retrieve":
            return ProductDetailSerializer
        return ProductListSerializer
