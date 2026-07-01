"""Seed demo data so the API isn't empty when the frontend connects."""

from django.core.management import call_command
from django.core.management.base import BaseCommand
from django.db import transaction
from django.utils import timezone

from catalog.models import Product, Rarity, Series

SERIES = [
    {
        "name": "Forest Series",
        "slug": "forest-series",
        "description": "Woodland critters hiding in the canopy.",
        "drop_offset_days": -3,  # already live
    },
    {
        "name": "Galaxy Series",
        "slug": "galaxy-series",
        "description": "Cosmic companions from across the stars.",
        "drop_offset_days": 5,  # upcoming drop, powers countdown
    },
]

PRODUCTS = [
    # (series_slug, name, slug, rarity, usd_cents, stock, mystery_eligible)
    ("forest-series", "Mossy the Fox", "mossy-the-fox", Rarity.COMMON, 1999, 120, True),
    ("forest-series", "Birch Bunny", "birch-bunny", Rarity.RARE, 2999, 60, True),
    ("forest-series", "Elder Owl", "elder-owl", Rarity.EPIC, 4999, 25, False),
    ("galaxy-series", "Comet Cub", "comet-cub", Rarity.RARE, 3499, 80, True),
    ("galaxy-series", "Nebula Knight", "nebula-knight", Rarity.LEGENDARY, 7999, 10, False),
    ("galaxy-series", "Singularity Sage", "singularity-sage", Rarity.GRAIL, 14999, 3, False),
]


class Command(BaseCommand):
    help = "Create demo Series, Products, and exchange rates."

    @transaction.atomic
    def handle(self, *args, **options):
        now = timezone.now()
        series_by_slug = {}
        for data in SERIES:
            series, _ = Series.objects.update_or_create(
                slug=data["slug"],
                defaults={
                    "name": data["name"],
                    "description": data["description"],
                    "drop_at": now + timezone.timedelta(days=data["drop_offset_days"]),
                    "is_active": True,
                },
            )
            series_by_slug[data["slug"]] = series
            self.stdout.write(self.style.SUCCESS(f"Series: {series.name}"))

        for (
            series_slug,
            name,
            slug,
            rarity,
            usd_cents,
            stock,
            mystery,
        ) in PRODUCTS:
            Product.objects.update_or_create(
                slug=slug,
                defaults={
                    "series": series_by_slug[series_slug],
                    "name": name,
                    "description": f"{name} — a {rarity} collectible.",
                    "rarity": rarity,
                    "base_price_usd_cents": usd_cents,
                    "stock": stock,
                    "is_mystery_eligible": mystery,
                    "is_active": True,
                },
            )
            self.stdout.write(self.style.SUCCESS(f"Product: {name}"))

        # Ensure exchange rates exist so price conversion works immediately.
        call_command("update_exchange_rates")
        self.stdout.write(self.style.SUCCESS("Demo data seeded."))
