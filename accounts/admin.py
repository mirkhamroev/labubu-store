from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import User


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display = ("username", "phone", "country", "is_staff", "is_active")
    list_filter = ("country", "is_staff", "is_active")
    search_fields = ("username", "phone", "telegram_id")
    fieldsets = UserAdmin.fieldsets + (
        ("LABUBO", {"fields": ("phone", "country", "telegram_id")}),
    )
    add_fieldsets = UserAdmin.add_fieldsets + (
        ("LABUBO", {"fields": ("phone", "country", "telegram_id")}),
    )
