from django.conf import settings
from django.contrib import admin
from django.contrib.auth.views import LoginView, LogoutView
from django.urls import path
from django.views.static import serve
from siteapp import views
from siteapp.accounts import register

urlpatterns = [
    path('static/<path:path>', serve, {'document_root': settings.STATIC_ROOT}),
    path('admin/', admin.site.urls),
    path('register/', register),
    path('login/', LoginView.as_view(template_name='account.html')),
    path('logout/', LogoutView.as_view()),
    path('api/session/', views.session),
    path('api/requests/', views.submit),
    path('', views.index),
    *[
        path(page, views.index)
        for page in ('about', 'projects', 'services', 'request', 'packages', 'contacts')
    ],
    path('assets/<str:path>', serve, {'document_root': views.DIST / 'assets'}),
    *[
        path(name, serve, {'path': name, 'document_root': views.DIST})
        for name in ('avilix.webp', 'north.webp', 'no-limit.webp')
    ],
]
