# Hashflix — Clone da Netflix

Clone didático da Netflix feito com **Django** (Python). Projeto de estudo em desenvolvimento.

## 🔗 Demo online

**<https://pietrohansel.github.io/clone-netflix-django/>**

O GitHub Pages só serve arquivos estáticos, então a demo é uma versão **sem backend** do app:
login, cadastro, catálogo, detalhes com episódios, pesquisa, "Minha lista", histórico e
edição de perfil funcionam no próprio navegador (sessão e dados ficam no `localStorage`).
O player abre um vídeo de exemplo. Para o app Django completo, rode localmente.

A demo fica na pasta [`docs/`](docs/).

## Funcionalidades da demo

- Landing page com captura de e-mail
- Login e criação de conta (simulados no navegador)
- Catálogo com destaque, linhas "Novo", "Em Alta", "Continuar assistindo" e "Minha lista"
- Página de detalhes com descrição, episódios e títulos relacionados
- Player em modal (vídeo de exemplo)
- Pesquisa por título, gênero ou tipo
- Perfil com edição de nome/e-mail, "Minha lista" e histórico

## Estrutura

```
docs/            # demo estática publicada no GitHub Pages
filme/           # app Django (models, views, templates)
netflix/         # configuração do projeto Django
templates/       # templates base e protótipos
static/          # arquivos estáticos
manage.py        # entrada do Django
```

## Como rodar o Django localmente

```bash
python -m venv .venv
source .venv/bin/activate
pip install django pillow
python manage.py migrate
python manage.py runserver
```

> Observação: o app Django ainda está em desenvolvimento (parte das views e models
> está incompleta); a demo em `docs/` é a versão navegável do projeto.
