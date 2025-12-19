from rest_framework import serializers
from modulos.Acceso.models import Usuario

class UsuarioSerializer(serializers.ModelSerializer):
    class Meta:
        model= Usuario
        exclude = ['is_active', 'is_staff', 'is_superuser', ]

class LoginSerializer(serializers.Serializer):
    email=serializers.EmailField(max_length=100, required=True)
    password=serializers.CharField(max_length=100, required=True)