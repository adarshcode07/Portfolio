from django.urls import path
from .views import ContactSubmitView, ContactInboxView, ContactMessageDetailView

urlpatterns = [
    path('send/',          ContactSubmitView.as_view(),         name='contact-send'),
    path('inbox/',         ContactInboxView.as_view(),          name='contact-inbox'),
    path('inbox/<int:pk>/', ContactMessageDetailView.as_view(), name='contact-detail'),
]
