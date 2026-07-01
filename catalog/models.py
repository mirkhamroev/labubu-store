from django.db import models


class Series(models.Model):
    """A drop / collection, e.g. "Forest Series"."""

    name = models.CharField(max_length=120)
    slug = models.SlugField(max_length=140, unique=True)
    description = models.TextField(blank=True)
    cover_image = models.ImageField(upload_to="series/", blank=True, null=True)
    drop_at = models.DateTimeField(
        null=True,
        blank=True,
        help_text="When the drop goes live; powers the countdown.",
    )
    is_active = models.BooleanField(default=True)

    class Meta:
        verbose_name_plural = "series"
        ordering = ("-drop_at", "name")

    def __str__(self):
        return self.name


class Rarity(models.TextChoices):
    COMMON = "common", "Common"
    RARE = "rare", "Rare"
    EPIC = "epic", "Epic"
    LEGENDARY = "legendary", "Legendary"
    GRAIL = "grail", "Grail"


class Product(models.Model):
    series = models.ForeignKey(
        Series,
        on_delete=models.CASCADE,
        related_name="products",
    )
    name = models.CharField(max_length=160)
    slug = models.SlugField(max_length=180, unique=True)
    description = models.TextField(blank=True)
    rarity = models.CharField(
        max_length=12,
        choices=Rarity.choices,
        default=Rarity.COMMON,
    )
    # Source-of-truth price in USD cents; local currencies are display-only.
    base_price_usd_cents = models.PositiveIntegerField()
    stock = models.PositiveIntegerField(default=0)
    is_mystery_eligible = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ("name",)

    def __str__(self):
        return self.name


class ProductImage(models.Model):
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name="images",
    )
    image = models.ImageField(upload_to="products/")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ("order", "id")

    def __str__(self):
        return f"Image #{self.order} for {self.product.name}"
