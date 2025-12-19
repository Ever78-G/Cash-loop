from django.urls import path
from modulos.Acceso.app.views import CreateUsuario,LoginUsuario,PatchUsuario,DeleteUsuario
urlpatterns=[
    path('create_usuario/', CreateUsuario.as_view(), name='create_usuario'),
    path('login_usuario/', LoginUsuario.as_view(), name='login_usuario'),
    path('edit_usuario/<int:pk>/', PatchUsuario.as_view(), name='edit_usuario'),
    path('delete_usuario/<int:pk>/', DeleteUsuario.as_view(), name='delete_usuario'),
]
