from django.contrib import admin
from .models import Project


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display  = ('title', 'owner', 'category', 'is_featured', 'order', 'created_at')
    list_filter   = ('category', 'is_featured')
    search_fields = ('title', 'description')
    prepopulated_fields = {'slug': ('title',)}
    list_editable = ('is_featured', 'order')
    ordering      = ('order', '-created_at')
