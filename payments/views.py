from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from .models import ExchangeRate
from .serializers import ExchangeRateSerializer


class ExchangeRateViewSet(viewsets.ReadOnlyModelViewSet):
    """Public, cached UZS/KZT rates."""

    queryset = ExchangeRate.objects.all()
    serializer_class = ExchangeRateSerializer
    permission_classes = [AllowAny]
    pagination_class = None
