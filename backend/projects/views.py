from rest_framework import viewsets, permissions, filters
from .models import Project
from .serializers import ProjectSerializer


class IsOwnerOrReadOnly(permissions.BasePermission):
    """Allow read-only for anyone; write only for the project owner."""
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.owner == request.user


class ProjectViewSet(viewsets.ModelViewSet):
    """
    GET    /api/projects/            → list all projects (public)
    POST   /api/projects/            → create project (auth required)
    GET    /api/projects/{id}/       → retrieve project (public)
    PUT    /api/projects/{id}/       → update project (owner only)
    PATCH  /api/projects/{id}/       → partial update (owner only)
    DELETE /api/projects/{id}/       → delete project (owner only)

    Filters:
      ?category=web
      ?featured=true
      ?search=<term>         (searches title, description)
    """
    queryset           = Project.objects.all()
    serializer_class   = ProjectSerializer
    permission_classes = [IsOwnerOrReadOnly]
    filter_backends    = [filters.SearchFilter, filters.OrderingFilter]
    search_fields      = ['title', 'description', 'category']
    ordering_fields    = ['order', 'created_at', 'is_featured']

    def get_queryset(self):
        qs = super().get_queryset()
        # Filter by category
        category = self.request.query_params.get('category')
        if category:
            qs = qs.filter(category=category)
        # Filter featured only
        featured = self.request.query_params.get('featured')
        if featured and featured.lower() == 'true':
            qs = qs.filter(is_featured=True)
        return qs

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)
