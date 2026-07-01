"""Refresh cached exchange rates.

Stubbed for now: accepts manually-set values or falls back to sensible
defaults. A future version can hit a real FX API. This is intentionally a
plain management command — no Celery yet.
"""

from django.core.management.base import BaseCommand

from payments.models import Currency, ExchangeRate

# Approximate minor units of local currency per 1 USD (mid-2025 ballpark).
DEFAULT_RATES = {
    Currency.UZS: "12600.000000",
    Currency.KZT: "475.000000",
}


class Command(BaseCommand):
    help = "Update cached UZS/KZT exchange rates."

    def add_arguments(self, parser):
        parser.add_argument("--uzs", type=str, help="UZS minor units per 1 USD")
        parser.add_argument("--kzt", type=str, help="KZT minor units per 1 USD")

    def handle(self, *args, **options):
        rates = dict(DEFAULT_RATES)
        if options.get("uzs"):
            rates[Currency.UZS] = options["uzs"]
        if options.get("kzt"):
            rates[Currency.KZT] = options["kzt"]

        for currency, rate in rates.items():
            obj, created = ExchangeRate.objects.update_or_create(
                currency=currency,
                defaults={"rate_to_usd": rate},
            )
            verb = "Created" if created else "Updated"
            self.stdout.write(
                self.style.SUCCESS(f"{verb} {currency} rate → {rate}")
            )
