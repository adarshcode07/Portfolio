from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response


@api_view(['GET'])
@permission_classes([AllowAny])
def api_root(request):
    """Welcome page — lists all available API endpoints."""
    return Response({
        'message': '🚀 Portfolio Backend API is running!',
        'version': '1.0',
        'endpoints': {
            'admin':            request.build_absolute_uri('/admin/'),
            'login':            request.build_absolute_uri('/api/auth/login/'),
            'refresh_token':    request.build_absolute_uri('/api/auth/refresh/'),
            'register':         request.build_absolute_uri('/api/accounts/register/'),
            'profile':          request.build_absolute_uri('/api/accounts/profile/'),
            'logout':           request.build_absolute_uri('/api/accounts/logout/'),
            'projects':         request.build_absolute_uri('/api/projects/'),
            'contact_send':     request.build_absolute_uri('/api/contact/send/'),
            'contact_inbox':    request.build_absolute_uri('/api/contact/inbox/'),
        }
    })


urlpatterns = [
    # Welcome
    path('', api_root, name='api-root'),

    # Django Admin
    path('admin/', admin.site.urls),

    # JWT Auth
    path('api/auth/login/',   TokenObtainPairView.as_view(),  name='token_obtain_pair'),
    path('api/auth/refresh/', TokenRefreshView.as_view(),     name='token_refresh'),

    # Apps
    path('api/accounts/', include('accounts.urls')),
    path('api/projects/', include('projects.urls')),
    path('api/contact/',  include('contact.urls')),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
