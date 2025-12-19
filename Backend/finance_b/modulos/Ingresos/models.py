from django.db import models



class FuenteIngreso(models.Model):
    nombre = models.CharField(max_length=100, null=False)
    detalles = models.TextField(null=True, blank=True)
    id_usuario = models.ForeignKey('Acceso.Usuario', on_delete=models.CASCADE)

    def __str__(self):
        return self.nombre


class Ingreso(models.Model):
    monto = models.DecimalField(max_digits=10, decimal_places=2, null=False)
    fecha = models.DateField(null=False)
    origen = models.ForeignKey(FuenteIngreso, on_delete=models.CASCADE, related_name='ingresos')
    descripcion = models.TextField(null=True, blank=True)
    es_recurrente = models.BooleanField(default=False)
    creado_en = models.DateTimeField(auto_now_add=True)
    id_usuario = models.ForeignKey('Acceso.Usuario', on_delete=models.CASCADE)

    def __str__(self):
        return f"{self.origen.nombre} - {self.monto}"



class Presupuesto(models.Model):
    monto_limite = models.DecimalField(max_digits=10, decimal_places=2, null=False)
    periodo= models.IntegerField(null=False, help_text="Periodo en dias")
    id_usuario = models.ForeignKey('Acceso.Usuario', on_delete=models.CASCADE)
    creado_en = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Presupuesto de {self.monto_limite} para {self.id_usuario.names}"