"""Server-side price conversion using cached exchange rates.

`ExchangeRate.rate_to_usd` stores how many minor units of the local currency
equal one US dollar (e.g. ~12600 for UZS, ~475 for KZT). Conversion always
reads the cached rate; it is never computed live against an external API in
the request path.
"""

from decimal import ROUND_HALF_UP, Decimal

from rest_framework.exceptions import ValidationError

from .models import ExchangeRate


def usd_cents_to_minor_units(base_price_usd_cents: int, currency: str) -> int:
    """Convert a USD-cents price into integer minor units of ``currency``."""
    try:
        rate = ExchangeRate.objects.get(currency=currency).rate_to_usd
    except ExchangeRate.DoesNotExist:
        raise ValidationError(
            f"No cached exchange rate available for {currency}."
        )
    usd = Decimal(base_price_usd_cents) / Decimal(100)
    minor = (usd * rate).quantize(Decimal("1"), rounding=ROUND_HALF_UP)
    return int(minor)
