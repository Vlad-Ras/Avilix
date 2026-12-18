from django.contrib import admin

from .models import Inquiry


@admin.register(Inquiry)
class InquiryAdmin(admin.ModelAdmin):
    list_display = ['id', 'name', 'service', 'phone', 'date', 'status']
    list_filter = ['status', 'service']
    search_fields = ['name', 'email', 'phone']
    readonly_fields = ['created', 'owner']
