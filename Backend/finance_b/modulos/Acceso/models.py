from django.db import models
from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin, BaseUserManager
from django.contrib.auth.hashers import make_password, check_password
#from apps.Utilidades.permisos import Set_Model
from django.utils import timezone
from modulos.Utils.validation import MESSAGES_ERROR

class Roles(models.TextChoices):
    ADMIN = 'AD', 'Administrador'
    USER = 'US', 'Usuario'

class UsuarioManager(BaseUserManager):
    def create_user(self, usuario, password=None, **extra_fields):
        if not usuario:
            raise ValueError("El nombre de usuario es obligatorio")
        user = self.model(usuario=usuario, **extra_fields)
        user.password = make_password(password)  # Corrección aquí
        user.save(using=self._db)
        return user

    def create_superuser(self, usuario, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)

        if extra_fields.get('is_staff') is not True:
            raise ValueError('Superuser debe tener is_staff=True.')
        if extra_fields.get('is_superuser') is not True:
            raise ValueError('Superuser debe tener is_superuser=True.')

        return self.create_user(usuario, password, **extra_fields)
    
class Usuario(AbstractBaseUser, PermissionsMixin):

    names= models.CharField(max_length=50, null=False, error_messages=MESSAGES_ERROR)
    surnames = models.CharField(max_length=50, null=False, error_messages=MESSAGES_ERROR)
    username = models.EmailField(max_length=100, unique=True, null=False,error_messages=MESSAGES_ERROR)
    password = models.CharField(max_length=150)
    rol= models.CharField(max_length=2, choices=Roles.choices, default=Roles.USER,error_messages=MESSAGES_ERROR)
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)
    is_superuser = models.BooleanField(default=False)
    last_login = models.DateTimeField(default=timezone.now, null=True, blank=True)
    created_at = models.DateTimeField(default=timezone.now)

    objects = UsuarioManager()

    USERNAME_FIELD = 'username'
    REQUIRED_FIELDS = []

    def save(self, *args, **kwargs):
        if not self.password.startswith('pbkdf2_sha256$'):
            self.password = make_password(self.password)
        super().save(*args, **kwargs)

    def verificar_contraseña(self, contraseña_plana):
        return check_password(contraseña_plana, self.password)

    def __str__(self):
        return self.names

