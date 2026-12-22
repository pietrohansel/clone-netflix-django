from django.db import models
from django.utils import timezone

# Create your models here.
LISTA_CATEGORIAS = (
    ("ANALISES", "Análises"),
    ("PROGRAMACAO", "Programação"),
    ("APRESENTAÇÃO", "Apresentação"),
    ("Outros", "Outros"),
)


class Filme(models.Model):
    titulo = models.CharField(max_length=100)
    descricao = models.TextField(max_lenght=1000)
    categoria = models.CharField(max_lenght=15, choices=LISTA_CATEGORIAS)
    visualizacoes = models.IntergerField(default=0)
    data_criacao = models.DateTimeField(default=timezone.now)
    thumb = models.ImageField(upload_to="thumb_filmes")
