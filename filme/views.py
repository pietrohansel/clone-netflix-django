from django.shortcuts import render
from django.views.generic import DetailView, ListView, TemplateView

from .models import Filme

# Create your views here.

# def homepage(request):
#     return render(request, "homepage.html")


class Homepage(TemplateView):
    template_name = "homepage.html"


def homefilmes(request):
    context = {}
    lista_filmes = Filme.objects.all()
    context["lista_filmes"] = lista_filmes
    return render(request, "homefilmes.html", context)


class Homefilmes(ListView):
    template_name = "homefilmes"
    model = Filme


class Detalhesfilme(DetailView):
    template_name = "detalhesfilme.html"
    model = Filme

    def get(self, resquest, *args, **kwargs):
        filme = self.get_object()
        filme.visualizacoes += 1
        visualizacoes
        filme.save()

        return super().get(request, *args, **kwargs)

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        filmes_relacionados = Filme.objects.filter(
            categoria=self.get_object().categoria
        )[0:5]
        contex["filmes_relacionados"] = filmes_relacionados
        return content
