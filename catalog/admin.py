from django.contrib import admin

from .models import Product, ProductImage, Series


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1


@admin.register(Series)
class SeriesAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "drop_at", "is_active")
    list_filter = ("is_active",)
    search_fields = ("name", "description")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "series",
        "rarity",
        "base_price_usd_cents",
        "stock",
        "is_mystery_eligible",
        "is_active",
    )
    list_filter = ("rarity", "series", "is_mystery_eligible", "is_active")
    search_fields = ("name", "description")
    prepopulated_fields = {"slug": ("name",)}
    list_editable = ("stock", "is_active")
    inlines = [ProductImageInline]
