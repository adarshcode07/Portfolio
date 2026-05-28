from rest_framework import generics, permissions, status
from rest_framework.response import Response
from .models import ContactMessage
from .serializers import ContactMessageSerializer


class ContactSubmitView(generics.CreateAPIView):
    """
    POST /api/contact/send/
    Anyone can submit a contact message (no auth required).
    """
    queryset           = ContactMessage.objects.all()
    serializer_class   = ContactMessageSerializer
    permission_classes = [permissions.AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        # Capture IP address
        ip = (
            request.META.get('HTTP_X_FORWARDED_FOR', '').split(',')[0].strip()
            or request.META.get('REMOTE_ADDR')
        )
        serializer.save(ip_address=ip)

        return Response(
            {'message': 'Your message has been received. I\'ll get back to you soon!'},
            status=status.HTTP_201_CREATED,
        )


class ContactInboxView(generics.ListAPIView):
    """
    GET /api/contact/inbox/
    View all messages (authenticated users only — your dashboard).
    """
    queryset           = ContactMessage.objects.all()
    serializer_class   = ContactMessageSerializer
    permission_classes = [permissions.IsAuthenticated]


class ContactMessageDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    GET    /api/contact/inbox/{id}/  → view message detail
    PATCH  /api/contact/inbox/{id}/  → mark as read/replied
    DELETE /api/contact/inbox/{id}/  → delete message
    """
    queryset           = ContactMessage.objects.all()
    serializer_class   = ContactMessageSerializer
    permission_classes = [permissions.IsAuthenticated]
