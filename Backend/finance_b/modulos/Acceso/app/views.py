from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from modulos.Acceso.models import Usuario
from modulos.Acceso.app.serializers import UsuarioSerializer,LoginSerializer
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated
from modulos.Utils.permisos import RolePermission
from datetime import datetime
# Create your views here.


class CreateUsuario(APIView):
    serializer_class = UsuarioSerializer

    def post(self, request)-> Response:
        try:
            serializer = self.serializer_class(data=request.data)
            if serializer.is_valid():
                serializer.save()
                return Response({"message": "Usuario creado exitosamente",
                                "data":{
                                        "Nombre": serializer.data["names"]
                                        ,"Apellido": serializer.data["surnames"]
                                        ,"Email": serializer.data["username"]

                                }}, status=status.HTTP_201_CREATED)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({"error":str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)



class PatchUsuario(APIView):
    permission_classes = [IsAuthenticated, RolePermission]
    allowed_roles = ['AD',]  # Solo administradores pueden actualizar usuarios
    serializer_class = UsuarioSerializer
    model = Usuario

    def patch(self, request, pk) -> Response:
        try:
            usuario = self.model.objects.get(pk=pk)
        except self.model.DoesNotExist:
            return Response({'error': 'Usuario no encontrado'}, status=status.HTTP_404_NOT_FOUND)

        serializer = self.serializer_class(usuario, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Usuario actualizado exitosamente",
                             "data": serializer.data}, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)



class LoginUsuario(APIView):

    model = Usuario
    serializer_class = LoginSerializer

    def post(self,request):
        serializer= self.serializer_class(data=request.data)
        if serializer.is_valid():
            email= serializer.validated_data['email']
            password= serializer.validated_data['password']
            try:
                usuario= self.model.objects.get(username=email)
                if not usuario.verificar_contraseña(contraseña_plana=password) or not usuario.is_active:

                    return Response({'error':'Credenciales invalidas'}, status=status.HTTP_401_UNAUTHORIZED)
                usuario.last_login = datetime.now()
                usuario.save()
                refresh= RefreshToken.for_user(usuario)
                return Response({
                    "message":"Login exitoso",
                    'refresh': str(refresh),
                    'access': str(refresh.access_token),
                }, status=status.HTTP_200_OK)
            except Usuario.DoesNotExist:
                return Response({'error':'Credenciales invalidas'}, status=status.HTTP_401_UNAUTHORIZED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class DeleteUsuario(APIView):
    permission_classes = [IsAuthenticated, RolePermission]
    allowed_roles = ['AD',]  # Solo administradores pueden eliminar usuarios
    model = Usuario

    def delete(self, request, pk) -> Response:
        try:
            usuario = self.model.objects.get(pk=pk)
        except self.model.DoesNotExist:
            return Response({'error': 'Usuario no encontrado'}, status=status.HTTP_404_NOT_FOUND)

        usuario.is_active = False
        usuario.save()
        return Response({'message': 'Usuario desactivado exitosamente'}, status=status.HTTP_200_OK)