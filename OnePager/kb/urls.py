from django.urls import path
from . import views

urlpatterns = [
    path('', views.k_b, name='k_b'),
    path('search/', views.search, name="search"),
    path('detail/', views.detail, name="detail")
]