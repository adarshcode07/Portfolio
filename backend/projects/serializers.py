from rest_framework import serializers
from .models import Project


class ProjectSerializer(serializers.ModelSerializer):
    owner_name = serializers.CharField(source='owner.full_name', read_only=True)

    class Meta:
        model  = Project
        fields = [
            'id', 'owner', 'owner_name', 'title', 'slug',
            'description', 'category', 'tech_stack',
            'image', 'live_url', 'github_url',
            'is_featured', 'order',
            'created_at', 'updated_at',
        ]
        read_only_fields = ['id', 'owner', 'slug', 'created_at', 'updated_at']
