from rest_framework import serializers
from django.contrib.auth.password_validation import validate_password
from .models import User


class RegisterSerializer(serializers.ModelSerializer):
    """Handles user registration from register.html"""
    password         = serializers.CharField(write_only=True, required=True,
                                             validators=[validate_password])
    confirm_password = serializers.CharField(write_only=True, required=True)

    class Meta:
        model  = User
        fields = [
            'first_name', 'last_name', 'email', 'username',
            'password', 'confirm_password',
            'role', 'website',
        ]

    def validate(self, attrs):
        if attrs['password'] != attrs.pop('confirm_password'):
            raise serializers.ValidationError({'password': 'Passwords do not match.'})
        return attrs

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)


class UserProfileSerializer(serializers.ModelSerializer):
    """Read/update the logged-in user's profile"""
    full_name = serializers.ReadOnlyField()

    class Meta:
        model  = User
        fields = [
            'id', 'email', 'username', 'first_name', 'last_name',
            'full_name', 'role', 'website', 'avatar', 'date_joined',
        ]
        read_only_fields = ['id', 'email', 'date_joined']
