from django.contrib import admin

from .models import Order, OrderItem


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    raw_id_fields = ("product",)


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "user",
        "status",
        "fulfillment_method",
        "currency",
        "total_minor_units",
        "created_at",
    )
    list_filter = ("status", "fulfillment_method", "currency")
    search_fields = ("user__username", "user__phone")
    raw_id_fields = ("user",)
    inlines = [OrderItemInline]

    @admin.display(description="Total (minor units)")
    def total_minor_units(self, obj):
        return obj.total_minor_units
