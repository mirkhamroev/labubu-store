from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    """Custom user keyed on phone, the primary identifier for this market."""

    class Country(models.TextChoices):
        UZBEKISTAN = "UZ", "Uzbekistan"
        KAZAKHSTAN = "KZ", "Kazakhstan"

    phone = models.CharField(max_length=32, unique=True)
    country = models.CharField(
        max_length=2,
        choices=Country.choices,
        default=Country.UZBEKISTAN,
    )
    telegram_id = models.CharField(max_length=64, blank=True, null=True)

    def __str__(self):
        return f"{self.username} ({self.phone})"
