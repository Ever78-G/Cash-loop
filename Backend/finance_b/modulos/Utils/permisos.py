from rest_framework.permissions import BasePermission
from rest_framework.exceptions import PermissionDenied
from rest_framework.permissions import BasePermission

class RolePermission(BasePermission):
    message = "No tienes permisos para esta acción."

    def has_permission(self, request, view):
        # Verificar que el usuario esté autenticado
        if not request.user.is_authenticated:
            self.message = "Debes estar autenticado para esta acción."
            return False

        # Obtener roles permitidos en la vista
        allowed_roles = set(getattr(view, 'allowed_roles', []))

        # Verificar que el usuario tenga un rol asignado
        user_role = getattr(request.user, 'rol', None)
        if user_role is None:
            self.message = "El usuario no tiene un rol asignado."
            return False
        
        # Verificar si el usuario tiene un rol permitido
        if allowed_roles and user_role not in allowed_roles:
            self.message = "No tienes permisos para esta acción."
            return False
        
        return True